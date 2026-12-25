import fs from "node:fs";
import path from "node:path";
import { withTempStageSync } from "./effect-runtime";
import { isVirtualEventPromotion } from "./feed-content-policy";
import { assertNewsDataContract } from "./news-data-contract";
import { assertSourceConfigContract } from "./source-config-contract";
import { newestContributionTimestamp, normalizeContributionTimestamp } from "./source-health";
import {
  listDigestIssueDates,
  renderArchiveIndex,
  renderArchivePage,
  summarizeArchiveIssue,
  type DigestArchiveManifest,
} from "./digest-archive";
import { generateRSSFeed } from "./generate-rss";
import { generateHTML, type RenderableArticle } from "./render-news-html";
import { getCurrentInsightCves, loadCurrentInsightFindings } from "./current-insight-findings";
import { loadInsightSyncContext } from "./insight-sync-context";
import { getCurrentGrcFragments, loadCurrentGrcFindings } from "./current-grc-findings";
import { loadGrcSyncContext } from "./grc-sync-context";
import { validateArtifacts } from "./validate-artifacts";
import { writeDigestBundleArtifacts } from "./digest-bundle";
import {
  buildReportingConnections,
  groupConnectionsBySourceFragment,
  writeReportingConnectionsArtifact,
} from "./reporting-connections";
import {
  buildExploitationSignals,
  loadPreservedExploitationTelemetry,
  writeExploitationSignalsArtifact,
} from "./exploitation-signals";
import {
  buildCveDiscoveryLeads,
  writeCveDiscoveryLeadsArtifact,
} from "./cve-discovery-leads";

export interface CleanupResult {
  readonly removedCurrent: number;
  readonly currentCount: number;
  readonly archives: Array<{
    readonly issueDate: string;
    readonly removed: number;
    readonly remaining: number;
  }>;
  changedFiles: string[];
}

