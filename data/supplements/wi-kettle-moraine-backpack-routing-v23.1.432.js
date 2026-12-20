(function () {
  'use strict';
  const rows = window.CAMPING_STATE_DATA?.WI;
  if (!rows) return;
  const units = {
    'wi-kmn-backpack-shelters': {
      officialMapUrl: 'https://dnr.wisconsin.gov/topic/parks/kmn/maps',
      locationPrecision: 'Representative forest-area marker near Greenbush, not an individual shelter or a recommended trailhead.'
    },
    'wi-kms-southern-backpack-shelters': {
      officialMapUrl: 'https://dnr.wisconsin.gov/topic/parks/kms/maps',
      locationPrecision: 'Representative forest-area marker near Ottawa Lake, not an individual shelter or a recommended trailhead.'
    }
  };
  for (const row of rows) {
    if (!Object.hasOwn(units, row.id)) continue;
    Object.assign(row, units[row.id], {
      exactCampsiteLocation: false,
      nonRoutingReference: true,
      siteGeometryType: 'Non-routing backpack shelter group reference',
      userFacingCaution: 'Choose your reserved shelter and use the linked DNR trail map to select the right trailhead. This marker is not a parking or driving destination.',
      lastChecked: '2026-12-20',
      dataCorrectionVersion: 'v23.1.432'
    });
  }
})();
