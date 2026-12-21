(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  const id = 'wi-taylor-rib-lake-lakeview-park';
  if (!wi || wi.some(site => site.id === id)) return;
  const village = 'https://www.riblakewisconsin.com/camping';
  const park = 'https://www.riblakewisconsin.com/parks-rental-halls';
  const map = 'https://www.riblakewisconsin.com/s/rib-lake-wi-campground.jpg';
  const tourism = 'https://www.travelwisconsin.com/stay/campgrounds-rv-parks/lakeview-park';
  const osm = 'https://www.openstreetmap.org/node/7482857894';
  wi.push({
    id, name: 'Lakeview Park Campground (Rib Lake)', stateCode: 'WI', stateName: 'Wisconsin',
    county: 'Taylor', nearestTown: 'Rib Lake', lat: 45.31929, lng: -90.18884,
    layer: 'modern', categoryLabel: 'Modern Campgrounds', layerLabel: 'Modern Campgrounds',
    siteForm: 'campground', markerType: 'official-campground', owner: 'Village of Rib Lake', ownerLevel: 'Municipal',
    subtype: 'paid developed municipal campground', legalityStatus: 'Verified Legal',
    nonRoutingReference: true, exactCampsiteLocation: false,
    description: 'Developed municipal campground with 27 tent or camper sites, all with water and electricity; seven have 50-amp service. Separate from free boat-in camping on Pine Island.',
    access: '305 Park Row, Rib Lake. Use the village campsite map for the registration station and internal drive. The marker is a campground reference, not an entrance or pad.',
    amenities: 'Restrooms, showers, dump station, playground and fire rings.',
    showers: 'Yes', cost: 'Paid', costDisplay: '$20 nightly, $140 weekly, $400 monthly; pay on site. No reservations.',
    season: 'Mid-April to mid-October, per the village.',
    sourceUrl: village, website: village, officialRulesUrl: village, officialMapUrl: map,
    coordinateSourceUrl: osm, locationPrecision: 'Mapped campground grounds; not a routing point.',
    sources: [village, park, map, tourism, osm], lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.472'
  });
})();
