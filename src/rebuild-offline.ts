import fs from "node:fs";
import path from "node:path";
import { writeFileAtomicSync } from "./effect-runtime";
import { assertSourceConfigContract } from "./source-config-contract";
import { generateRSSFeed } from "./generate-rss";
import { generateHTML } from "./render-news-html";
import { type RenderableArticle } from "./article-facets";
import {
  listDigestIssueDates,
  renderArchivePage,
  writeArchiveIndex,
  type DigestArchiveManifest,
} from "./digest-archive";
import {
  getCurrentInsightCves,
  loadCurrentInsightFindings,
} from "./current-insight-findings";
import { loadInsightSyncContext } from "./insight-sync-context";
import {
  getCurrentGrcFragments,
  loadCurrentGrcFindings,
} from "./current-grc-findings";
import { loadGrcSyncContext } from "./grc-sync-context";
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

export function rebuildOfflineArtifacts(options: { readonly outputRoot?: string } = {}): {
  readonly issueDate: string;
  readonly generatedAt: string;
  readonly itemCount: number;
  readonly signalCount: number;
} {
  const outputRoot = options.outputRoot || path.resolve(__dirname, "..");
  const newsDataPath = path.join(outputRoot, "news-data.json");
  const configPath = path.join(outputRoot, "config/news-sources.json");
  const feedInfoPath = path.join(outputRoot, "feed-info.json");
  const rssOutputPath = path.join(outputRoot, "feed.xml");

  const newsItems = JSON.parse(fs.readFileSync(newsDataPath, "utf8")) as RenderableArticle[];
  const config = JSON.parse(fs.readFileSync(configPath, "utf8")) as {
    sources: Array<{ name: string; url: string; enabled: boolean; lastContributedAt?: string | null }>;
    settings?: { maxNewsItems?: number; lastUpdated?: string };
  };
  assertSourceConfigContract(config);

  const existingFeedInfo = JSON.parse(fs.readFileSync(feedInfoPath, "utf8")) as {
    lastUpdated: string;
  };
  const generatedAt = new Date(existingFeedInfo.lastUpdated);
  if (!Number.isFinite(generatedAt.getTime())) {
    throw new Error("feed-info.json lastUpdated must be a valid timestamp for offline rebuild");
  }
  const issueDate = generatedAt.toISOString().slice(0, 10);

  const rssResult = generateRSSFeed({
    newsDataPath,
    configPath,
    rssOutputPath,
    feedInfoPath,
    now: generatedAt,
    logger: { log() {} },
  });

  const insightSnapshotPath = path.join(outputRoot, "sentryinsight-findings.json");
  const insightContextPath = path.join(outputRoot, "sentryinsight-context.json");
  const grcSnapshotPath = path.join(outputRoot, "grcinsight-findings.json");
  const grcContextPath = path.join(outputRoot, "grcinsight-context.json");

  const insightContext = fs.existsSync(insightContextPath)
    ? loadInsightSyncContext(insightContextPath)
    : null;
  const grcSyncContext = fs.existsSync(grcContextPath)
    ? loadGrcSyncContext(grcContextPath)
    : null;
  const currentInsightCves = fs.existsSync(insightSnapshotPath)
    ? getCurrentInsightCves(loadCurrentInsightFindings(insightSnapshotPath), generatedAt)
    : null;
  const currentGrcFragments = fs.existsSync(grcSnapshotPath)
    ? getCurrentGrcFragments(loadCurrentGrcFindings(grcSnapshotPath), generatedAt)
    : null;

  const issueDates = listDigestIssueDates(outputRoot);

  // Re-render only the current active archive issue HTML if present; never touch closed historical issues.
  const currentArchiveManifestPath = path.join(outputRoot, "archive", issueDate, "index.json");
  const currentArchiveHtmlPath = path.join(outputRoot, "archive", issueDate, "index.html");
  if (fs.existsSync(currentArchiveManifestPath)) {
    const manifest = JSON.parse(
      fs.readFileSync(currentArchiveManifestPath, "utf8"),
    ) as DigestArchiveManifest;
    const renderedArchiveHtml = renderArchivePage(manifest, issueDates);
    const existingArchiveHtml = fs.existsSync(currentArchiveHtmlPath)
      ? fs.readFileSync(currentArchiveHtmlPath, "utf8")
      : null;
    if (existingArchiveHtml !== renderedArchiveHtml) {
      writeFileAtomicSync(currentArchiveHtmlPath, renderedArchiveHtml);
    }
  }

  if (issueDates.length > 0) {
    writeArchiveIndex(outputRoot);
  }

  const connectionsSnapshot = buildReportingConnections({
    outputRoot,
    newsItems,
    generatedAt,
  });
  const priorConnectionsByFragment = groupConnectionsBySourceFragment(connectionsSnapshot);
  writeReportingConnectionsArtifact({
    outputRoot,
    snapshot: connectionsSnapshot,
  });

  const preservedTelemetry = loadPreservedExploitationTelemetry(
    path.join(outputRoot, "cve-signals.json"),
    issueDate,
  );
  const exploitationSignals = buildExploitationSignals({
    outputRoot,
    newsItems,
    generatedAt,
    telemetry: preservedTelemetry,
  });
  writeExploitationSignalsArtifact({
    outputRoot,
    snapshot: exploitationSignals,
  });

  const cveDiscoveryLeads = buildCveDiscoveryLeads({
    outputRoot,
    newsItems,
    cveSignals: exploitationSignals,
    config,
    generatedAt,
  });
  writeCveDiscoveryLeadsArtifact({
    outputRoot,
    snapshot: cveDiscoveryLeads,
  });

  writeFileAtomicSync(
    path.join(outputRoot, "index.html"),
    generateHTML(newsItems, {
      currentInsightCves,
      currentGrcFragments,
      exploitationSignals,
      cveDiscoveryLeads,
      generatedAt,
      insightContext,
      grcSyncContext,
      priorConnectionsByFragment,
      retainedIssueDates: issueDates,
      sourceHealth: rssResult.feedInfo.sourceHealth,
    }),
  );

  writeDigestBundleArtifacts({
    outputRoot,
    newsItems,
    config,
    feedInfo: rssResult.feedInfo,
    generatedAt,
    insightContext,
    grcSyncContext,
    currentInsightCves,
    currentGrcFragments,
    connections: connectionsSnapshot,
    exploitationSignals,
    cveDiscoveryLeads,
  });

  return {
    issueDate,
    generatedAt: generatedAt.toISOString(),
    itemCount: newsItems.length,
    signalCount: exploitationSignals.signals.length,
  };
}

if (require.main === module) {
  try {
    const result = rebuildOfflineArtifacts();
    console.log(
      `Rebuilt offline artifacts for ${result.issueDate} (${result.itemCount} items, ${result.signalCount} CVE signals)`,
    );
  } catch (error) {
    console.error(
      `Offline rebuild failed: ${error instanceof Error ? error.message : String(error)}`,
    );
    process.exit(1);
  }
}
