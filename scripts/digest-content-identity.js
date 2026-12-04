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

// src/digest-content-identity.ts
var digest_content_identity_exports = {};
__export(digest_content_identity_exports, {
  digestContentDigest: () => digestContentDigest
});
module.exports = __toCommonJS(digest_content_identity_exports);
var import_node_crypto = __toESM(require("node:crypto"));
var import_digest_archive = require("./digest-archive");
function canonicalRecord(article, index) {
  const { id, link, title, date, source, summary } = (0, import_digest_archive.canonicalArchiveArticle)(article, index);
  return JSON.stringify({ date, id, link, source, summary, title });
}
function digestContentDigest(newsData) {
  if (!Array.isArray(newsData)) {
    throw new Error("news-data.json must be an array of articles");
  }
  const records = newsData.map(canonicalRecord).sort((left, right) => Buffer.compare(Buffer.from(left), Buffer.from(right)));
  return import_node_crypto.default.createHash("sha256").update(records.join("\n")).digest("hex");
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  digestContentDigest
});
