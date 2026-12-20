(function () {
  'use strict';
  const site = window.CAMPING_STATE_DATA?.WI?.find(row => row.id === 'wi-cnf-fr2140-hidden-lakes-dispersed-v23110');
  if (!site) return;
  const officialMap = 'https://www.fs.usda.gov/sites/nfs/files/r09/chequamegon-nicolet/publication/Hidden%20Lakes%20Trail.pdf';
  const mvum = 'https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1/22539127';
  const stay = 'https://thedyrt.com/camping/wisconsin/fr-2140';
  Object.assign(site, {
    county: 'Forest',
    nearestRoadOrAccess: 'East Butternut Road (FR 2140), near Hidden Lakes Trail',
    exactCampsiteLocation: false,
    nonRoutingReference: true,
    siteGeometryType: 'Non-routing camping area reference',
    description: 'Primitive camping area near East Butternut Road and Hidden Lakes Trail. The Forest Service trail map marks dispersed campsites along this stretch, and a camper reports an overnight stay with trail access. No direct lake access was reported from camp.',
    access: 'The Forest Service motor-vehicle map lists the adjacent segment of East Butternut Road as open year-round to highway-legal vehicles. Check current closures, snow and posted signs. The exact pull-in and room to turn a trailer were not verified.',
    userFacingCaution: 'Area reference only. Use a signed or established campsite; this point is not verified parking, a campsite pad, or a water access.',
    sourceName: 'Forest Service Hidden Lakes Trail map and Motor Vehicle Use Map; firsthand overnight report',
    sourceUrl: officialMap,
    officialMapUrl: officialMap,
    officialMvumUrl: mvum,
    coordinateSourceUrl: stay,
    sources: [officialMap, mvum, stay],
    locationPrecision: 'Community area reference corroborated by the district map; not an exact pad or verified driving destination.',
    reviewSummary: 'Forest County and federal land checked against Census and Wisconsin DNR mapped boundaries. The district’s campsite symbols support the area but not separate exact pads or access drives.',
    lastChecked: '2026-12-20',
    verificationStatus: 'verified-official-area-community-stay-legal-road-segment',
    dataCorrectionVersion: 'v23.1.426'
  });
})();
