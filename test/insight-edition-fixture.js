module.exports = function edition(manifest) {
  const { report_date, generated_at, finding_count, complete_cve_count } = manifest;
  return '<script id="report-metadata" type="application/json">' +
    JSON.stringify({ report_date, generated_at, finding_count, complete_cve_count }) +
    '</script>' + manifest.cve_ids.map(cve =>
      '<span class="cve-handoff-target" id="' + cve.toLowerCase() + '"></span>').join('');
};
