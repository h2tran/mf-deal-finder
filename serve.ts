// Serves app/ over HTTP for local testing:
//   node serve.ts            -> http://localhost:8080/
//   node serve.ts --port=9000
// Static files only, no network fetches, nothing written.

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "app");
const portArg = process.argv.find((arg) => arg.startsWith("--port="));
const port = Number(portArg?.split("=")[1] ?? 8080);

const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

const server = createServer(async (req, res) => {
  const requestPath = decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname);
  const joined = path.join(appRoot, requestPath === "/" ? "index.html" : requestPath);
  if (!joined.startsWith(appRoot)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  try {
    const body = await readFile(joined);
    const type = CONTENT_TYPES[path.extname(joined)] ?? "application/octet-stream";
    res.writeHead(200, { "content-type": type });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
});

server.listen(port, () => {
  console.log(`DealHound at http://localhost:${port}/`);
});
