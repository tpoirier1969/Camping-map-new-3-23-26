(function () {
  'use strict';
  const row = window.CAMPING_STATE_DATA?.WI?.find(x => x.id === 'wi-cnf-burnt-bridge-dispersed-v23111');
  if (!row) return;
  const map = 'https://www.fs.usda.gov/media/242814#page=1';
  const mvum = 'https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1';
  const roads = 'https://www.fs.usda.gov/r09/chequamegon-nicolet/maps-guides/motor-vehicle-use-maps';
  const reports = 'https://thedyrt.com/camping/wisconsin/burnt-bridge';
  const paddle = 'https://wisconsintrailguide.com/paddle/pdf/guide-peshtigo2.pdf#page=2';
  Object.assign(row, {
    exactCampsiteLocation: false, nonRoutingReference: true,
    nearestRoadOrAccess: 'Burnt Bridge / Michigan Creek Road, Peshtigo River',
    description: 'Two established primitive riverside sites are reported around Burnt Bridge on the Peshtigo River. The launch and turnarounds are separate from the campsites.',
    access: 'Use the Forest Service Peshtigo area map to find the signed Burnt Bridge crossing, on the approach labeled FR 2134. The motor vehicle dataset marks nearby FR 2000 as a very short native-surface segment open to passenger vehicles year-round; this does not establish that the full approach or final campsite spurs are open or plowed.',
    userFacingCaution: 'Approximate camping area; no directions to a tent pad. Two visitor reports confirm the campsite area, but rig length, trailer turnaround at the campsites, road condition and winter access are not verified. Do not camp on the bridge approach, launch or parking turnaround.',
    coordinateSourceUrl: reports, officialMapUrl: map, officialMvumUrl: mvum,
    sourceName: 'Forest Service Peshtigo area map and motor vehicle dataset; two visit reports and river access guide',
    sourceUrl: map, sources: [...new Set([...(row.sources || []), map, mvum, roads, reports, paddle])],
    lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.462'
  });
})();
