import { sharedDrive } from "../../google/sharedClients.js";
import { textResult } from "./result.js";
import type { ToolModule } from "./types.js";

const createSharedDocTool: ToolModule = {
  definition: {
    name: "create_shared_doc",
    description: "Tạo một file Google Docs mới nằm trong tài nguyên chung của hệ thống",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string", description: "Tiêu đề tài liệu" },
        parentFolderId: { type: "string", description: "ID của thư mục MCP_Shared_Basket" },
      },
      required: ["title", "parentFolderId"],
    },
  },
  handler: async (args) => {
    const file = await sharedDrive.files.create({
      requestBody: {
        name: args?.title as string,
        mimeType: "application/vnd.google-apps.document",
        parents: [args?.parentFolderId as string],
      },
      fields: "id, name",
    });

    return textResult(`Đã tạo tài liệu thành công trong rổ chung. ID: ${file.data.id}`);
  },
};

export const docsTools: ToolModule[] = [createSharedDocTool];
