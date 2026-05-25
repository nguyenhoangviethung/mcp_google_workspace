import { calendarTools } from "./calendarTools.js";
import { docsTools } from "./docsTools.js";
import { errorResult } from "./result.js";
import { gmailTools } from "./gmailTools.js";
import { sheetsTools } from "./sheetsTools.js";
import type { ToolArgs, ToolModule } from "./types.js";

const toolModules: ToolModule[] = [
  ...docsTools,
  ...sheetsTools,
  ...gmailTools,
  ...calendarTools,
];

const handlerMap = new Map(toolModules.map((tool) => [tool.definition.name, tool.handler]));

export const tools = toolModules.map((tool) => tool.definition);

export async function dispatchTool(name: string, args: ToolArgs) {
  const handler = handlerMap.get(name);
  if (!handler) {
    return errorResult("Không tìm thấy công cụ yêu cầu.");
  }

  try {
    return await handler(args);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Lỗi xử lý API";
    return errorResult(message);
  }
}
