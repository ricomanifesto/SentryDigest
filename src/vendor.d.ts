declare module "rss" {
  interface RssFeedOptions {
    title: string;
    description?: string;
    feed_url: string;
    site_url: string;
    image_url?: string;
    language?: string;
    pubDate?: Date | string;
    ttl?: number | string;
    custom_namespaces?: Record<string, string>;
    custom_elements?: Array<Record<string, unknown>>;
  }

  interface RssItemOptions {
    title: string;
    description: string;
    url: string;
    guid?: string;
    categories?: ReadonlyArray<string>;
    author?: string;
    date: Date | string;
    custom_elements?: Array<Record<string, unknown>>;
  }

  class RSS {
    custom_elements: Array<Record<string, unknown>>;
    constructor(options: RssFeedOptions);
    item(itemOptions: RssItemOptions): this;
    xml(options?: { indent?: boolean | string }): string;
  }

  export = RSS;
}

declare module "sax" {
  interface XmlParser {
    onopentag: (tag: { name: string }) => void;
    onclosetag: () => void;
    ondoctype: () => void;
    write(text: string): XmlParser;
    close(): void;
  }
  export function parser(strict: boolean): XmlParser;
}

declare module "rss-parser/lib/utils" {
  const utils: { stripHtml(text: string): string };
  export default utils;
}
