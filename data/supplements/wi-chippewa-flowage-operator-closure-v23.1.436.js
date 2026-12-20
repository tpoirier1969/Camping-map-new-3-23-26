(function () {
  'use strict';
  const row = window.CAMPING_STATE_DATA?.WI?.find(item => item.id === 'wi-chippewa-flowage-dnr-island-campsites');
  if (!row) return;
  const dnr = 'https://dnr.wisconsin.gov/topic/lands/chippewaflowage/recreation/camping';
  Object.assign(row, {
    layer: 'boat-backpack',
    exactCampsiteLocation: false,
    nonRoutingReference: true,
    officialRulesUrl: dnr,
    sources: [dnr],
    description: 'Eleven paid, designated Wisconsin DNR island campsites, accessible only by water. DNR reservations are required May 1 through November 30. This guide is for state sites only.',
    access: 'Use the campsite and landing map on the DNR page. County Highway CC South Boat Landing is the DNR-recommended launch for overnight parking, water and trash service. Do not use this representative flowage marker as a destination.',
    stayLimit: 'Maximum 10 days under the DNR island campsite rules.',
    userFacingCaution: 'The separately managed Lac Courte Oreilles tribal island campsites are closed to the public for the 2027 season. The closure does not apply to tribal members or the 11 DNR sites. Do not assume a 2028 reopening.',
    lastChecked: '2026-12-20',
    dataCorrectionVersion: 'v23.1.436'
  });
})();
