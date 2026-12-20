(function () {
  'use strict';
  const rows = window.CAMPING_STATE_DATA?.WI;
  if (!rows) return;
  const rules = 'https://dnr.wisconsin.gov/topic/StateForests/govearl/recreation/camping';
  const map = 'https://widnr.widen.net/s/rn8vgjqmtg/governor-earl-peshtigo-river-state-forest-campgrounds---fr-617';
  const road = 'https://www.openstreetmap.org/way/21547345';
  const permit = 'https://apps.dnr.wi.gov/doclink/forms/2500-002p_printonly.pdf';
  const row = {
    id: 'wi-old-veterans-lake-remote-backpack-guide',
    name: "Old Veteran’s Lake Remote Backpack Campsite (Area Guide)",
    lat: 45.34957, lng: -88.19942,
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Marinette', nearestTown: 'Crivitz',
    owner: 'Wisconsin DNR', ownerLevel: 'State',
    layer: 'boat-backpack', layerLabel: 'Boat / Backpack', categoryLabel: 'Boat / Backpack',
    subtype: 'designated primitive hike-in site', markerType: 'system',
    siteGeometryType: 'Non-routing trail vicinity reference', nonRoutingReference: true, exactCampsiteLocation: false,
    description: 'One designated remote hike-in campsite north of Old Veteran’s Lake Family Campground. Separate from the developed campground, river camps and paid flowage boat-in sites.',
    access: 'Use the backpack trail and designated backpack parking shown on page 2 of the DNR camping map. An admission sticker is required for vehicles in the designated parking area.',
    costDisplay: 'Free remote-camping permit must be filed with the forest office before camping. Vehicle admission is separate.',
    knownRestrictions: 'One night only. Use the designated campsite. No potable water at the remote site.',
    userFacingCaution: 'Marker is a trail-vicinity reference, not the campsite, a parking location or driving directions.',
    website: rules, sourceUrl: rules, officialRulesUrl: rules, officialMapUrl: map, coordinateSourceUrl: road,
    sourceName: 'Wisconsin DNR camping page and official camping map, page 2; OpenStreetMap campground road for reference',
    sources: [rules, map, permit, road],
    locationPrecision: 'Rounded north end of the mapped campground road, adjacent to the trail vicinity in the DNR inset. The inset is not to scale, and exact campsite coordinates are not asserted.',
    verificationStatus: 'verified-dnr-designated-remote-camp-nonrouting-reference',
    legalityStatus: 'Verified Legal',
    lastChecked: '2026-12-20', dataCorrectionVersion: 'v23.1.429'
  };
  if (!rows.some(item => item.id === row.id || item.name === row.name)) rows.push(row);
})();
