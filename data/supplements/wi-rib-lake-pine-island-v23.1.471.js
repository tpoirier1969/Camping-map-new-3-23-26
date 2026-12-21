(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  const id = 'wi-taylor-rib-lake-pine-island-boat-camping';
  if (!wi || wi.some(site => site.id === id)) return;
  const village = 'https://www.riblakewisconsin.com/camping';
  const lake = 'https://apps.dnr.wi.gov/lakes/lakepages/LakeDetail.aspx?wbic=1469100';
  const facts = 'https://apps.dnr.wi.gov/lakes/lakepages/LakeDetail.aspx?page=facts&wbic=1469100';
  const trail = 'https://www.iceagetrail.org/wp-content/uploads/RibLake_Itinerary_withMaps.pdf#page=2';
  wi.push({
    id, name: 'Pine Island Boat-in Camping (Rib Lake)', stateCode: 'WI', stateName: 'Wisconsin',
    county: 'Taylor', nearestTown: 'Rib Lake', lat: 45.3144566, lng: -90.1979084,
    layer: 'boat-backpack', categoryLabel: 'Boat / Backpack', siteForm: 'campground',
    owner: 'Village of Rib Lake', ownerLevel: 'Municipal', markerType: 'area-rule-record',
    subtype: 'free boat-in primitive tent sites', legalityStatus: 'Verified Legal',
    nonRoutingReference: true, exactCampsiteLocation: false,
    description: 'Three free primitive tent sites on Pine Island near the southeast corner of Rib Lake. First come, first served; no reservations.',
    access: 'Reach the island by boat, canoe or kayak. Use the DNR lake page to locate a public launch; do not route to this marker. This is separate from the drive-in Lakeview Park campground.',
    amenities: 'Fire rings, a roofed shelter and cooking grill. Bring drinking water and pack out everything.',
    cost: 'Free', costDisplay: 'Free; first come, first served.', season: 'Mid-April to mid-October, per the village.',
    userFacingCaution: 'Marker represents Rib Lake, not the island landing or a tent pad. No drive-in access.',
    sourceUrl: village, website: village, officialRulesUrl: village, officialMapUrl: lake,
    coordinateSourceUrl: facts, locationPrecision: 'Wisconsin DNR lake reference; not a campsite.',
    sources: [village, lake, facts, trail], lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.471'
  });
})();
