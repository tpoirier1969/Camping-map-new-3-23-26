(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  const id = 'wi-vernon-hillsboro-albert-field-memorial-park';
  if (!wi || wi.some(site => site.id === id)) return;
  const owner = 'https://hillsborowi.com/parks-recreation/';
  const location = 'https://hillsborowi.com/hillsboro-historical-society/';
  const mapPoint = 'https://maps.roadtrippers.com/us/hillsboro-wi/points-of-interest/hillsboro-area-historical-society';
  wi.push({
    id, name: 'Albert Field Memorial Park Camping (Hillsboro)',
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Vernon', nearestTown: 'Hillsboro',
    lat: 43.657192, lng: -90.345291, layer: 'rustic', categoryLabel: 'Rustic / Primitive',
    owner: 'City of Hillsboro', ownerLevel: 'Municipal', markerType: 'area-rule-record',
    subtype: 'free municipal park camping with advance contact', legalityStatus: 'Verified Legal',
    nonRoutingReference: true, exactCampsiteLocation: false,
    description: 'The city offers free camping in Albert Field Memorial Park and asks campers to contact City Hall before setting up. This is a municipal camping option, not unrestricted dispersed camping.',
    access: 'Albert Field Memorial Park is on Maple Street in Hillsboro. Ask the city where to set up and which camping vehicles are allowed. Do not camp at the museum, sports fields or parking area unless the city directs you there.',
    cost: 'Free', costDisplay: 'Free; contact the city before setting up.',
    amenities: 'The park lists bathrooms and two shelters. Camping-specific amenities, vehicle limits, campsite count and seasonal availability are not confirmed.',
    userFacingCaution: 'The marker locates the museum within the correct municipal park, not a campsite or driving destination. This is not the separate Field Veteran’s Memorial Park or Elroy City Park.',
    sourceUrl: owner, website: owner, officialRulesUrl: owner, coordinateSourceUrl: mapPoint,
    locationPrecision: 'Museum reference within the city-confirmed park; not a campsite.',
    sources: [owner, location, mapPoint], lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.470'
  });
})();
