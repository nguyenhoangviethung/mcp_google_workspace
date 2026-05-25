import { google } from "googleapis";
import path from "path";

const sharedAuth = new google.auth.GoogleAuth({
  keyFile: path.join(process.cwd(), "service-account.json"),
  scopes: [
    "https://www.googleapis.com/auth/spreadsheets",
    "https://www.googleapis.com/auth/documents",
    "https://www.googleapis.com/auth/drive",
  ],
});

export const sharedSheets = google.sheets({ version: "v4", auth: sharedAuth });
export const sharedDrive = google.drive({ version: "v3", auth: sharedAuth });
