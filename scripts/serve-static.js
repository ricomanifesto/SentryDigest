"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/serve-static.ts
var serve_static_exports = {};
__export(serve_static_exports, {
  createPreviewServer: () => createPreviewServer
});
module.exports = __toCommonJS(serve_static_exports);
var import_node_fs = __toESM(require("node:fs"));
var import_node_http = __toESM(require("node:http"));
var import_node_path = __toESM(require("node:path"));
var import_build_static_artifact = require("./build-static-artifact");
var contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8"
};
function createPreviewServer(options = {}) {
  const { root = import_node_path.default.resolve(__dirname, ".."), host = "127.0.0.1" } = options;
  if (host !== "127.0.0.1") {
    throw new Error("Preview host must be 127.0.0.1");
  }
  const siteRoot = import_node_fs.default.realpathSync(root);
  const server = import_node_http.default.createServer((request, response) => {
    const send = (status, body = "", headers = {}) => {
      response.writeHead(status, {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        ...headers
      });
      response.end(request.method === "HEAD" ? void 0 : body);
    };
    try {
      const address = server.address();
      const authority = `${host}:${address.port}`;
      if (request.headers.host !== authority) {
        send(403, "Forbidden");
        return;
      }
      if (!request.method || !["GET", "HEAD"].includes(request.method)) {
        send(405, "Method not allowed", { Allow: "GET, HEAD" });
        return;
      }
      let requestPath;
      try {
        const rawUrl = request.url || "";
        if (!rawUrl.startsWith("/") || rawUrl.startsWith("//")) {
          throw new Error("Invalid target");
        }
        requestPath = decodeURIComponent(new URL(rawUrl, `http://${authority}`).pathname);
        if (requestPath.includes("\\") || requestPath.includes("\0")) {
          throw new Error("Invalid path");
        }
      } catch {
        send(400, "Bad request");
        return;
      }
      const relativePath = requestPath === "/" ? "index.html" : `${requestPath.slice(1)}${requestPath.endsWith("/") ? "index.html" : ""}`;
      const segments = relativePath.split("/");
      if (segments.some((segment) => !segment || segment.startsWith(".")) || (0, import_build_static_artifact.classifyTrackedPath)(relativePath) !== "include") {
        send(404, "Not found");
        return;
      }
      try {
        (0, import_build_static_artifact.assertPublicPath)(relativePath);
      } catch {
        send(404, "Not found");
        return;
      }
      let filePath = siteRoot;
      for (const segment of segments) {
        filePath = import_node_path.default.join(filePath, segment);
        const stats = import_node_fs.default.lstatSync(filePath);
        if (stats.isSymbolicLink()) {
          send(404, "Not found");
          return;
        }
      }
      if (!import_node_fs.default.statSync(filePath).isFile()) {
        send(404, "Not found");
        return;
      }
      const contents = import_node_fs.default.readFileSync(filePath);
      send(200, contents, {
        "Content-Type": contentTypes[import_node_path.default.extname(filePath)] || "application/octet-stream",
        "Content-Length": contents.length
      });
    } catch (error) {
      if (!response.headersSent) {
        const code = error?.code;
        const status = code === "ENOENT" || code === "ENOTDIR" ? 404 : 500;
        send(status, status === 404 ? "Not found" : "Server error");
      } else {
        response.destroy();
      }
    }
  });
  return server;
}
if (require.main === module) {
  const port = Number.parseInt(process.env.PORT || "4173", 10);
  const server = createPreviewServer();
  server.listen(port, "127.0.0.1", () => {
    const address = server.address();
    console.log(`SentryDigest test server listening on http://127.0.0.1:${address.port}`);
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createPreviewServer
});
