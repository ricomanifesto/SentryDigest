// Public site configuration for generated pages and validators: which origin
// each site currently emits, and which origins validators accept while sites
// move from their legacy Pages roots to their production origins.
export type PublicSiteName = "SentryDigest" | "SentryInsight" | "GRCInsight";
export type OriginMode = "legacy" | "production";

export interface SiteOrigins {
  readonly legacy: string;
  readonly production: string;
  readonly emitted: OriginMode;
}

export interface SiteConfig {
  readonly schema_version: number;
  readonly site: PublicSiteName;
  readonly repository: string;
  readonly origins: Readonly<Record<PublicSiteName, SiteOrigins>>;
  readonly publication: {
    readonly mode: string;
    readonly proof: string;
  };
  readonly artifact_branch: string;
  readonly state_branch: string;
  readonly payload_builder: ReadonlyArray<string>;
  readonly proof_samples: Readonly<Record<string, string>>;
  readonly consumers?: ReadonlyArray<{
    readonly name: PublicSiteName;
    readonly repository: string;
    readonly event_type: string;
  }>;
}

interface PublicationKitConfigModule {
  readonly acceptedOrigins: (config: SiteConfig, site: PublicSiteName) => string[];
  readonly emittedOrigin: (config: SiteConfig, site: PublicSiteName) => string;
  readonly loadSiteConfig: (input: unknown) => SiteConfig;
}

// Keep live CommonJS requires external so publication/site.json overrides and
// pinned Git blob validation always read the repository's live config module.
const publicationKitConfig =
  require("../publication/kit/config") as PublicationKitConfigModule;
const rawSiteConfig = require("../publication/site.json") as unknown;

export const SITE_CONFIG: SiteConfig = publicationKitConfig.loadSiteConfig(rawSiteConfig);

export function acceptedOrigins(site: PublicSiteName): string[] {
  return publicationKitConfig.acceptedOrigins(SITE_CONFIG, site);
}

export function emittedOrigin(site: PublicSiteName): string {
  return publicationKitConfig.emittedOrigin(SITE_CONFIG, site);
}
