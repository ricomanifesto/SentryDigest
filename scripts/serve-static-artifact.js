#!/usr/bin/env node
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

// src/serve-static-artifact.ts
var serve_static_artifact_exports = {};
__export(serve_static_artifact_exports, {
  CONTENT_TYPES: () => CONTENT_TYPES,
  createArtifactServer: () => createArtifactServer
});
module.exports = __toCommonJS(serve_static_artifact_exports);
var import_node_fs = __toESM(require("node:fs"));
var import_node_http = __toESM(require("node:http"));
var import_node_path = __toESM(require("node:path"));
var import_build_static_artifact = require("./build-static-artifact");
var CONTENT_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8"
};
function lstatOrNull(filePath) {
  try {
    return import_node_fs.default.lstatSync(filePath);
  } catch {
    return null;
  }
}
function requestSegments(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (!decoded.startsWith("/") || decoded.includes("\\") || decoded.includes("\0")) return null;
  const segments = decoded.slice(1).split("/");
  if (segments.at(-1) === "") segments.pop();
  if (segments.some((segment) => segment === "" || segment === "." || segment === "..")) return null;
  return segments;
}
function resolveInside(root, segments) {
  let current = root;
  for (const segment of segments) {
    current = import_node_path.default.join(current, segment);
    const stats = lstatOrNull(current);
    if (!stats || stats.isSymbolicLink()) return null;
  }
  return { filePath: current, stats: lstatOrNull(current) };
}
function createArtifactServer(options) {
  const { root, site, inventoryDigest } = options;
  const artifactRoot = import_node_fs.default.realpathSync(root);
  const identity = `${site} ${inventoryDigest}`;
  const handle = (request, send) => {
    if (request.headers.host !== `127.0.0.1:${request.socket.localPort}`) {
      send(403);
      return;
    }
    if (!request.method || !["GET", "HEAD"].includes(request.method)) {
      send(405, { Allow: "GET, HEAD", "Content-Type": "text/plain; charset=utf-8" }, "Method not allowed\n");
      return;
    }
    const rawUrl = request.url || "";
    let url;
    try {
      url = new URL(rawUrl, "http://artifact.invalid");
    } catch {
      send(400, { "Content-Type": "text/plain; charset=utf-8" }, "Bad request\n");
      return;
    }
    if (!rawUrl.startsWith("/") || rawUrl.startsWith("//")) {
      send(400, { "Content-Type": "text/plain; charset=utf-8" }, "Bad request\n");
      return;
    }
    const notFound = () => send(404, { "Content-Type": "text/plain; charset=utf-8" }, "Not found\n");
    const segments = requestSegments(url.pathname);
    const target = segments && resolveInside(artifactRoot, segments);
    if (!target || !target.stats) {
      notFound();
      return;
    }
    let filePath = target.filePath;
    if (target.stats.isDirectory()) {
      const index = lstatOrNull(import_node_path.default.join(filePath, "index.html"));
      if (!index || !index.isFile()) {
        notFound();
        return;
      }
      if (!url.pathname.endsWith("/")) {
        send(301, { Location: `${url.pathname}/${url.search}` });
        return;
      }
      filePath = import_node_path.default.join(filePath, "index.html");
    } else if (!target.stats.isFile() || url.pathname.endsWith("/")) {
      notFound();
      return;
    }
    const contents = import_node_fs.default.readFileSync(filePath);
    send(
      200,
      {
        "Content-Type": CONTENT_TYPES[import_node_path.default.extname(filePath)] || "application/octet-stream",
        "Content-Length": contents.length
      },
      contents
    );
  };
  return import_node_http.default.createServer((request, response) => {
    const send = (status, headers = {}, body = "") => {
      response.writeHead(status, {
        "X-Static-Artifact": identity,
        "Cache-Control": "no-store",
        ...headers
      });
      response.end(request.method === "HEAD" ? void 0 : body);
    };
    try {
      handle(request, send);
    } catch {
      if (!response.headersSent) {
        send(500, { "Content-Type": "text/plain; charset=utf-8" }, "Server error\n");
      } else {
        response.destroy();
      }
    }
  });
}
function runCli() {
  const args = process.argv.slice(2);
  const option = (name) => {
    const index = args.indexOf(name);
    return index === -1 ? void 0 : args[index + 1];
  };
  const store = option("--store") ?? process.env.STATIC_ARTIFACT_STORE;
  const port = Number.parseInt(option("--port") || process.env.STATIC_ARTIFACT_PORT || "4174", 10);
  if (!store) {
    console.error("usage: serve-static-artifact.js --store <store> [--port <port>]");
    process.exit(2);
  }
  const current = (0, import_build_static_artifact.readCurrentBuild)(store, { verify: true });
  const server = createArtifactServer({
    root: current.artifactDir,
    site: current.site,
    inventoryDigest: current.inventoryDigest
  });
  server.listen(port, "127.0.0.1", () => {
    console.log(`${current.site} artifact ${current.inventoryDigest} listening on http://127.0.0.1:${port}`);
  });
}
if (require.main === module) {
  runCli();
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CONTENT_TYPES,
  createArtifactServer
});
