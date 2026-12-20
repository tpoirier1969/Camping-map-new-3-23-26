(function () {
  'use strict';
  const row = window.CAMPING_STATE_DATA?.WI?.find(item => item.id === 'wi-marinette-county-forest-camping-area-v23113');
  if (!row) return;
  const rules = 'https://www.marinettecountywi.gov/departments/forestry-br/general-information/county-forest-camping-permit-2500/';
  const map = 'https://www.marinettecountywi.gov/departments/forestry-br/general-information/maps-24ae890f9199/';
  const permit = row.officialRulesUrl;
  Object.assign(row, {
    nonRoutingReference: true,
    officialMapUrl: map,
    officialRulesUrl: rules,
    website: rules,
    sourceName: 'Marinette County Forestry permit rules and county forest maps',
    sourceUrl: rules,
    sources: [rules, permit, map],
    costDisplay: '$25 per camping unit for up to 14 consecutive days. New permit required for another 14-day period.',
    access: 'Use the county forest maps to confirm land ownership and check public road access, gates and closures. Use only a natural opening; do not clear vegetation. The permit covers county forest land, not county park or equestrian campgrounds.',
    userFacingCaution: 'Area guide only, not a driving destination. Timber-sale areas and the quarter-mile buffer around their boundaries are closed to camping. Verify current postings and fire restrictions before staying.',
    lastChecked: '2026-12-20',
    dataCorrectionVersion: 'v23.1.433'
  });
})();
