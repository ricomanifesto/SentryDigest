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

// src/feed-item-text.ts
var feed_item_text_exports = {};
__export(feed_item_text_exports, {
  removeFeedTags: () => removeFeedTags
});
module.exports = __toCommonJS(feed_item_text_exports);
var import_utils = __toESM(require("rss-parser/lib/utils"));
var BLOCK_TAG_START = /([^\n])<\/?(?:h|br|p|ul|ol|li|blockquote|section|table|tr|div)/g;
var TAG_START = /()</g;
function forwardSearch(text, pattern) {
  const matcher = new RegExp(pattern, "g");
  let found = -1;
  return (from) => {
    if (found < from) {
      matcher.lastIndex = from;
      found = matcher.exec(text)?.index ?? Infinity;
    }
    return found;
  };
}
function removeTags(text, tagStart, tagEnd, replacement) {
  const findEnd = forwardSearch(text, tagEnd);
  const findBreak = forwardSearch(text, /[\r\u2028\u2029]/);
  let result = "";
  let copied = 0;
  tagStart.lastIndex = 0;
  for (let match = tagStart.exec(text); match; match = tagStart.exec(text)) {
    const end = findEnd(tagStart.lastIndex);
    if (end < findBreak(tagStart.lastIndex)) {
      result += text.slice(copied, match.index) + match[1] + replacement;
      copied = end + 1;
      tagStart.lastIndex = copied + replacement.length;
    } else {
      tagStart.lastIndex = match.index + 1;
    }
  }
  return result + text.slice(copied);
}
function removeFeedTags(text) {
  return removeTags(removeTags(text, BLOCK_TAG_START, />(?=[^\n])/, "\n"), TAG_START, />/, "");
}
import_utils.default.stripHtml = removeFeedTags;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  removeFeedTags
});
