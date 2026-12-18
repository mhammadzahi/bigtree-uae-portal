import { authMarkdown } from "@/lib/agent-files/files";
import { agentFileResponse } from "@/lib/agent-files/http";

export function GET() {
  return agentFileResponse(authMarkdown(), "markdown");
}
