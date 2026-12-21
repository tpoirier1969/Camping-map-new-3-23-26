(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  if (!wi) return;
  const read = 'https://www.vi.readstown.wi.gov/parks-and-recreation';
  const readRef = 'https://udisc.com/courses/village-of-readstown-park-kPlq';
  const robb = 'https://www.gaysmills.gov/directory/business/robb-park-campground/';
  const robbRef = 'https://maps.roadtrippers.com/us/gays-mills-wi/nature/robb-city-park-campground';
  const grove = 'https://villageofsoldiersgrove.org/beauford-t-anderson-campground';
  const groveRef = 'https://maps.campendium.com/us/soldiers-grove-wi/nature/beauford-t-anderson-park-soldiers-grove';
  const base = {
    stateCode: 'WI', stateName: 'Wisconsin', ownerLevel: 'Municipal', siteForm: 'campground',
    legalityStatus: 'Verified Legal', nonRoutingReference: true, exactCampsiteLocation: false,
    lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.477'
  };
  const rustic = { layer: 'rustic', layerLabel: 'Rustic / Primitive', categoryLabel: 'Rustic / Primitive' };
  const records = [{
    ...base, ...rustic, id: 'wi-vernon-readstown-tourist-park', name: 'Readstown Tourist Park Camping',
    county: 'Vernon', nearestTown: 'Readstown', owner: 'Village of Readstown', lat: 43.44540, lng: -90.76114,
    subtype: 'free municipal park camping',
    description: 'The village allows free first-come camping at the park. No water or sewer hookups; the village lists a self-service dump station by the baseball field.',
    access: 'Use the posted camping area and check village guidance before arriving with a rig. The marker identifies the park, not the campsites or a driving route.',
    cost: 'Free', costDisplay: 'Free; first come, first served.',
    userFacingCaution: 'Confirm posted camping limits and rig access. This is a municipal park, not unrestricted roadside camping.',
    sourceUrl: read, website: read, officialRulesUrl: read, coordinateSourceUrl: readRef,
    locationPrecision: 'Park reference from the disc golf course listing; exact camping placement not verified.',
    sources: [read, readRef]
  }, {
    ...base, ...rustic, id: 'wi-crawford-robb-park-campground', name: 'Robb Park & Campground',
    county: 'Crawford', nearestTown: 'Gays Mills', owner: 'Village of Gays Mills', lat: 43.319186, lng: -90.850375,
    subtype: 'paid municipal river campground with some electric',
    description: 'Village campground on the Kickapoo River, with electrical hookups in the center and places for tents.',
    access: 'Wisconsin 171, Gays Mills. Pay at the self-registration dropbox. Check posted river or campground closure notices.',
    cost: 'Paid', costDisplay: '$25/night campers; $15/night tents. First come, first served.',
    season: 'May through October, according to the village.',
    userFacingCaution: 'Formal paid campground. Electric is documented; shower and modern restroom service is not confirmed.',
    sourceUrl: robb, website: robb, officialRulesUrl: robb, coordinateSourceUrl: robbRef,
    locationPrecision: 'Published campground reference; not a campsite or route.',
    sources: [robb, robbRef]
  }, {
    ...base, id: 'wi-crawford-beauford-anderson-campground', name: 'Beauford T. Anderson Campground',
    county: 'Crawford', nearestTown: 'Soldiers Grove', owner: 'Village of Soldiers Grove', lat: 43.394669, lng: -90.775203,
    layer: 'modern', layerLabel: 'Modern Campgrounds', categoryLabel: 'Modern Campgrounds',
    subtype: 'paid municipal campground with hookups and showers',
    description: 'Village campground with 35 electric and water campsites, a dump station, bathrooms and showers in season.',
    access: 'The village lists 101 Church Street. First come, first served. Buy a camping pass from the Village Office or Campbell’s One Stop before setting up unless otherwise posted.',
    cost: 'Paid', costDisplay: '$25 electric; $23 non-electric; $12 tents per night.',
    season: 'The village says fall 2026 water and bathrooms are shut down but paid camping remains allowed and electricity is on. Verify seasonal services before travel.',
    userFacingCaution: 'Formal paid campground; water and bathrooms are seasonal.',
    sourceUrl: grove, website: grove, officialRulesUrl: grove, coordinateSourceUrl: groveRef,
    locationPrecision: 'Campground area reference; not a campsite or route.',
    sources: [grove, groveRef]
  }];
  for (const row of records) if (!wi.some(x => x.id === row.id)) wi.push(row);
})();
