# Luong Hoat Dong MCP Google Workspace

## 1. Tong quan

Code duoc tach theo 3 lop:

- Bootstrap: `src/index.ts`
- MCP layer (route request + tool registry): `src/mcp/*`
- Google integration layer (auth + API clients): `src/google/*`

Muc tieu: `index.ts` gon, logic xu ly nam o module chuyen trach de de review va de mo rong.

## 2. Luong khoi dong

1. Chay `src/index.ts`.
2. `dotenv.config()` nap bien moi truong.
3. Goi `createServer()` trong `src/mcp/createServer.ts`.
4. Tao `StdioServerTransport`.
5. `server.connect(transport)` de MCP server bat dau lang nghe request.

## 3. MCP server lam gi

Trong `createServer.ts`:

- Tao `Server` voi ten `mcp-google-enterprise-bridge`.
- Dang ky `ListToolsRequestSchema`:
  - Tra ve danh sach tools tu `src/mcp/tools/index.ts`.
- Dang ky `CallToolRequestSchema`:
  - Lay `name` + `arguments` tu request.
  - Chuyen xu ly qua `dispatchTool(...)` trong `src/mcp/tools/index.ts`.

## 4. Danh sach tool hien tai

Tools duoc gom theo cum API trong `src/mcp/tools/`:

1. `docsTools.ts`
2. `sheetsTools.ts`
3. `gmailTools.ts`
4. `calendarTools.ts`

Moi file cum API export mot mang `ToolModule[]`, ben trong moi `ToolModule` gom:

- `definition`: metadata + `inputSchema`
- `handler`: business logic cua tool

## 5. Luong xu ly tung tool

`src/mcp/tools/index.ts` la tool registry:

1. Import cac cum tools theo API.
2. Hop nhat ve `toolModules[]` bang spread (`...docsTools`, `...sheetsTools`, ...).
3. Tao `handlerMap` theo `tool name`.
4. Export:
   - `tools`: danh sach definition cho `ListTools`.
   - `dispatchTool(name, args)`: tim handler va chay tool.
5. Bat loi tap trung (unknown tool, runtime error).

`src/mcp/tools/result.ts` cung cap helper tra response:

- `textResult(...)`
- `errorResult(...)`

### 5.1 Tool dung tai nguyen chung (Service Account)

- `docsTools.ts`
  - Dung `sharedDrive.files.create(...)`
  - Tao Google Doc trong folder `parentFolderId`.
- `sheetsTools.ts`
  - Dung `sharedSheets.spreadsheets.values.append(...)`
  - Ghi du lieu vao `Sheet1!A:Z`.

Client duoc tao o `src/google/sharedClients.ts` bang `service-account.json`.

### 5.2 Tool dung tai nguyen ca nhan (OAuth2)

- `gmailTools.ts`
  - Goi `ensurePersonalAuth()`.
  - Dung `personalGmail.users.messages.list(...)` voi query `is:unread`.
- `calendarTools.ts`
  - Goi `ensurePersonalAuth()`.
  - Dung `personalCalendar.events.list(...)` lay su kien toi.

OAuth flow nam o `src/google/personalAuth.ts`.

## 6. OAuth flow chi tiet

`ensurePersonalAuth()`:

1. Neu co `user-tokens.json`:
   - Doc token va `oauth2Client.setCredentials(...)`.
   - Ket thuc nhanh.
2. Neu chua co token:
   - Mo server Express tam tren `http://localhost:3000`.
   - Tao `authUrl`, mo trinh duyet bang `open(...)`.
   - Nhan callback `/oauth2callback?code=...`.
   - Doi `code` lay token, luu vao `user-tokens.json`.
   - Dong server tam.

## 7. So do luong tong quat

```mermaid
flowchart TD
  A[index.ts] --> B[createServer()]
  B --> C[ListTools -> tools/index.ts]
  B --> D[CallTool -> dispatchTool]
  D --> E[handlerMap lookup]
  E --> F[tool file handler]
  F --> G{Google API type}
  G --> H[sharedClients: Drive/Sheets]
  G --> I[ensurePersonalAuth]
  I --> J[personalAuth: Gmail/Calendar]
  H --> K[MCP text response]
  J --> K
```

## 8. Diem can luu y khi mo rong

1. Them tool moi:
   - Neu da co cum API: them `ToolModule` moi vao file cum do.
   - Neu la API moi: tao file cum moi (vi du `driveTools.ts`), export `ToolModule[]`.
   - Import cum moi trong `src/mcp/tools/index.ts` va spread vao `toolModules`.
2. Neu la API ca nhan Google:
   - Can scope phu hop trong `OAUTH_SCOPES`.
3. Giu `index.ts` toi gian:
   - Khong dua business logic vao file bootstrap.
