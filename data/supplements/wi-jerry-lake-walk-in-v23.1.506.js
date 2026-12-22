(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  const id = 'wi-taylor-jerry-lake-northeast-walk-in';
  if (!wi || wi.some(row => row.id === id)) return;
  const itinerary = 'https://www.iceagetrail.org/wp-content/uploads/ICEA_Itinerary_NW-AvidHiker-3Day_v5.pdf#page=2';
  const atlas = 'https://www.iceagetrail.org/wp-content/uploads/Atlas-2023-Chequamegon-National-Forest-Segments.pdf#page=2';
  const segment = 'https://www.iceagetrail.org/get-involved/volunteer/chapters/high-point/trail-segments/';
  wi.push({
    id, name: 'Jerry Lake Northeast Shore Walk-In Campsite', county: 'Taylor', stateCode: 'WI', stateName: 'Wisconsin',
    owner: 'U.S. Forest Service — Chequamegon-Nicolet National Forest', ownerLevel: 'Federal',
    lat: 45.2251, lng: -90.5888, layer: 'boat-backpack', categoryLabel: 'Boat / Backpack',
    markerType: 'system', subtype: 'designated primitive hike-in camping',
    legalityStatus: 'Designated Ice Age Trail campsite', exactCampsiteLocation: false, nonRoutingReference: true,
    description: 'First-come primitive campsite near the northeast end of Jerry Lake. The Ice Age Trail Alliance lists a pit toilet and a steel fire grate.',
    access: 'Hike in along the Jerry Lake Segment. The atlas shows a separate access spur and parking area to the south. Follow the trail and posted signs, not turn-by-turn driving directions to this marker.',
    userFacingCaution: 'Approximate trailside reference, not an exact tent pad or parking spot. No drive-in camping. Bring drinking water and check current conditions before setting out.',
    locationPrecision: 'Approximate shoreline-area reference from Ice Age Trail Atlas Map 22f.',
    website: segment, sourceUrl: itinerary, officialMapUrl: atlas, coordinateSourceUrl: atlas,
    sources: [itinerary, atlas, segment], lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.506'
  });
})();
