// Minimal local SMTP sink on 127.0.0.1:1025: accepts any message and discards it.
// Counts messages in ./smtp-count.txt. Nothing is delivered anywhere.
import net from "node:net";
import { writeFileSync } from "node:fs";
let count = 0;
net
  .createServer((socket) => {
    let data = false;
    let login = 0;
    let buffer = "";
    socket.write("220 localhost test sink\r\n");
    socket.on("data", (chunk) => {
      buffer += chunk.toString("utf8");
      if (data) {
        if (!buffer.includes("\r\n.\r\n")) return;
        data = false;
        buffer = "";
        count++;
        writeFileSync(new URL("./smtp-count.txt", import.meta.url), String(count));
        socket.write("250 OK queued\r\n");
        return;
      }
      let i;
      while ((i = buffer.indexOf("\r\n")) >= 0) {
        const line = buffer.slice(0, i);
        buffer = buffer.slice(i + 2);
        const cmd = line.slice(0, 4).toUpperCase();
        if (login) {
          login--;
          socket.write(login ? "334 UGFzc3dvcmQ6\r\n" : "235 OK\r\n");
        } else if (cmd === "EHLO")
          socket.write("250-localhost\r\n250-AUTH PLAIN LOGIN\r\n250 OK\r\n");
        else if (cmd === "HELO") socket.write("250 localhost\r\n");
        else if (line.toUpperCase().startsWith("AUTH LOGIN")) {
          login = 2;
          socket.write("334 VXNlcm5hbWU6\r\n");
        } else if (cmd === "AUTH") socket.write("235 OK\r\n");
        else if (cmd === "DATA") {
          data = true;
          socket.write("354 go\r\n");
          if (buffer.includes("\r\n.\r\n")) socket.emit("data", Buffer.alloc(0));
          return;
        } else if (cmd === "QUIT") {
          socket.end("221 bye\r\n");
        } else socket.write("250 OK\r\n");
      }
    });
  })
  .listen(1025, "127.0.0.1", () => console.log("dummy smtp on 1025"));
