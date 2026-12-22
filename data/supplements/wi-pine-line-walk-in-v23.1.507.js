(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  const id = 'wi-taylor-pine-line-segment-walk-in';
  if (!wi || wi.some(row => row.id === id)) return;
  const atlas = 'https://www.iceagetrail.org/wp-content/uploads/Atlas-2023-Chequamegon-National-Forest-Segments.pdf#page=4';
  const tour = 'https://storymaps.arcgis.com/stories/722d9a6b22e04f838a5336a434a96c9d';
  const chapter = 'https://www.iceagetrail.org/get-involved/volunteer/chapters/high-point/trail-segments/';
  const alerts = 'https://www.iceagetrail.org/Trail-Alerts';
  const seasonal = 'https://services.arcgis.com/EeCmkqXss9GYEKIZ/arcgis/rest/services/IAT_Gun_Deer_Season_Closures/FeatureServer/0/26';
  wi.push({
    id, name: 'Pine Line Segment Walk-In Campsite', county: 'Taylor', stateCode: 'WI', stateName: 'Wisconsin',
    owner: 'Ice Age Trail Alliance', nearestTown: 'Westboro / Chelsea',
    lat: 45.311, lng: -90.295, layer: 'boat-backpack', categoryLabel: 'Boat / Backpack',
    markerType: 'system', subtype: 'designated primitive hike-in camping',
    legalityStatus: 'Designated Ice Age Trail campsite', exactCampsiteLocation: false, nonRoutingReference: true,
    description: 'Primitive walk-in campsite in the woods west of Highway 13, on the Pine Line segment of the Ice Age Trail. Separate from Chelsea Lake County Campground and not a campsite on the Pine Line rail trail.',
    access: 'Use the signed Ice Age Trail footpath between Highway 13 and the Fisher Creek Road/Fawn Avenue end. Use an authorized trail parking area; the marker is not a driveway, parking location or exact tent pad.',
    season: 'The Alliance lists the Pine Line segment as closed during gun-deer season. Check current trail alerts and posted dates.',
    userFacingCaution: 'Walk-in only. Stay on the marked trail across private property. Bring water and check current trail alerts before heading out.',
    locationPrecision: 'Approximate trail-area reference from Atlas Map 24f and Alliance Pine Line trail geometry.',
    website: chapter, sourceUrl: tour, officialMapUrl: atlas, coordinateSourceUrl: atlas, currentConditionsUrl: alerts,
    sources: [tour, atlas, chapter, alerts, seasonal], lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.507'
  });
})();
