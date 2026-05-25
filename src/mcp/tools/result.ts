import type { ToolResponse } from "./types.js";

export function textResult(text: string): ToolResponse {
  return { content: [{ type: "text", text }] };
}

export function errorResult(message: string): ToolResponse {
  return { isError: true, content: [{ type: "text", text: message }] };
}