export function cleanVirtualEventArtifacts(
  options: { readonly outputRoot?: string } = {},
): CleanupResult {
  const { outputRoot = path.resolve(__dirname, "..") } = options;
  const readJson = <T = unknown>(relative: string): T =>
    JSON.parse(fs.readFileSync(path.join(outputRoot, relative), "utf8")) as T;

  const config = readJson<{
    sources: Array<{ name: string; lastContributedAt?: string | null }>;
    settings?: Record<string, unknown>;
  }>("config/news-sources.json");
  const { enabledRssSources, maxNewsItems } = assertSourceConfigContract(config);
  const previousNews = readJson<unknown>("news-data.json");
  if (!Array.isArray(previousNews)) {
    throw new Error("news-data.json must be an array");
  }
  const typedPreviousNews = previousNews as Array<RenderableArticle & { source?: string; date?: string }>;
  const news = typedPreviousNews.filter((article) => !isVirtualEventPromotion(article));
  assertNewsDataContract(news, enabledRssSources, maxNewsItems);
  const removed = typedPreviousNews.filter(isVirtualEventPromotion);
  const retained = [...news];
  const issueDates = listDigestIssueDates(outputRoot);
  const archiveChanges: Array<{
    readonly relative: string;
    readonly manifest: DigestArchiveManifest;
    readonly removed: number;
  }> = [];

  const issues = issueDates.map((issueDate) => {
    const relative = `archive/${issueDate}/index.json`;
    const manifest = readJson<DigestArchiveManifest>(relative);
    const articles = manifest.articles.filter((article) => !isVirtualEventPromotion(article));
    const excluded = manifest.articles.filter(isVirtualEventPromotion);
    if (excluded.length && articles.length === 0) {
      throw new Error(`archive/${issueDate} has no publishable articles; preserve a non-empty issue`);
    }
    retained.push(...articles);
    removed.push(...excluded);
    if (excluded.length) {
      archiveChanges.push({
        relative,
        manifest: { ...manifest, articles } as DigestArchiveManifest,
        removed: excluded.length,
      });
    }
    return summarizeArchiveIssue(issueDate, articles);
  });

  // Only repair history proven to reference excluded records, using retained evidence.
  for (const source of config.sources) {
    const previousTimestamp = normalizeContributionTimestamp(source.lastContributedAt);
    if (
      previousTimestamp
      && removed.some(
        (article) =>
          article.source === source.name
          && normalizeContributionTimestamp(article.date) === previousTimestamp,
      )
    ) {
      source.lastContributedAt = newestContributionTimestamp(
        retained.filter((article) => article.source === source.name).map((article) => article.date),
      );
    }
  }

  const result: CleanupResult = {
    removedCurrent: typedPreviousNews.length - news.length,
    currentCount: news.length,
    archives: archiveChanges.map(({ manifest, removed: count }) => ({
      issueDate: manifest.issue_date,
      removed: count,
      remaining: manifest.articles.length,
    })),
    changedFiles: [],
  };

  if (!removed.length) {
    const validation = validateArtifacts(outputRoot);
    if (!validation.valid) {
      throw new Error(validation.failures.join("; "));
    }
    return result;
  }

  const files = [
    "news-data.json",
    "index.html",
    "index.md",
    "llms.txt",
    "robots.txt",
    "digest-bundle.json",
    "connections-30d.json",
    "cve-signals.json",
    "cve-discovery-leads.json",
    "feed.xml",
    "feed-info.json",
    "config/news-sources.json",
    "sitemap.xml",
    "sentryinsight-context.json",
    "sentryinsight-findings.json",
    "grcinsight-context.json",
    ...(fs.existsSync(path.join(outputRoot, "grcinsight-findings.json"))
      ? ["grcinsight-findings.json"]
      : []),
    "archive/index.html",
    ...issueDates.flatMap((date) => [`archive/${date}/index.json`, `archive/${date}/index.html`]),
  ];
  const original = new Map<string, Buffer>(
    files.map((file) => [file, fs.readFileSync(path.join(outputRoot, file))]),
  );

  return withTempStageSync(outputRoot, ".virtual-event-cleanup-", (stage) => {
    for (const [file, contents] of original) {
      fs.mkdirSync(path.dirname(path.join(stage, file)), { recursive: true });
      fs.writeFileSync(path.join(stage, file), contents);
    }
    fs.writeFileSync(path.join(stage, "news-data.json"), JSON.stringify(news, null, 2));
    fs.writeFileSync(path.join(stage, "config/news-sources.json"), JSON.stringify(config, null, 2));
    for (const { relative, manifest } of archiveChanges) {
      fs.writeFileSync(path.join(stage, relative), `${JSON.stringify(manifest, null, 2)}\n`);
      fs.writeFileSync(
        path.join(stage, path.dirname(relative), "index.html"),
        renderArchivePage(manifest, issueDates),
      );
    }
    fs.writeFileSync(path.join(stage, "archive/index.html"), renderArchiveIndex(issues));
    const feedInfo = readJson<{ lastUpdated: string }>("feed-info.json");
    const generatedAt = new Date(feedInfo.lastUpdated);
    const rss = generateRSSFeed({
      newsDataPath: path.join(stage, "news-data.json"),
      configPath: path.join(stage, "config/news-sources.json"),
      rssOutputPath: path.join(stage, "feed.xml"),
      feedInfoPath: path.join(stage, "feed-info.json"),
      now: new Date(feedInfo.lastUpdated),
      logger: { log() {} },
    });
    const grcFindingsStagePath = path.join(stage, "grcinsight-findings.json");
    const grcSyncContext = loadGrcSyncContext(path.join(stage, "grcinsight-context.json"));
    const currentGrcFragments = fs.existsSync(grcFindingsStagePath)
      ? getCurrentGrcFragments(loadCurrentGrcFindings(grcFindingsStagePath), generatedAt)
      : null;
    const currentInsightCves = getCurrentInsightCves(
      loadCurrentInsightFindings(path.join(stage, "sentryinsight-findings.json")),
      generatedAt,
    );
    const insightContext = loadInsightSyncContext(path.join(stage, "sentryinsight-context.json"));
    const connectionsSnapshot = buildReportingConnections({
      outputRoot: stage,
      newsItems: news,
      generatedAt,
    });
    const priorConnectionsByFragment = groupConnectionsBySourceFragment(connectionsSnapshot);
    const preservedTelemetry = loadPreservedExploitationTelemetry(
      path.join(stage, "cve-signals.json"),
      generatedAt.toISOString().slice(0, 10),
    );
    const exploitationSignals = buildExploitationSignals({
      outputRoot: stage,
      newsItems: news,
      generatedAt,
      telemetry: preservedTelemetry,
    });
    writeReportingConnectionsArtifact({
      outputRoot: stage,
      newsItems: news,
      generatedAt,
      snapshot: connectionsSnapshot,
    });
    writeExploitationSignalsArtifact({
      outputRoot: stage,
      snapshot: exploitationSignals,
    });
    const cveDiscoveryLeads = buildCveDiscoveryLeads({
      outputRoot: stage,
      newsItems: news,
      cveSignals: exploitationSignals,
      config,
      generatedAt,
    });
    writeCveDiscoveryLeadsArtifact({
      outputRoot: stage,
      snapshot: cveDiscoveryLeads,
    });
    fs.writeFileSync(
      path.join(stage, "index.html"),
      generateHTML(news, {
        generatedAt,
        currentInsightCves,
        currentGrcFragments,
        exploitationSignals,
        cveDiscoveryLeads,
        insightContext,
        grcSyncContext,
        priorConnectionsByFragment,
        retainedIssueDates: issueDates,
        sourceHealth: rss.feedInfo.sourceHealth,
      }),
    );
    writeDigestBundleArtifacts({
      outputRoot: stage,
      newsItems: news,
      config,
      feedInfo: rss.feedInfo,
      generatedAt,
      insightContext,
      grcSyncContext,
      currentInsightCves,
      currentGrcFragments,
      connections: connectionsSnapshot,
      exploitationSignals,
      cveDiscoveryLeads,
    });
    const validation = validateArtifacts(stage);
    if (!validation.valid) {
      throw new Error(validation.failures.join("; "));
    }

    const changes = files.filter(
      (file) => !fs.readFileSync(path.join(stage, file)).equals(original.get(file)!),
    );
    // Detect concurrent artifact edits before replacing any validated staged output.
    for (const [file, contents] of original) {
      if (!fs.readFileSync(path.join(outputRoot, file)).equals(contents)) {
        throw new Error(`Artifact changed during cleanup: ${file}`);
      }
    }
    for (const file of changes) {
      fs.renameSync(path.join(stage, file), path.join(outputRoot, file));
    }
    result.changedFiles = changes;
    return result;
  });
}

if (require.main === module) {
  try {
    console.log(JSON.stringify(cleanVirtualEventArtifacts(), null, 2));
  } catch (error) {
    console.error(`Artifact cleanup aborted: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  }
}
