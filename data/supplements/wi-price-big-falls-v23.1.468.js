(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  const id = 'wi-price-big-falls-county-campground';
  if (!wi || wi.some(x => x.id === id)) return;
  const owner = 'https://pricecounty.wi.gov/Facilities/Facility/Details/Big-Falls-County-Campground-Park-3';
  const map = 'https://www.pricecountywi.net/DocumentCenter/View/104/Big-Falls-Park-Map';
  const state = 'https://www.travelwisconsin.com/stay/campgrounds-rv-parks/big-falls-county-park-campground';
  wi.push({
    id, name: 'Big Falls County Park & Campground (Kennan)',
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Price', nearestTown: 'Kennan',
    lat: 45.407, lng: -90.638, layer: 'rustic', categoryLabel: 'Rustic / Primitive',
    owner: 'Price County', ownerLevel: 'County', siteForm: 'campground', markerType: 'official-campground',
    subtype: 'paid drive-in county campground', legalityStatus: 'Verified Legal',
    nonRoutingReference: true, exactCampsiteLocation: false,
    description: 'Six non-electric campsites near the South Fork of the Jump River. Price County lists first-come, first-served camping; campsite reservations are not available.',
    access: 'Use the signed park entrance at W11337 Big Falls Road, Kennan. From US 8, use County Road N south to Big Falls Road. Use the county park map, not the approximate marker, to find the camping loop.',
    cost: '$20/night', costDisplay: '$20/night; no campsite reservations.',
    amenities: 'Picnic tables, vault toilets and a hand-pump well. No campsite hookups. Check whether water service is available before relying on it.',
    season: 'Travel Wisconsin lists winter tent camping without plowed roads or services. Verify access before a winter trip.',
    userFacingCaution: 'Formal paid campground, not dispersed boondocking. Marker is not a campsite, launch or trailer turnaround.',
    sourceUrl: owner, website: owner, officialRulesUrl: owner, officialMapUrl: map, coordinateSourceUrl: state,
    locationPrecision: 'Published campground area point; not a verified entrance or individual pad.',
    sources: [owner, map, state], lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.468'
  });
})();
