(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  if (!wi || wi.some(x => x.id === 'wi-price-ogema-pioneer-park')) return;
  const county = 'https://co.price.wi.us/BusinessDirectoryii.aspx?lngBusinessCategoryID=163&lngNewPage=0&txtAreaCode=&txtBusinessName=pioneer&txtCity=&txtZipCode=&ysnShowAll=0';
  const state = 'https://www.travelwisconsin.com/stay/campgrounds-rv-parks/pioneer-park-campground';
  const town = 'https://www.ogemawisconsin.com/community-directory';
  const field = 'https://maps.campendium.com/us/ogema-wi/nature/pioneer-park-campground-ogema';
  wi.push({
    id: 'wi-price-ogema-pioneer-park', name: 'Pioneer Park & Campground (Ogema)',
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Price', nearestTown: 'Ogema',
    lat: 45.443617, lng: -90.290265, layer: 'rustic', categoryLabel: 'Rustic / Primitive',
    siteForm: 'campground', markerType: 'official-campground',
    subtype: 'free drive-in rustic park campground',
    owner: 'Pioneer Park, Ogema (Price County directory)',
    legalityStatus: 'Verified Legal', exactCampsiteLocation: false, nonRoutingReference: true,
    description: 'Free, first-come drive-in camping by Ogema Millpond. The local directory lists four primitive campsites; the county describes an open area with room for about seven camping units, not seven designated pads. Tents, trailers, and RVs are allowed; there are no campsite hookups.',
    access: 'Use the signed park entrance at W4905 Holmes Street in Ogema. This is the campground reference, not a designated pad or verified trailer turning point.',
    amenities: 'Picnic tables, fire rings, seasonal restrooms, carry-in boat access and Pine Line Rail Trail access.',
    cost: 'Free', costDisplay: 'Free, first come, first served; no reservations.',
    season: 'Winter camping is listed, but without toilets, water, plowed roads or other services.',
    userFacingCaution: 'A formal rustic campground, not dispersed boondocking. Check road and lot conditions before towing in, particularly in winter.',
    sourceUrl: county, officialRulesUrl: county, website: state, coordinateSourceUrl: field,
    locationPrecision: 'Campground reference agrees with the county and state street address; not an exact entrance or pad.',
    sourceName: 'Ogema community, Price County and Travel Wisconsin listings; Campendium location and overnight reports.',
    sources: [town, county, state, field], lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.467'
  });
})();
