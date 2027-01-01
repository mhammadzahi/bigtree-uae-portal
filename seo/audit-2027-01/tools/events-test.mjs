// Drives headless Chrome over the DevTools protocol against http://127.0.0.1:3100
// and checks the data-layer events. GTM, Clarity and WhatsApp are blocked, so no
// real analytics hits or outbound requests are made.
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = "http://127.0.0.1:3100";
const PORT = 9333;
const profile = mkdtempSync(join(process.env.TMPDIR ?? tmpdir(), "cdp-"));
const chrome = spawn(
  "google-chrome",
  [
    "--headless=new",
    "--disable-gpu",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--window-size=1280,900",
    "about:blank",
  ],
  { stdio: "ignore" },
);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 50; i++) {
  try {
    targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
    break;
  } catch {
    await sleep(200);
  }
}
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener("message", (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
});
const send = (method, params = {}) =>
  new Promise((res) => {
    const i = ++id;
    pending.set(i, res);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
const evaluate = async (expression) =>
  (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result
    ?.result?.value;
await send("Network.enable");
await send("Network.setBlockedURLs", {
  urls: [
    "*googletagmanager.com*",
    "*google-analytics.com*",
    "*clarity.ms*",
    "*wa.me*",
    "*whatsapp.com*",
  ],
});
await send("Page.enable");
const go = async (path) => {
  await send("Page.navigate", { url: BASE + path });
  await sleep(2500);
};
const leadEvents = () =>
  evaluate(
    `JSON.stringify((window.dataLayer||[]).filter(e => e && /_click$|generate_lead/.test(e.event)))`,
  ).then(JSON.parse);
let failures = 0;
const check = (label, ok, detail = "") => {
  if (!ok) failures++;
  console.log(`${ok ? "ok  " : "FAIL"} ${label}${detail ? `  ${detail}` : ""}`);
};
const center = async (selector) => {
  await evaluate(
    `document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:"center", behavior:"instant"})`,
  );
  await sleep(300);
  return evaluate(
    `(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return {x: r.x + r.width/2, y: r.y + r.height/2}; })()`,
  );
};
const mouse = async (selector, button = "left", modifiers = 0) => {
  const { x, y } = await center(selector);
  for (const type of ["mousePressed", "mouseReleased"])
    await send("Input.dispatchMouseEvent", {
      type,
      x,
      y,
      button,
      buttons: button === "middle" ? 4 : 1,
      clickCount: 1,
      modifiers,
    });
  await sleep(400);
};
// Records, after our listener has run, whether the link's default action was prevented.
// Then (test harness only) it cancels the navigation, so the headless tab stays on the page.
const watchDefault = `window.__prevented = []; const w = e => { window.__prevented.push(e.defaultPrevented); if (e.target.closest('a[href^="tel:"],a[href^="mailto:"],a[href*="wa.me"]')) e.preventDefault(); }; document.addEventListener("click", w); document.addEventListener("auxclick", w);`;

// 1. Contact links: keyboard, ctrl+click (new tab), middle click, plain click.
for (const lang of ["en", "ar"]) {
  await go(lang === "ar" ? "/ar/contact/" : "/contact/");
  await evaluate(watchDefault);
  await evaluate(`document.querySelector('main a[href^="tel:"]').focus()`);
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Enter",
    code: "Enter",
    windowsVirtualKeyCode: 13,
    text: "\r",
  });
  await send("Input.dispatchKeyEvent", {
    type: "keyUp",
    key: "Enter",
    code: "Enter",
    windowsVirtualKeyCode: 13,
  });
  await sleep(400);
  let ev = await leadEvents();
  check(
    `${lang}: keyboard Enter on phone link → 1 phone_click (content)`,
    ev.length === 1 &&
      ev[0].event === "phone_click" &&
      ev[0].link_location === "content" &&
      ev[0].page_language === lang,
    JSON.stringify(ev),
  );
  await mouse('footer a[href*="wa.me"]', "left", 2);
  ev = await leadEvents();
  check(
    `${lang}: ctrl+click (new tab) on footer WhatsApp → 1 more whatsapp_click (footer)`,
    ev.length === 2 && ev[1].event === "whatsapp_click" && ev[1].link_location === "footer",
    JSON.stringify(ev),
  );
  await mouse('footer a[href^="mailto:"]', "middle");
  ev = await leadEvents();
  check(
    `${lang}: middle click on footer email → 1 more email_click`,
    ev.length === 3 && ev[2].event === "email_click",
    JSON.stringify(ev[2]),
  );
  const prevented = await evaluate("window.__prevented");
  check(
    `${lang}: no link action was prevented or delayed`,
    prevented.length >= 3 && prevented.every((p) => p === false),
    JSON.stringify(prevented),
  );
  check(
    `${lang}: events carry no URL, number, email or reference`,
    !JSON.stringify(ev).match(/wa\.me|@|\+?971|BT-/),
  );
  await mouse('header a[href="/contact/"], header a[href="/ar/contact/"], main a[href^="/"]');
  check(`${lang}: internal link click → no event`, (await leadEvents()).length <= 3);
}
// Close any tabs the ctrl+clicks opened.
for (const t of await (await fetch(`http://127.0.0.1:${PORT}/json`)).json())
  if (t.id !== page.id && t.type === "page")
    await fetch(`http://127.0.0.1:${PORT}/json/close/${t.id}`);

// 2. Contact thank-you page.
const gl = async () => (await leadEvents()).filter((e) => e.event === "generate_lead");
await go("/contact/thank-you/?ref=BT-270101-K7Q2XM");
let g = await gl();
check(
  "thank-you with a valid ref → 1 generate_lead (contact, en)",
  g.length === 1 && g[0].form_name === "contact" && g[0].page_language === "en",
  JSON.stringify(g),
);
check("generate_lead carries no reference", !JSON.stringify(g).includes("BT-"));
await send("Page.reload");
await sleep(2500);
check("refresh of the same ref → 0", (await gl()).length === 0);
await go("/ar/contact/thank-you/?ref=BT-270101-K7Q2XN");
g = await gl();
check(
  "Arabic thank-you with a new ref → 1 (contact, ar)",
  g.length === 1 && g[0].page_language === "ar",
  JSON.stringify(g),
);
await go("/contact/thank-you/");
check("direct visit without ref → 0", (await gl()).length === 0);
await go("/contact/thank-you/?ref=hello");
check("malformed ref → 0", (await gl()).length === 0);

// 3. Estimator and CAD forms: fill, wait for the Turnstile test token, submit.
const fill = `(() => {
  const f = document.querySelector("main form");
  f.querySelector("input:not([type=hidden]), select, textarea").focus(); // loads Turnstile
  const seen = new Set();
  for (const el of f.querySelectorAll("input, select, textarea")) {
    if (el.type === "hidden" || el.closest('[aria-hidden="true"]') || el.tabIndex === -1) continue;
    const set = (v) => { const proto = Object.getPrototypeOf(el); Object.getOwnPropertyDescriptor(proto, "value").set.call(el, v); el.dispatchEvent(new Event("input", {bubbles:true})); el.dispatchEvent(new Event("change", {bubbles:true})); };
    if (el.type === "radio" || el.type === "checkbox") { if (!seen.has(el.name)) { seen.add(el.name); el.click(); } continue; }
    if (el.tagName === "SELECT") { const o = [...el.options].find(o => o.value); if (o) set(o.value); continue; }
    if (el.type === "email") set("zqx.visitor@example.com");
    else if (el.type === "tel") set("501239876");
    else if (el.type === "number") set("40");
    else set("Zqx Visitor");
  }
  return true;
})()`;
for (const [path, form] of [
  ["/project-estimator/", "estimator"],
  ["/resources/cad-3d-models/", "cad"],
]) {
  await go(path);
  await evaluate(fill);
  let token = "";
  for (let i = 0; i < 40 && !token; i++) {
    await sleep(500);
    token = await evaluate(`document.querySelector('[name="cf-turnstile-response"]')?.value || ""`);
  }
  check(`${form}: Turnstile test token received`, !!token);
  await evaluate(`document.querySelector("main form").requestSubmit()`);
  await sleep(5000);
  g = await gl();
  check(
    `${form}: confirmed submission → 1 generate_lead (${form}, en)`,
    g.length === 1 && g[0].form_name === form && g[0].page_language === "en",
    JSON.stringify(g),
  );
  const leaked = await evaluate(
    `[...document.querySelectorAll("a[href]")].map(a => a.href).filter(h => { const d = decodeURIComponent(h).toLowerCase(); return d.includes("zqx") || d.includes("501239876"); })`,
  );
  check(
    `${form}: no link on the result page contains the visitor's name, company, email or phone`,
    leaked.length === 0,
    JSON.stringify(leaked),
  );
  if (form === "estimator") {
    check(
      "estimator: result is masked in Clarity",
      await evaluate(`!!document.querySelector('[role="status"][data-clarity-mask="true"]')`),
    );
    const wa = await evaluate(
      `decodeURIComponent([...document.querySelectorAll('[role="status"] a[href*="wa.me"]')].map(a => a.href).find(h => h.includes("text=")) || "")`,
    );
    check(
      "estimator: WhatsApp message keeps project details and reference",
      /Project: /.test(wa) && /Reference: BT-/.test(wa),
      wa.replace(/\n/g, " | "),
    );
  }
}

ws.close();
chrome.kill();
console.log(failures ? `${failures} FAILED` : "all event checks passed");
process.exit(failures ? 1 : 0);
