(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  if (!wi) return;
  const city = 'https://cityofpdc.com/LaRiviere-Park';
  const root = 'https://cityofpdc.com/vertical/sites/%7B2B4E3FAC-3791-4F66-96C1-96E5F2FDBF40%7D/uploads/';
  const guide = root + 'Spring_Summer_Activity_Guide_2026.pdf#page=9';
  const map = root + 'LaRivere-Trail-Map-2020.pdf';
  const parkPin = 'https://www.google.com/maps/place/La+Riviere+Park/@43.0214889,-91.1030656,15z/data=!4m5!3m4!1s0x0:0x7ed5b246841f677c!8m2!3d43.0214889!4d-91.1030656';
  const horse = 'https://lariviereriders.my.canva.site/';
  const base = {
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Crawford', nearestTown: 'Prairie du Chien',
    owner: 'City of Prairie du Chien', ownerLevel: 'Municipal', legalityStatus: 'Verified Legal',
    siteForm: 'campground', markerType: 'area-rule-record', nonRoutingReference: true, exactCampsiteLocation: false,
    sourceUrl: city, website: city, officialRulesUrl: guide, officialMapUrl: map,
    cost: 'Free', lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.476'
  };
  const records = [{
    ...base, id: 'wi-crawford-la-riviere-walk-in', name: 'La Riviere Park Walk-In Camping',
    lat: 43.0214889, lng: -91.1030656, layer: 'boat-backpack', categoryLabel: 'Boat / Backpack', layerLabel: 'Boat / Backpack',
    subtype: 'designated walk-in tent campsite group',
    description: 'Three free walk-in tent campsites: Nighthawk, Timberdoodle and Whip-poor-will. Camp only at the designated sites.',
    access: 'Use the city park access off Vineyard Coulee Road and follow the city trail map on foot. Register with Parks & Recreation at 608-326-6406 before setting up.',
    amenities: 'Fire rings and picnic shelters at the tent sites.',
    costDisplay: 'Free; advance registration required.', userFacingCaution: 'Walk-in tents only. This marker is a general park reference, not a site or driving destination.',
    coordinateSourceUrl: parkPin, locationPrecision: 'City-linked park reference; not a campsite.',
    sources: [city, guide, map, parkPin]
  }, {
    ...base, id: 'wi-crawford-la-riviere-horse-camp', name: 'La Riviere Horse Camp',
    lat: 43.0279, lng: -91.1027, layer: 'rustic', categoryLabel: 'Rustic / Primitive', layerLabel: 'Rustic / Primitive',
    subtype: 'equestrian campground with electric',
    description: 'Free, first-come equestrian campground supported by donations. The operator lists 90 campsites with 30-amp hookups.',
    access: 'The operator lists 62048 Vineyard Road for the horse park. Use the signed equestrian entrance off Vineyard Coulee Road.',
    amenities: '30-amp electricity, picnic tables, fire rings, hitching rails, horse water and pit toilets.',
    costDisplay: 'Free; donations welcome.', season: 'Seasonal. Check operating dates with the park before traveling.',
    userFacingCaution: 'This is an equestrian campground with pit toilets, not a general overnight parking area. The point is approximate.',
    coordinateSourceUrl: map, locationPrecision: 'Approximate horse-camp symbol read from city trail-map graticule; not a pad or driving destination.',
    sources: [city, guide, map, horse]
  }];
  for (const record of records) if (!wi.some(site => site.id === record.id)) wi.push(record);
})();
