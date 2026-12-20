(function () {
  'use strict';
  const rows = window.CAMPING_STATE_DATA?.WI;
  if (!rows) return;
  const rules = 'https://dnr.wisconsin.gov/topic/parks/laphampeak/recreation/camping';
  const guide = 'https://www.iceagetrail.org/wp-content/uploads/Lapham-Peak-and-Delafield-Segment-2020-2022.pdf';
  const trailMap = 'https://laphampeakfriends.org/wp-content/uploads/2023/04/KMSF-Lapham-Peak_Map.pdf';
  const location = 'https://www.openstreetmap.org/way/1182306152';
  const row = {
    id: 'wi-lapham-peak-backpack-campsite',
    name: 'Lapham Peak Backpack Campsite',
    lat: 43.03469, lng: -88.39729,
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Waukesha', nearestTown: 'Delafield',
    owner: 'Wisconsin DNR', ownerLevel: 'State',
    layer: 'boat-backpack', layerLabel: 'Boat / Backpack', categoryLabel: 'Boat / Backpack',
    subtype: 'reservable primitive hike-in campsite', markerType: 'system',
    siteGeometryType: 'Non-routing campsite vicinity', nonRoutingReference: true, exactCampsiteLocation: false,
    description: 'One reservable backpack campsite on a spur off the Ice Age Trail in the Lapham Peak Unit of Kettle Moraine State Forest. DNR lists the site as open year-round.',
    access: 'Hike in approximately 0.25 mile downhill from Tower Parking or 1 mile uphill from Evergreen Parking. Follow the signed campsite spur near trail junction WK30.',
    costDisplay: 'Paid campsite reservation through the Wisconsin State Park System. Check current rates and vehicle admission requirements.',
    amenities: 'Primitive toilet and picnic table. Bring drinking water and pack out trash.',
    userFacingCaution: 'Hike-in only; map marker is near the shelter, not a place to drive or park.',
    website: rules, sourceUrl: rules, officialRulesUrl: rules, officialMapUrl: trailMap, coordinateSourceUrl: location,
    sourceName: 'Wisconsin DNR camping rules, Ice Age Trail Alliance hiking guide, park trail map, and OpenStreetMap shelter footprint',
    sources: [rules, guide, trailMap, location],
    locationPrecision: 'Rounded shelter footprint center, corroborated by the published campsite spur; not a campsite pad or road entrance.',
    verificationStatus: 'verified-designated-backpack-camp-nonrouting',
    legalityStatus: 'Verified Legal',
    lastChecked: '2026-12-20', dataCorrectionVersion: 'v23.1.430'
  };
  if (!rows.some(item => item.id === row.id || item.name === row.name)) rows.push(row);
})();
