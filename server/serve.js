// Petit serveur sans dépendance pour diffuser BlockHeroes sur un réseau local
// (ordinateur de classe, Raspberry Pi, serveur mobile…).
//   npm run build && npm run serve            -> port 8080
//   PORT=3000 npm run serve                   -> autre port
//   DOSSIER=dist-offline npm run serve        -> autre dossier

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..", process.env.DOSSIER || "dist");
const port = Number(process.env.PORT || 8080);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

if (!fs.existsSync(path.join(root, "index.html"))) {
  console.error(`Rien de construit dans ${root}. Lancez d'abord : npm run build`);
  process.exit(1);
}

const server = http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400).end(); return; }
  let file = path.normalize(path.join(root, urlPath));
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Introuvable"); return; }
    const type = TYPES[path.extname(file).toLowerCase()] || "application/octet-stream";
    const cache = file.includes(`${path.sep}assets${path.sep}`) ? "public, max-age=31536000, immutable" : "no-cache";
    res.writeHead(200, { "Content-Type": type, "Cache-Control": cache });
    res.end(data);
  });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`BlockHeroes est en ligne.`);
  console.log(`  Sur cet ordinateur : http://localhost:${port}`);
  for (const nets of Object.values(os.networkInterfaces())) {
    for (const n of nets || []) {
      if (n.family === "IPv4" && !n.internal) console.log(`  Sur le réseau local : http://${n.address}:${port}`);
    }
  }
});
