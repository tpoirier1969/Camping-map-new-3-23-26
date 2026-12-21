(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  const id = 'wi-langlade-moccasin-lake-horse-camping';
  if (!wi || wi.some(site => site.id === id)) return;
  const county = 'https://www.langladeforestryandparks.com/parks/recreation/page/moccasin-lake-recreation-area/';
  const tourism = 'https://www.langladecounty.org/stay/?category1=Campground';
  const map = 'https://www.langladeforestryandparks.com/i/f/files/Moccasin%20Lake%20Trail%20Map.pdf';
  const location = 'https://www.google.com/maps/place/Moccasin+Lake+Cross+Country+Ski+and+Snowshoe+Trails/@45.4361387,-89.2306862,17z/data=!3m1!4b1!4m5!3m4!1s0x4d54eff0efdabf15:0x6a7ba29eb95cb502!8m2!3d45.436135!4d-89.2284921';
  wi.push({
    id, name: 'Moccasin Lake Equestrian Camping', stateCode: 'WI', stateName: 'Wisconsin',
    county: 'Langlade', nearestTown: 'Elcho', lat: 45.436135, lng: -89.2284921,
    layer: 'rustic', categoryLabel: 'Rustic / Primitive', layerLabel: 'Rustic / Primitive',
    siteForm: 'campground', markerType: 'area-rule-record', owner: 'Langlade County Forestry & Recreation', ownerLevel: 'County',
    subtype: 'free primitive equestrian camping area', legalityStatus: 'Verified Legal',
    nonRoutingReference: true, exactCampsiteLocation: false,
    description: 'Free first-come primitive camping for overnight horseback trips. County tourism lists six sites with grazing areas; donations are optional.',
    access: 'Off Enterprise Lake Road, turn onto Moccasin Lake Road, then Bear Lane to the recreation area (N11190 Bear Lane, Elcho). Use posted equestrian access. The marker identifies the recreation trailhead, not a campsite.',
    amenities: 'Fire rings, picnic tables, vault restroom, drinking water and room for horse trailers.',
    cost: 'Free', costDisplay: 'Free; optional donation; first come, first served.',
    season: 'County lists equestrian camping under summer uses; check posted seasonal conditions.',
    userFacingCaution: 'Equestrian camping is documented; general RV or winter overnight camping is not confirmed.',
    sourceUrl: county, website: county, officialRulesUrl: county, officialMapUrl: map,
    coordinateSourceUrl: location, locationPrecision: 'County-linked recreation trailhead; not a campsite or routing point.',
    sources: [county, tourism, map, location], lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.473'
  });
})();
