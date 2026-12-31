import parserText from "rss-parser/lib/utils";

const BLOCK_TAG_START = /([^\n])<\/?(?:h|br|p|ul|ol|li|blockquote|section|table|tr|div)/g;
const TAG_START = /()</g;

// Returns a search for the first match at or after a position. Positions only
// move forward, so one pass over a text reads it once per pattern.
function forwardSearch(text: string, pattern: RegExp): (from: number) => number {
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

function removeTags(text: string, tagStart: RegExp, tagEnd: RegExp, replacement: string): string {
  const findEnd = forwardSearch(text, tagEnd);
  // rss-parser does not match a tag across these line terminators.
  const findBreak = forwardSearch(text, /[\r\u2028\u2029]/);
  let result = "";
  let copied = 0;
  tagStart.lastIndex = 0;
  for (let match = tagStart.exec(text); match; match = tagStart.exec(text)) {
    const end = findEnd(tagStart.lastIndex);
    if (end < findBreak(tagStart.lastIndex)) {
      result += text.slice(copied, match.index) + match[1] + replacement;
      copied = end + 1;
      // The character after a block tag belongs to this match, not the next.
      tagStart.lastIndex = copied + replacement.length;
    } else {
      tagStart.lastIndex = match.index + 1;
    }
  }
  return result + text.slice(copied);
}

// Same result as rss-parser's own tag removal: a block tag inside a line
// becomes a line break, then every remaining tag is dropped.
/** @public */
export function removeFeedTags(text: string): string {
  return removeTags(removeTags(text, BLOCK_TAG_START, />(?=[^\n])/, "\n"), TAG_START, />/, "");
}

// rss-parser has no option for this step. It looks the function up on each call.
parserText.stripHtml = removeFeedTags;
