(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  const id = 'wi-langlade-crocker-hills-horse-camping';
  if (!wi || wi.some(site => site.id === id)) return;
  const county = 'https://www.langladeforestryandparks.com/parks/recreation/page/crocker-hills-recreation-area/';
  const tourism = 'https://www.langladecounty.org/stay/';
  const map = 'https://www.langladeforestryandparks.com/i/f/files/Crocker%20Hill%20Horse%20Trail%20Map%20Updated%20May%202022.pdf';
  const location = 'https://www.google.com/maps/place/Crocker%2BHills%2BEquestrian%2BTrailhead/@45.1840438,-88.8374068,17z/data=!3m1!4b1!4m5!3m4!1s0x4d54a709ece1b425:0x5a2eec4ea2f7fa64!8m2!3d45.18404!4d-88.8352127';
  wi.push({
    id, name: 'Crocker Hills Equestrian Camping', stateCode: 'WI', stateName: 'Wisconsin',
    county: 'Langlade', nearestTown: 'Elton', lat: 45.18404, lng: -88.8352127,
    layer: 'rustic', categoryLabel: 'Rustic / Primitive', layerLabel: 'Rustic / Primitive',
    siteForm: 'campground', markerType: 'area-rule-record', owner: 'Langlade County Forestry & Recreation', ownerLevel: 'County',
    subtype: 'primitive equestrian camping area', legalityStatus: 'Verified Legal',
    nonRoutingReference: true, exactCampsiteLocation: false,
    description: 'Primitive overnight camping for equestrians near the Crocker Hills trailhead. The county lists no reservations and welcomes optional donations.',
    access: 'Use the posted equestrian access off Fraley Road near Elton. The marker shows the county-linked trailhead, not a campsite.',
    amenities: 'Vault toilet, open-air shelter, hitching posts, manure pit, picnic tables, fire rings and hand-pump water.',
    cost: 'Free', costDisplay: 'Optional donation; no reservations.',
    season: 'County lists equestrian camping under summer uses; check seasonal conditions.',
    userFacingCaution: 'Equestrian overnight camping is documented; general RV camping and winter overnight use are not confirmed.',
    sourceUrl: county, website: county, officialRulesUrl: county, officialMapUrl: map,
    coordinateSourceUrl: location, locationPrecision: 'County-linked equestrian trailhead; not a campsite or routing point.',
    sources: [county, tourism, map, location], lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.475'
  });
})();
