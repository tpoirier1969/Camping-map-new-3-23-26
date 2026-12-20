(function () {
  'use strict';
  const rows = window.CAMPING_STATE_DATA?.WI || [];
  const florence = rows.find(row => row.id === 'wi-florence-county-forest-dispersed-area-v23113');
  const oconto = rows.find(row => row.id === 'wi-oconto-county-forest-permit-area-v23113');
  const florenceRules = 'https://www.florencecountywi.com/departments/forestry-and-parks/general-information/frequently-asked-questions-and-samples/';
  const ocontoRules = 'https://www.ocontocountywi.gov/289/Camping';
  const permits = 'https://parks.ocontocountywi.gov/parks/passes_and_permits/camping/purchase/';
  if (florence) Object.assign(florence, {
    nonRoutingReference: true,
    sourceName: 'Florence County Forestry and Parks camping rules',
    sourceUrl: florenceRules,
    officialRulesUrl: florenceRules,
    sources: [florenceRules, florence.officialRulesUrl],
    lastChecked: '2026-12-20',
    dataCorrectionVersion: 'v23.1.434'
  });
  if (oconto) Object.assign(oconto, {
    nonRoutingReference: true,
    sourceName: 'Oconto County camping rules and Forest permit portal',
    sourceUrl: ocontoRules,
    officialRulesUrl: ocontoRules,
    sources: [ocontoRules, permits],
    lastChecked: '2026-12-20',
    dataCorrectionVersion: 'v23.1.434'
  });
})();
