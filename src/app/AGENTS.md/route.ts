import { agentsMarkdown } from "@/lib/agent-files/files";
import { agentFileResponse } from "@/lib/agent-files/http";

/** Guidance for AI agents. /agents.md is rewritten here in next.config.ts. */
export function GET() {
  return agentFileResponse(agentsMarkdown(), "markdown");
}
