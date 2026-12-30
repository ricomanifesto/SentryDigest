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

// src/render-reader-script.ts
var render_reader_script_exports = {};
__export(render_reader_script_exports, {
  renderReaderScript: () => renderReaderScript,
  renderThemeScript: () => renderThemeScript
});
module.exports = __toCommonJS(render_reader_script_exports);
var import_generated_artifact_contracts = require("./generated-artifact-contracts");
var import_article_facets = require("./article-facets");
var THEME_STORAGE_KEY = "sentrydigest:theme";
var LIGHT_THEME_COLOR = "#f6f5f1";
var DARK_THEME_COLOR = "#0c1220";
function renderArchiveIndexScript() {
  return `      const searchInput = document.getElementById('archiveSearch');
      const sourceSelect = document.getElementById('archiveSourceFilter');
      const resetButton = document.getElementById('archiveResetFilters');
      const emptyResetButton = document.getElementById('archiveEmptyResetFilters');
      const statusLine = document.getElementById('archiveFilterStatus');
      const emptyPanel = document.getElementById('archiveEmptyFiltered');
      const emptyMessage = document.getElementById('archiveEmptyFilteredMessage');
      const issueItems = Array.prototype.slice.call(document.querySelectorAll('#archiveIssues > li.archive-issue-item'));
      const indexedIssues = issueItems.map(function(item){
        return {
          el: item,
          search: (item.getAttribute('data-search') || '').toLowerCase(),
          sources: new Set((item.getAttribute('data-sources') || '').split('|').filter(Boolean)),
        };
      });
      const totalIssues = indexedIssues.length;
      const issueWord = totalIssues === 1 ? 'issue' : 'issues';

      function hydrateArchiveQuery(){
        const params = new URLSearchParams(window.location.search);
        if (searchInput) searchInput.value = params.get('q') || '';
        if (sourceSelect) {
          const candidateSource = params.get('source') || '';
          const hasOption = Array.prototype.some.call(sourceSelect.options || [], function(option){
            return option.value === candidateSource;
          });
          sourceSelect.value = hasOption ? candidateSource : '';
        }
      }

      function syncArchiveQuery(queryValue, sourceValue){
        if (!window.history || !window.history.replaceState) return;
        const params = new URLSearchParams(window.location.search);
        if (queryValue) {
          params.set('q', queryValue);
        } else {
          params.delete('q');
        }
        if (sourceValue) {
          params.set('source', sourceValue);
        } else {
          params.delete('source');
        }
        const nextSearch = params.toString();
        const currentUrl = window.location.pathname + window.location.search + window.location.hash;
        const nextUrl = window.location.pathname + (nextSearch ? '?' + nextSearch : '') + window.location.hash;
        if (nextUrl !== currentUrl) {
          window.history.replaceState(null, '', nextUrl);
        }
      }

      function updateArchiveFilter(statusPrefix){
        const rawQuery = searchInput && searchInput.value ? searchInput.value.trim() : '';
        const tokens = rawQuery ? rawQuery.toLowerCase().split(/\\s+/).filter(Boolean) : [];
        const selectedSource = sourceSelect && sourceSelect.value ? sourceSelect.value : '';
        let visibleCount = 0;

        indexedIssues.forEach(function(record){
          const matchesQuery = tokens.length === 0 || tokens.every(function(token){
            return record.search.includes(token);
          });
          const matchesSource = !selectedSource || record.sources.has(selectedSource);
          const visible = matchesQuery && matchesSource;
          record.el.hidden = !visible;
          record.el.style.display = visible ? '' : 'none';
          if (visible) visibleCount += 1;
        });

        const noMatchText = selectedSource && rawQuery
          ? 'No retained issues from ' + selectedSource + ' match the current filters.'
          : 'No retained issues match the current filters.';
        if (emptyPanel) {
          emptyPanel.hidden = visibleCount !== 0;
        }
        if (emptyMessage && visibleCount === 0) {
          emptyMessage.textContent = noMatchText;
        }
        if (statusLine) {
          const baseStatus = 'Showing ' + visibleCount + ' of ' + totalIssues + ' retained ' + issueWord + '.';
          const withEmpty = visibleCount === 0 ? noMatchText + ' ' + baseStatus : baseStatus;
          statusLine.textContent = typeof statusPrefix === 'string' && statusPrefix
            ? statusPrefix + ' ' + withEmpty
            : withEmpty;
        }
        syncArchiveQuery(rawQuery, selectedSource);
      }

      function resetArchiveFilters(){
        if (searchInput) searchInput.value = '';
        if (sourceSelect) sourceSelect.value = '';
        updateArchiveFilter('Filters reset.');
        if (searchInput && typeof searchInput.focus === 'function') searchInput.focus();
      }

      if (searchInput) {
        searchInput.addEventListener('input', function(){ updateArchiveFilter(''); });
        searchInput.addEventListener('search', function(){ updateArchiveFilter(''); });
      }
      if (sourceSelect) {
        sourceSelect.addEventListener('change', function(){ updateArchiveFilter(''); });
      }
      if (resetButton) resetButton.addEventListener('click', resetArchiveFilters);
      if (emptyResetButton) emptyResetButton.addEventListener('click', resetArchiveFilters);

      window.addEventListener('pageshow', function(){ hydrateArchiveQuery(); updateArchiveFilter(''); });
      window.addEventListener('popstate', function(){ hydrateArchiveQuery(); updateArchiveFilter(''); });
      hydrateArchiveQuery();
      updateArchiveFilter('');`;
}
function renderThemeScript() {
  return `<script>(function(){var s;try{s=localStorage.getItem('${THEME_STORAGE_KEY}');}catch(_){}var t=s==='dark'||s==='light'?s:(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='dark'?'${DARK_THEME_COLOR}':'${LIGHT_THEME_COLOR}');})();</script>`;
}
function renderReaderScript({
  archiveIndex,
  retained,
  generatedAt,
  totalItems,
  sourceCount
}) {
  const themeBootstrap = `  <script>
    (function(){
      const root = document.documentElement;
      const themeKey = '${THEME_STORAGE_KEY}';
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      const btn = document.getElementById('themeToggle');
      btn && btn.addEventListener('click', function(){
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        if (themeMeta) themeMeta.setAttribute('content', next === 'dark' ? '${DARK_THEME_COLOR}' : '${LIGHT_THEME_COLOR}');
        try { localStorage.setItem(themeKey, next); } catch (_) {}
      });`;
  if (archiveIndex) {
    return `${themeBootstrap}

${renderArchiveIndexScript()}
    })();
  </script>`;
  }
  return `${themeBootstrap}

      const q = (sel) => document.querySelector(sel);
      const qa = (sel) => Array.prototype.slice.call(document.querySelectorAll(sel));
      const search = q('#search');
      const sourceFilter = q('#sourceFilter');
      const severityFilter = q('#severityFilter');
      const tagFilter = q('#tagFilter');
      const vendorFilter = q('#vendorFilter');
      const ageFilter = q('#ageFilter');
      const handoffFilter = q('#handoffFilter');
      const emptyFilteredState = q('#emptyFilteredState');
      const emptyFilteredMessage = q('#emptyFilteredMessage');
      const activeFilters = q('#activeFilters');
      const filterStatusAnnouncement = q('#filterStatusAnnouncement');
      const resetFilters = q('#resetFilters');
      const emptyResetFilters = q('#emptyResetFilters');
      const advancedFilters = q('#advancedFilters');
      const filterInsights = q('#filterInsights');
      const sourceFilterStatus = q('${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.statusSelector}');
      const operatorLanes = qa('.operator-lane').map(function(lane){
        return {
          el: lane,
          cue: lane.getAttribute('data-lane-cue') || '',
          countTarget: lane.querySelector('[data-lane-count]'),
          linkTarget: lane.querySelector('[data-lane-link]'),
          emptyTarget: lane.querySelector('[data-lane-empty]'),
          destinationTarget: lane.querySelector('[data-lane-destination]'),
          destinationLabel: lane.querySelector('[data-lane-destination-label]'),
        };
      });
      const sourceCoverageButtons = qa('${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.buttonSelector}').map(function(button){
        return {
          el: button,
          source: button.getAttribute('${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}') || '',
        };
      });
      const stats = q('#stats');
      const cards = qa('article.news-item').map(function(card){
        const titleEl = card.querySelector('.news-title');
        const titleLink = card.querySelector('.news-title a');
        const previewEl = card.querySelector('.summary-preview-text');
        const fullEl = card.querySelector('.summary-full');
        let summaryText = '';
        if (previewEl || fullEl) {
          summaryText = ((previewEl ? previewEl.textContent : '') + ' ' + (fullEl ? fullEl.textContent : '')).trim();
        } else {
          const summaryEl = card.querySelector('.news-summary');
          summaryText = summaryEl ? (summaryEl.textContent || '') : (card.getAttribute('data-summary') || '');
        }
        const titleText = titleEl ? (titleEl.textContent || '') : (card.getAttribute('data-title') || '');
        const tagsList = (card.getAttribute('data-tags') || '').split(',').filter(Boolean);
        const vendorsList = (card.getAttribute('data-vendors') || '').split(',').filter(Boolean);
        const handoffList = (card.getAttribute('data-handoff-cues') || '').split(',').filter(Boolean);
        const handoffsByCue = new Map();
        Array.prototype.forEach.call(card.querySelectorAll('[data-handoff-cue]'), function(link){
          const cue = link.getAttribute('data-handoff-cue');
          if (cue && !handoffsByCue.has(cue)) {
            handoffsByCue.set(cue, {
              href: link.getAttribute('href') || '',
              destinationLabel: link.getAttribute('data-destination-label') || '',
            });
          }
        });
        return {
          el: card,
          titleLower: titleText.toLowerCase(),
          summaryLower: summaryText.toLowerCase(),
          source: card.getAttribute('data-source') || '',
          severity: card.getAttribute('data-severity') || '',
          tagsList: tagsList,
          tags: new Set(tagsList),
          vendorsList: vendorsList,
          vendors: new Set(vendorsList),
          handoffList: handoffList,
          handoffCues: new Set(handoffList),
          ageBucket: card.getAttribute('data-age-bucket') || '',
          publishedAt: card.getAttribute('data-published-at') || '',
          ageLabelTarget: card.querySelector('[data-age-label]'),
          ageDetailTarget: card.querySelector('[data-age-detail]'),
          hasTitleLink: Boolean(titleLink),
          titleLinkText: titleLink ? (titleLink.textContent || '') : '',
          titleLinkHref: titleLink ? (titleLink.getAttribute('href') || '') : '',
          handoffsByCue: handoffsByCue,
        };
      });
      const cadenceStatus = q('${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceSelector}');
      const cadenceLabel = cadenceStatus && cadenceStatus.querySelector('${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceLabelSelector}');
      const digestUpdatedTime = q('${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.updatedTimeSelector}');
      const filterParams = {
        search: 'q',
        sourceFilter: 'source',
        severityFilter: 'severity',
        tagFilter: 'tag',
        vendorFilter: 'vendor',
        ageFilter: 'age',
        handoffFilter: 'handoff',
      };
      const filterControls = {
        search,
        sourceFilter,
        severityFilter,
        tagFilter,
        vendorFilter,
        ageFilter,
        handoffFilter,
      };
      const filterLabels = {
        search: 'Search',
        sourceFilter: 'Source',
        severityFilter: 'Severity',
        tagFilter: 'Topic',
        vendorFilter: 'Vendor',
        ageFilter: 'Age',
        handoffFilter: 'Handoff',
      };

      function readQueryFilterState(){
        const params = new URLSearchParams(window.location.search);
        const state = {};
        Object.keys(filterParams).forEach(function(key){
          const raw = params.get(filterParams[key]);
          state[key] = raw === null ? '' : raw;
        });
        return state;
      }

      function applyQueryState(){
        const state = readQueryFilterState();
        Object.keys(filterParams).forEach(function(key){
          const control = filterControls[key];
          if (!control) return;
          const nextValue = state[key];
          if (control.tagName === 'SELECT') {
            const options = control.options ? Array.prototype.slice.call(control.options) : [];
            const hasOption = nextValue === '' || options.some(function(option){
              return option.value === nextValue;
            });
            control.value = hasOption ? nextValue : '';
          } else {
            control.value = nextValue;
          }
        });
      }

      function syncQueryState(){
        if (!window.history || !window.history.replaceState) return;
        const params = new URLSearchParams(window.location.search);
        Object.keys(filterParams).forEach(function(key){
          const control = filterControls[key];
          const value = control && control.value || '';
          if (value) {
            params.set(filterParams[key], value);
          } else {
            params.delete(filterParams[key]);
          }
        });
        const nextSearch = params.toString();
        const nextUrl = window.location.pathname + (nextSearch ? '?' + nextSearch : '') + window.location.hash;
        const currentUrl = window.location.pathname + window.location.search + window.location.hash;
        if (nextUrl !== currentUrl) {
          window.history.replaceState(null, '', nextUrl);
        }
      }

      function getControlLabel(control){
        if (!control) return '';
        if (control.tagName === 'SELECT' && control.selectedOptions && control.selectedOptions.length > 0) {
          return control.selectedOptions[0].textContent || control.value;
        }
        return control.value || '';
      }

      function renderActiveFilters(){
        if (!activeFilters) return;
        const activeFiltersList = Object.keys(filterControls)
          .map(function(key){
            const control = filterControls[key];
            const value = control && control.value || '';
            const label = getControlLabel(control);
            return value ? { key, label } : null;
          })
          .filter(Boolean);
        activeFilters.textContent = '';
        activeFilters.hidden = activeFiltersList.length === 0;
        if (resetFilters) resetFilters.hidden = activeFiltersList.length === 0;
        activeFiltersList.forEach(function(activeFilter){
          const key = activeFilter.key;
          const label = activeFilter.label;
          const chip = document.createElement('span');
          chip.className = 'active-filter-chip';
          chip.setAttribute('role', 'listitem');
          const chipText = document.createElement('span');
          chipText.textContent = filterLabels[key] + ': ' + label;
          const clearButton = document.createElement('button');
          clearButton.className = 'active-filter-clear';
          clearButton.type = 'button';
          clearButton.setAttribute('data-filter-key', key);
          clearButton.setAttribute('aria-label', 'Clear ' + filterLabels[key] + ': ' + label + ' filter');
          clearButton.textContent = '×';
          chip.appendChild(chipText);
          chip.appendChild(clearButton);
          activeFilters.appendChild(chip);
        });
      }

      function incrementCount(counts, value){
        if (!value) return;
        counts[value] = (counts[value] || 0) + 1;
      }

      function collectListCounts(counts, values){
        for (let idx = 0; idx < values.length; idx += 1) {
          incrementCount(counts, values[idx]);
        }
      }

      function appendInsightGroup(label, counts, limit){
        const entries = Object.keys(counts)
          .map(function(value){ return { value, count: counts[value] }; })
          .sort(function(a, b){ return b.count - a.count || a.value.localeCompare(b.value); })
          .slice(0, limit);
        entries.forEach(function(entry){
          const chip = document.createElement('span');
          chip.className = 'filter-insight-chip';
          chip.textContent = label + ': ' + entry.value + ' ' + entry.count;
          filterInsights.appendChild(chip);
        });
      }

      function renderFilterInsights(visibleCards, hasAnyFilter){
        if (!filterInsights) return;
        filterInsights.textContent = '';
        filterInsights.hidden = visibleCards.length === 0 || !hasAnyFilter;
        if (visibleCards.length === 0 || !hasAnyFilter) return;
        const label = document.createElement('span');
        label.className = 'filter-insights-label';
        label.textContent = 'Current results';
        filterInsights.appendChild(label);
        const severityCounts = {};
        const topicCounts = {};
        const vendorCounts = {};
        const handoffCounts = {};
        visibleCards.forEach(function(record){
          incrementCount(severityCounts, record.severity);
          collectListCounts(topicCounts, record.tagsList);
          collectListCounts(vendorCounts, record.vendorsList);
          collectListCounts(handoffCounts, record.handoffList);
        });
        appendInsightGroup('Severity', severityCounts, 3);
        appendInsightGroup('Topic', topicCounts, 3);
        appendInsightGroup('Vendor', vendorCounts, 3);
        appendInsightGroup('Handoff', handoffCounts, 2);
      }

      function getEmptyFilteredMessage(src, hasComposedFilters){
        const sourceLabel = src ? getControlLabel(sourceFilter) : '';
        return sourceLabel && hasComposedFilters ? 'No ' + sourceLabel + ' articles match the current filters.' : 'No articles match the current filters.';
      }

      function renderEmptyFilteredState(visible, src, hasComposedFilters){
        if (!emptyFilteredState) return;
        emptyFilteredState.hidden = visible !== 0;
        if (visible !== 0) return;
        const messageTarget = emptyFilteredMessage || emptyFilteredState;
        messageTarget.textContent = getEmptyFilteredMessage(src, hasComposedFilters);
      }

      function getFilterStatusText(visible, total, actionLabel, emptyFilteredStatusText){
        const totalArticleLabel = total === 1 ? 'article' : 'articles';
        const resultText = emptyFilteredStatusText ? emptyFilteredStatusText + ' Showing ' + visible + ' of ' + total + ' ' + totalArticleLabel + '.' : 'Showing ' + visible + ' of ' + total + ' ' + totalArticleLabel + '.';
        return actionLabel ? actionLabel + ' ' + resultText : resultText;
      }

      function focusFilterRecoveryTarget(){
        if (search && typeof search.focus === 'function') search.focus();
      }

      function focusActiveFilterRecoveryTarget(preferredIndex){
        const remainingClearButtons = activeFilters ? Array.from(activeFilters.querySelectorAll('.active-filter-clear')) : [];
        const nextClearButton = remainingClearButtons[Math.min(preferredIndex, remainingClearButtons.length - 1)];
        if (nextClearButton && typeof nextClearButton.focus === 'function') {
          nextClearButton.focus();
          return;
        }
        focusFilterRecoveryTarget();
      }

      function focusSourceShortcutRecoveryTarget(source){
        const targetButton = sourceCoverageButtons.find(function(entry){
          return entry.source === source;
        });
        if (targetButton && typeof targetButton.el.focus === 'function') {
          targetButton.el.focus();
          return;
        }
        focusFilterRecoveryTarget();
      }

      function updateOperatorLanes(visibleCards){
        operatorLanes.forEach(function(lane){
          const cue = lane.cue;
          let matchCount = 0;
          let firstMatch = null;
          for (let idx = 0; idx < visibleCards.length; idx += 1) {
            const record = visibleCards[idx];
            if (record.handoffCues.has(cue)) {
              if (!firstMatch) firstMatch = record;
              matchCount += 1;
            }
          }
          const itemLabel = matchCount === 1 ? 'item' : 'items';
          const hasLatestLink = Boolean(firstMatch && firstMatch.hasTitleLink);
          if (lane.countTarget) {
            const strongCount = document.createElement('strong');
            strongCount.textContent = matchCount;
            lane.countTarget.textContent = '';
            lane.countTarget.appendChild(strongCount);
            lane.countTarget.appendChild(document.createTextNode(' ' + itemLabel));
          }
          if (lane.linkTarget) {
            lane.linkTarget.hidden = !hasLatestLink;
            lane.linkTarget.textContent = hasLatestLink ? firstMatch.titleLinkText : '';
            if (hasLatestLink) {
              lane.linkTarget.setAttribute('href', firstMatch.titleLinkHref);
            } else {
              lane.linkTarget.removeAttribute('href');
            }
          }
          const handoff = firstMatch ? firstMatch.handoffsByCue.get(cue) : null;
          if (lane.destinationTarget) {
            if (handoff) {
              lane.destinationTarget.setAttribute('href', handoff.href);
              if (lane.destinationLabel) lane.destinationLabel.textContent = '· ' + handoff.destinationLabel;
            } else {
              lane.destinationTarget.removeAttribute('href');
              if (lane.destinationLabel) lane.destinationLabel.textContent = '';
            }
          }
          if (lane.emptyTarget) lane.emptyTarget.hidden = hasLatestLink;
        });
      }

      const freshHours = 6;

      function updateCadenceHealth(){
        if (!cadenceStatus || !cadenceLabel || !digestUpdatedTime) return;
        const updatedAt = Date.parse(digestUpdatedTime.getAttribute('datetime') || '');
        const cadenceHours = Number(cadenceStatus.getAttribute('${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceHoursAttribute}'));
        if (!Number.isFinite(updatedAt) || !Number.isFinite(cadenceHours) || cadenceHours <= 0) return;
        const cadenceDeadlineMs = cadenceHours * 60 * 60 * 1000;
        const isOverdue = Date.now() - updatedAt > cadenceDeadlineMs;
        cadenceStatus.setAttribute('${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceStateAttribute}', isOverdue ? '${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceOverdueState}' : '${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceCurrentState}');
        cadenceLabel.textContent = isOverdue ? '${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceOverdueText}' : '${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceText}';
      }

      function getAgeState(publishedAt){
        const publishedTime = new Date(publishedAt).getTime();
        if (!Number.isFinite(publishedTime) || publishedTime === ${import_article_facets.INVALID_FEED_DATE_FALLBACK_TIME}) {
          return { label: 'Undated', detail: 'date unavailable' };
        }
        const ageMs = Math.max(0, ${retained ? new Date(generatedAt).getTime() : "Date.now()"} - publishedTime);
        const ageMinutes = Math.floor(ageMs / (60 * 1000));
        const ageHours = Math.floor(ageMs / (60 * 60 * 1000));
        const ageDays = Math.floor(ageMs / (24 * 60 * 60 * 1000));
        const detail = ageHours < 1 ? ageMinutes + 'm old' : ageHours < 24 ? ageHours + 'h old' : ageDays + 'd old';
        const label = ageHours < freshHours ? 'Fresh' : ageDays < 4 ? 'Recent' : 'Older';
        return { label, detail };
      }

      function updateFreshness(){
        cards.forEach(function(record){
          const age = getAgeState(record.publishedAt);
          record.ageBucket = age.label;
          record.el.setAttribute('data-age-bucket', age.label);
          if (record.ageLabelTarget) record.ageLabelTarget.textContent = age.label;
          if (record.ageDetailTarget) record.ageDetailTarget.textContent = age.detail;
        });
      }

      function update(statusActionLabel){
        const term = (search && search.value || '').toLowerCase().trim();
        const src = sourceFilter && sourceFilter.value || '';
        const severity = severityFilter && severityFilter.value || '';
        const tag = tagFilter && tagFilter.value || '';
        const vendor = vendorFilter && vendorFilter.value || '';
        const age = ageFilter && ageFilter.value || '';
        const handoff = handoffFilter && handoffFilter.value || '';
        let visible = 0;
        const visibleCards = [];
        cards.forEach(function(record){
          const matchesText = !term || (record.titleLower.includes(term) || record.summaryLower.includes(term));
          const matchesSource = !src || record.source === src;
          const matchesSeverity = !severity || record.severity === severity;
          const matchesTag = !tag || record.tags.has(tag);
          const matchesVendor = !vendor || record.vendors.has(vendor);
          const matchesAge = !age || record.ageBucket === age;
          const matchesHandoff = !handoff || record.handoffCues.has(handoff);
          const show = matchesText && matchesSource && matchesSeverity && matchesTag && matchesVendor && matchesAge && matchesHandoff;
          record.el.style.display = show ? '' : 'none';
          if (show) {
            visible++;
            visibleCards.push(record);
          }
        });
        const total = ${totalItems};
        const srcCount = ${sourceCount};
        const articleLabel = visible === 1 ? 'article' : 'articles';
        const hasComposedFilters = Boolean(term || severity || tag || vendor || age || handoff);
        const hasAdvancedFilters = Boolean(severity || tag || vendor || age || handoff);
        const hasAnyFilter = Boolean(term || src || hasAdvancedFilters);
        const safeStatusActionLabel = typeof statusActionLabel === 'string' ? statusActionLabel : '';
        const emptyFilteredStatusText = visible === 0 ? getEmptyFilteredMessage(src, hasComposedFilters) : '';
        if (stats) {
          stats.hidden = !hasAnyFilter;
          stats.textContent = 'Showing ' + visible + ' of ' + total + ' articles from ' + srcCount + ' sources';
        }
        if (advancedFilters && hasAdvancedFilters) advancedFilters.open = true;
        if (filterStatusAnnouncement) filterStatusAnnouncement.textContent = getFilterStatusText(visible, total, safeStatusActionLabel, emptyFilteredStatusText);
        renderEmptyFilteredState(visible, src, hasComposedFilters);
        sourceCoverageButtons.forEach(function(entry){
          entry.el.setAttribute('aria-pressed', entry.source === src ? 'true' : 'false');
        });
        if (sourceFilterStatus) {
          const countLabel = hasComposedFilters ? (articleLabel === 'article' ? 'filtered article' : 'filtered articles') : articleLabel;
          sourceFilterStatus.textContent = (src ? '${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.statusTextPrefix}' + getControlLabel(sourceFilter) : '${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.statusAllSourcesText}') + ' (' + visible + ' ' + countLabel + ')';
        }
        renderActiveFilters();
        renderFilterInsights(visibleCards, hasAnyFilter);
        updateOperatorLanes(visibleCards);
        syncQueryState();
      }
      if (search) search.addEventListener('input', debounce(update, 120));
      [sourceFilter, severityFilter, tagFilter, vendorFilter, ageFilter, handoffFilter].forEach(function(filter){
        if (filter) filter.addEventListener('change', update);
      });
      sourceCoverageButtons.forEach(function(entry){
        entry.el.addEventListener('click', function(){
          if (!sourceFilter) return;
          const source = entry.source;
          const nextSource = sourceFilter.value === source ? '' : source;
          sourceFilter.value = nextSource;
          const sourceFilterAction = nextSource ? 'Source filter: ' + getControlLabel(sourceFilter) + '.' : 'Source filter cleared.';
          update(sourceFilterAction);
          focusSourceShortcutRecoveryTarget(source);
        });
      });
      function clearFilters(options){
        Object.keys(filterControls).forEach(function(key){
          const control = filterControls[key];
          if (control) control.value = '';
        });
        const shouldFocusRecoveryTarget = options && options.focusRecoveryTarget;
        update('Filters reset.');
        if (shouldFocusRecoveryTarget) focusFilterRecoveryTarget();
      }
      if (activeFilters) activeFilters.addEventListener('click', function(event){
        const target = event.target;
        if (!target || !target.matches || !target.matches('.active-filter-clear')) return;
        const key = target.getAttribute('data-filter-key');
        const clearButtonsBefore = activeFilters ? Array.from(activeFilters.querySelectorAll('.active-filter-clear')) : [];
        const clearedIndex = clearButtonsBefore.indexOf(target);
        const hasRemainingActiveFilters = clearButtonsBefore.length > 1;
        const clearedLabel = filterLabels[key] || 'Selected';
        const clearedValue = filterControls[key] ? getControlLabel(filterControls[key]) : '';
        const clearedStatus = clearedValue ? 'Cleared ' + clearedLabel + ': ' + clearedValue + ' filter.' : 'Cleared ' + clearedLabel + ' filter.';
        if (filterControls[key]) filterControls[key].value = '';
        update(clearedStatus);
        hasRemainingActiveFilters ? focusActiveFilterRecoveryTarget(clearedIndex) : focusFilterRecoveryTarget();
      });
      if (resetFilters) resetFilters.addEventListener('click', function(){ clearFilters({ focusRecoveryTarget: true }); });
      if (emptyResetFilters) emptyResetFilters.addEventListener('click', function(){ clearFilters({ focusRecoveryTarget: true }); });

      window.addEventListener('pageshow', function(){ applyQueryState(); update(); });
      window.addEventListener('popstate', function(){ applyQueryState(); update(); });
      applyQueryState();
      updateCadenceHealth();
      updateFreshness();
      update();
      window.setInterval(function(){
        updateCadenceHealth();
        updateFreshness();
        if (ageFilter && ageFilter.value) update();
      }, 60 * 1000);

      function debounce(fn, wait){ let t; return function(){ clearTimeout(t); t=setTimeout(fn, wait); } }
    })();
  </script>`;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  renderReaderScript,
  renderThemeScript
});
