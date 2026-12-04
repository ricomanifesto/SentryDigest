"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/public-site.ts
var public_site_exports = {};
__export(public_site_exports, {
  SITE_CONFIG: () => SITE_CONFIG,
  acceptedOrigins: () => acceptedOrigins,
  emittedOrigin: () => emittedOrigin
});
module.exports = __toCommonJS(public_site_exports);
var publicationKitConfig = require("../publication/kit/config");
var rawSiteConfig = require("../publication/site.json");
var SITE_CONFIG = publicationKitConfig.loadSiteConfig(rawSiteConfig);
function acceptedOrigins(site) {
  return publicationKitConfig.acceptedOrigins(SITE_CONFIG, site);
}
function emittedOrigin(site) {
  return publicationKitConfig.emittedOrigin(SITE_CONFIG, site);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SITE_CONFIG,
  acceptedOrigins,
  emittedOrigin
});
