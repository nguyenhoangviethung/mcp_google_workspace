import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import dotenv from "dotenv";
import { createServer } from "./mcp/createServer.js";

dotenv.config();

const server = createServer();

const transport = new StdioServerTransport();
await server.connect(transport);
