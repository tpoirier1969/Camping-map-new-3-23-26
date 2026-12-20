(function () {
  'use strict';
  const rows = window.CAMPING_STATE_DATA?.WI;
  if (!rows) return;
  const rules = 'https://dnr.wisconsin.gov/topic/parks/pikelake/recreation/camping';
  const guide = 'https://www.iceagetrail.org/wp-content/uploads/Pike-Lake.pdf';
  const trailMap = 'https://friendsofpikelake.org/wp-content/uploads/2024/03/KMSF-Pike-Lake_Trail-Map.pdf';
  const sites = [13195744861, 13195744862, 13195744863].map(id => 'https://www.openstreetmap.org/node/' + id);
  const row = {
    id: 'wi-pike-lake-unit-backpack-campsites',
    name: 'Pike Lake Unit Backpack Campsites (Area Guide)',
    lat: 43.32066, lng: -88.30480,
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Washington', nearestTown: 'Hartford',
    owner: 'Wisconsin DNR', ownerLevel: 'State',
    layer: 'boat-backpack', layerLabel: 'Boat / Backpack', categoryLabel: 'Boat / Backpack',
    subtype: 'three designated reservable hike-in sites', markerType: 'system',
    siteGeometryType: 'Non-routing campsite group vicinity', nonRoutingReference: true, exactCampsiteLocation: false,
    description: 'Three designated year-round backpack campsites on the Ice Age Trail in the Pike Lake Unit of Kettle Moraine State Forest. Separate from the seasonal Sunrise family campground.',
    access: 'Walk in on the Ice Age Trail. The trail guide shows the sites beyond the Black Forest Nature Trail parking area on the way toward County Highway CC. Use the park map and your reservation for the correct route.',
    costDisplay: 'Paid camping. Reserve through the Wisconsin State Park System and check current rates and vehicle admission.',
    userFacingCaution: 'Hike-in area guide only. Marker is not a parking area, vehicle approach or individual campsite.',
    website: rules, sourceUrl: rules, officialRulesUrl: rules, officialMapUrl: trailMap, coordinateSourceUrl: sites[1],
    sourceName: 'Wisconsin DNR camping pages, Ice Age Trail Alliance guide and park trail map, OpenStreetMap site group',
    sources: [rules, guide, trailMap, ...sites],
    locationPrecision: 'Rounded center of the three mapped backpack sites, verified against the trail guide. Not an individual campsite coordinate.',
    verificationStatus: 'verified-dnr-designated-backpack-group-nonrouting',
    legalityStatus: 'Verified Legal',
    lastChecked: '2026-12-20', dataCorrectionVersion: 'v23.1.431'
  };
  if (!rows.some(item => item.id === row.id || item.name === row.name)) rows.push(row);
})();
