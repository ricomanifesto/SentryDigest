import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Cheerio 1.2 still uses the domutils 3 re-export of domhandler.isTag.
// Remove this step when both selector packages support domutils 4.
const entries = {
  "cheerio-select/lib/index.js": "88acf4d77972751507b6d8f5467eb5b55c1302e8d391ab485e610fcedfddc66c",
  "cheerio-select/lib/esm/index.js": "26aa259e3f839f113fae7123201205bc56727bcf0f840fcb459c4e9b2862f0e5",
  "css-select/lib/index.js": "7a99d5f6dd568fa44ed04761fd2165e4c36ac67587f052000bb742b264b6845f",
  "css-select/lib/esm/index.js": "5c3f9861f525cdd1b3108d586b4a310e43ffb258d85fc6d689e86577e82f24fa",
};

const commonjs = [
  'var DomUtils = __importStar(require("domutils"));',
  'var DomUtils = { ...require("domutils"), isTag: require("domhandler").isTag };',
];
const esm = [
  'import * as DomUtils from "domutils";',
  'import * as utils from "domutils";\nimport { isTag } from "domhandler";\nconst DomUtils = { ...utils, isTag };',
];

export function installSelectorCompatibility(modules) {
  const updates = [];
  // Validate every input before writing. Repeated installs must reconstruct
  // the same byte-for-byte upstream file, including the original import.
  for (const [name, hash] of Object.entries(entries)) {
    const file = path.join(modules, name);
    if (fs.realpathSync(file) !== file || !fs.lstatSync(file).isFile()) {
      throw new Error(`Expected a regular installed file at ${name}`);
    }
    const [before, after] = name.includes("/esm/") ? esm : commonjs;
    const current = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(fs.readFileSync(file));
    const original = current.replace(after, before);
    if (!original.includes(before) || createHash("sha256").update(original).digest("hex") !== hash) {
      throw new Error(`Unexpected selector dependency at ${name}. Review the installed version.`);
    }
    if (current === original) updates.push([file, original.replace(before, after)]);
  }
  for (const [file, contents] of updates) fs.writeFileSync(file, contents);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  installSelectorCompatibility(fileURLToPath(new URL("../node_modules", import.meta.url)));
}
