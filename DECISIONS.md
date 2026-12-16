# SentryDigest design decisions

## Keep a rolling list and a daily archive

A bounded home page makes the latest news easy to scan. During a busy day,
the next refresh can push an article off the page before a reader follows
a link to it. The archive accumulates articles throughout the UTC day so
reports can link to a dated issue. The tradeoff is that a day's article
count can exceed the dashboard limit. Compare the two views by article URL
when investigating a missing item.

## Use source URLs for article anchors

Publishers can revise headlines and several publishers can cover the same
CVE. A title or CVE makes a poor identifier for an individual article.
SentryDigest derives the anchor from the normalized source URL instead.
This keeps a headline correction from breaking a link, but a publisher
changing the URL can create a second identity. Changes to normalization
require a new [contract version](contracts/README.md#releasing-a-new-version)
so existing reports can still resolve their links.

## Separate discovery leads from exploitation signals

An article may link to a vendor fix or a research note without establishing
whether anyone exploited the vulnerability. Keeping outbound links in
`cve-discovery-leads.json` lets a reader investigate them without treating
their presence as confirmation. Consumers that need the classification and
supporting evidence should read `cve-signals.json`.

## Publish from a committed snapshot

Fetching live feeds during a deployment could produce different briefings
from the same revision. The refresh job records the generated files in Git
and the static builder copies them from one revision. This increases the
size of the repository, but lets a reader trace a published page back to
the exact input files used by the builder. A fresh briefing requires a
refresh before publication.
