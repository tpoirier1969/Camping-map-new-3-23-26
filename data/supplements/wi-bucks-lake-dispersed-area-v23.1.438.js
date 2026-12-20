(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  if (!wi || wi.some(item => item.id === 'wi-rusk-bucks-lake-trailhead-dispersed')) return;
  const permit = 'https://parks.ruskcounty.org/parks/permits/general/dispersed_camping_permit/';
  const operator = 'https://parks.ruskcounty.org/parks/camping/perch_lake_campground/';
  const accessMap = 'https://ruskcounty.org/vertical/sites/%7B0E3C6206-148D-4975-AF41-4ECFC3FF0AF0%7D/uploads/County_Forest_Off_Road_Use_MAP_11_2_2026.pdf';
  const local = 'https://ruskcountywi.com/recreation/atving/';
  wi.push({
    id: 'wi-rusk-bucks-lake-trailhead-dispersed',
    name: 'Bucks Lake Trailhead Dispersed Camping Area',
    lat: 45.57637, lng: -91.45783,
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Rusk', nearestTown: 'Weyerhaeuser',
    layer: 'boondocking', categoryLabel: 'Boondocking / Dispersed',
    subtype: 'vehicle-accessible county forest dispersed camping with permit',
    owner: 'Rusk County Forestry and Parks', ownerLevel: 'County', markerType: 'system',
    legalityStatus: 'Verified Legal', exactCampsiteLocation: false, nonRoutingReference: true,
    description: 'Rusk County confirms dispersed camping along the Bucks Lake Trailhead parking area. This is an off-grid option separate from the developed Perch Lake Campground and the countywide forest guide.',
    access: 'Look for the signed trailhead off North Bucks Lake Road near the dam on Hemlock Creek. Access area from County Highway F north of Weyerhaeuser. Follow current road signs, seasonal restrictions and any directions on your permit. The marker orients you to the lake road, not a campsite or an exact parking entrance.',
    permitRequired: 'Rusk County Forest dispersed camping permit.',
    cost: '$25 per permit', costDisplay: '$25 county permit',
    stayLimit: 'Permit expires 14 days after purchase.',
    userFacingCaution: 'No individual pads, parking location, rig limits, amenities or year-round approach verified. Do not block the trailhead or continue onto restricted trails or the dike.',
    sourceName: 'Rusk County Parks, georeferenced County Forest access map and Rusk County visitor information',
    website: permit, sourceUrl: operator, officialRulesUrl: permit, coordinateSourceUrl: accessMap,
    locationPrecision: 'Approximate lake-road reference west of Bucks Lake, measured on the county georeferenced map; not a navigation destination.',
    sources: [operator, permit, accessMap, local],
    lastChecked: '2026-12-20', verificationStatus: 'verified-legal-approximate-area',
    dataCorrectionVersion: 'v23.1.438'
  });
})();
