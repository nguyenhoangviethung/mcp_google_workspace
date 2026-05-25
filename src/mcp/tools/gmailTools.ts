import { ensurePersonalAuth, personalGmail } from "../../google/personalAuth.js";
import { textResult } from "./result.js";
import type { ToolModule } from "./types.js";

const getUnreadEmailsTool: ToolModule = {
  definition: {
    name: "get_unread_emails",
    description: "Lấy danh sách các email chưa đọc gần nhất từ Gmail cá nhân",
    inputSchema: {
      type: "object",
      properties: { maxResults: { type: "number", default: 5 } },
    },
  },
  handler: async (args) => {
    await ensurePersonalAuth();
    const res = await personalGmail.users.messages.list({
      userId: "me",
      q: "is:unread",
      maxResults: (args?.maxResults as number) || 5,
    });

    return textResult(JSON.stringify(res.data.messages || [], null, 2));
  },
};

export const gmailTools: ToolModule[] = [getUnreadEmailsTool];
