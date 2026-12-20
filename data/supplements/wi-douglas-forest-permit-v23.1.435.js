(function () {
  'use strict';
  const row = window.CAMPING_STATE_DATA?.WI?.find(item => item.id === 'wi-douglas-county-forest-special-camping-area-v23113');
  if (!row) return;
  const rules = 'https://douglascountywi.gov/235/Special-Camping-Permit';
  const application = 'https://douglascountywi.gov/DocumentCenter/View/14431';
  Object.assign(row, {
    exactCampsiteLocation: false,
    nonRoutingReference: true,
    sourceName: 'Douglas County Forestry special camping permit and application terms',
    sourceUrl: rules,
    officialRulesUrl: rules,
    website: rules,
    sources: [rules, application],
    cost: '$25 per shelter for each five-day term.',
    costDisplay: '$25 per shelter per five-day term. Up to three shelters and ten people per shelter.',
    stayLimit: 'Up to six five-day terms (30 days total) per calendar year, subject to approval and permit conditions.',
    permitRequired: 'Yes. Specify exact location, dates and each camping shelter on the county permit application.',
    access: 'Camp only at the location approved on your permit. Confirm a lawful public approach and current gates or closures before traveling.',
    userFacingCaution: 'Area guide only, not a driving destination. Permit camping excludes boat landings, parks, developed recreation areas, active forestry operations, recreation trails and forest roads.',
    lastChecked: '2026-12-20',
    dataCorrectionVersion: 'v23.1.435'
  });
})();
