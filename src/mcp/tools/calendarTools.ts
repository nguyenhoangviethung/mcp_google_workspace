import { ensurePersonalAuth, personalCalendar } from "../../google/personalAuth.js";
import { textResult } from "./result.js";
import type { ToolModule } from "./types.js";

const listCalendarEventsTool: ToolModule = {
  definition: {
    name: "list_calendar_events",
    description: "Xem lịch trình các sự kiện sắp tới trong Google Calendar cá nhân",
    inputSchema: {
      type: "object",
      properties: { maxResults: { type: "number", default: 10 } },
    },
  },
  handler: async (args) => {
    await ensurePersonalAuth();
    const res = await personalCalendar.events.list({
      calendarId: "primary",
      timeMin: new Date().toISOString(),
      maxResults: (args?.maxResults as number) || 10,
      singleEvents: true,
      orderBy: "startTime",
    });

    return textResult(JSON.stringify(res.data.items || [], null, 2));
  },
};

export const calendarTools: ToolModule[] = [listCalendarEventsTool];
