(function () {
  'use strict';
  const rows = window.CAMPING_STATE_DATA?.WI;
  if (!rows) return;
  const rules = 'https://dnr.wisconsin.gov/topic/StateForests/govknowles/recreation/camping';
  const hiking = 'https://dnr.wisconsin.gov/topic/StateForests/govknowles/recreation/hiking';
  const north = 'https://dnr.wisconsin.gov/sites/default/files/topic/StateForests/GovKnowles_CedarTrailClosure060518.pdf';
  const position = 'https://www.openstreetmap.org/way/1413599216';
  const land = 'https://dnrmaps.wi.gov/arcgis/rest/services/ER_Biotics/ER_Biotics_WGS84_Managed_Lands/MapServer/3/6696';
  const guide = {
    id: 'wi-governor-knowles-state-forest-backpack-guide',
    name: 'Governor Knowles State Forest Backpack Camping (Area Guide)',
    lat: 45.86675, lng: -92.72688,
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Burnett', nearestTown: 'Grantsburg',
    owner: 'Wisconsin DNR', ownerLevel: 'State',
    layer: 'boat-backpack', layerLabel: 'Boat / Backpack', categoryLabel: 'Boat / Backpack',
    subtype: 'designated primitive hike-in campsites', markerType: 'system',
    siteGeometryType: 'Non-routing camping area reference', nonRoutingReference: true, exactCampsiteLocation: false,
    description: 'Wisconsin DNR lists nine designated primitive hike-in campsites in the state forest. This guide is shown near the mapped Brandt Pines Backpack Campsite; this point does not represent all nine sites or the nearby National Park Service camps.',
    access: 'Use the DNR hiking maps to find the signed trailhead for the site on your permit. The DNR lists Brandt Pines Trail System on Gile Road. Check trail conditions and any detours before hiking; no vehicle access to the campsite is implied.',
    costDisplay: 'Free special camp registration permit. Reservations required; DNR asks campers to email the forest office at least seven days before their stay.',
    knownRestrictions: 'Designated sites only, carry in and carry out. No general permission to camp in the surrounding state forest or natural area.',
    userFacingCaution: 'Hike-in area guide only, not driving directions or a parking location.',
    website: rules, sourceUrl: rules, officialRulesUrl: rules, officialMapUrl: hiking, coordinateSourceUrl: position,
    sources: [rules, hiking, north, position, land],
    sourceName: 'Wisconsin DNR camping and hiking pages, official north trail map and managed-lands GIS; OpenStreetMap area reference',
    locationPrecision: 'Rounded reference near a named north-trail campsite shown by DNR and mapped by OpenStreetMap. Not a pad, trailhead, or driving entrance.',
    lastChecked: '2026-12-20', dataCorrectionVersion: 'v23.1.428'
  };
  if (!rows.some(row => row.id === guide.id || row.name === guide.name)) rows.push(guide);
})();
