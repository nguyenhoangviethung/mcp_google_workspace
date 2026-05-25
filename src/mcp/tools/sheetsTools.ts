import { sharedSheets } from "../../google/sharedClients.js";
import { textResult } from "./result.js";
import type { ToolModule } from "./types.js";

const appendSharedSheetTool: ToolModule = {
  definition: {
    name: "append_shared_sheet",
    description: "Ghi thêm dữ liệu vào một file tính bất kỳ trong hệ thống chung",
    inputSchema: {
      type: "object",
      properties: {
        spreadsheetId: { type: "string" },
        values: {
          type: "array",
          items: { type: "array", items: { type: "string" } },
          description: "Mảng hai chiều chứa dữ liệu",
        },
      },
      required: ["spreadsheetId", "values"],
    },
  },
  handler: async (args) => {
    await sharedSheets.spreadsheets.values.append({
      spreadsheetId: args?.spreadsheetId as string,
      range: "Sheet1!A:Z",
      valueInputOption: "USER_ENTERED",
      requestBody: { values: args?.values as string[][] },
    });

    return textResult("Đã cập nhật dữ liệu vào bảng tính chung thành công.");
  },
};

export const sheetsTools: ToolModule[] = [appendSharedSheetTool];
