import express from "express";
import fs from "fs";
import open from "open";
import path from "path";
import { google } from "googleapis";

const TOKEN_PATH = path.join(process.cwd(), "user-tokens.json");
const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  "http://localhost:3000/oauth2callback"
);

const OAUTH_SCOPES = [
  "https://www.googleapis.com/auth/drive.readonly",
  "https://www.googleapis.com/auth/gmail.modify",
  "https://www.googleapis.com/auth/calendar.events",
];

export async function ensurePersonalAuth() {
  if (fs.existsSync(TOKEN_PATH)) {
    const tokens = JSON.parse(fs.readFileSync(TOKEN_PATH, "utf-8"));
    oauth2Client.setCredentials(tokens);
    return;
  }

  return new Promise<void>((resolve) => {
    const app = express();
    const server = app.listen(3000, async () => {
      const authUrl = oauth2Client.generateAuthUrl({
        access_type: "offline",
        prompt: "consent",
        scope: OAUTH_SCOPES,
      });
      console.error("Vui lòng mở trình duyệt để cấp quyền truy cập Mail, Lịch và Drive cá nhân...");
      await open(authUrl);
    });

    app.get("/oauth2callback", async (req, res) => {
      const { code } = req.query;
      if (code) {
        const { tokens } = await oauth2Client.getToken(code as string);
        oauth2Client.setCredentials(tokens);
        fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens, null, 2));
        res.send("Xác thực thành công! Bạn có thể đóng tab này.");
        server.close();
        resolve();
      }
    });
  });
}

export const personalGmail = google.gmail({ version: "v1", auth: oauth2Client });
export const personalCalendar = google.calendar({ version: "v3", auth: oauth2Client });
