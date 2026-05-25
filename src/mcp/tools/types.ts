export type ToolArgs = Record<string, unknown> | undefined;

export type ToolResponse = {
  isError?: boolean;
  content: Array<{ type: "text"; text: string }>;
};

export type ToolDefinition = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
};

export type ToolHandler = (args: ToolArgs) => Promise<ToolResponse>;

export type ToolModule = {
  definition: ToolDefinition;
  handler: ToolHandler;
};
