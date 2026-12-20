(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  if (!wi || wi.some(item => item.id === 'wi-florence-spread-eagle-barrens-rustic')) return;
  const plan = 'https://www.wistatedocuments.org/digital/api/collection/p267601coll4/id/28543/download#page=67';
  const map = 'https://www.exploreflorencecounty.com/i/f/files/SEB%20SNA%20brochure%20final%20map%20062220%281%29.pdf';
  const county = 'https://www.exploreflorencecounty.com/tourism/featured-destinations/spread-eagle-barrens-state-natural-area/';
  const dnr = 'https://dnr.wisconsin.gov/topic/statenaturalareas/SpreadEagleBarrens';
  wi.push({
    id: 'wi-florence-spread-eagle-barrens-rustic',
    name: 'Spread Eagle Barrens — Barrens Lake Rustic Campsite',
    lat: 45.86221, lng: -88.11270,
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Florence', nearestTown: 'Spread Eagle',
    layer: 'rustic', categoryLabel: 'Rustic / Primitive',
    owner: 'Wisconsin DNR', ownerLevel: 'State', markerType: 'system',
    legalityStatus: 'Verified Legal', subtype: 'one designated first-come rustic campsite',
    exactCampsiteLocation: false, nonRoutingReference: true,
    description: 'One designated, first-come primitive campsite on Barrens Lake Road, west of Barrens Lake. The DNR master plan and county’s field map identify this site; it is not blanket permission to camp in the state natural area.',
    access: 'Use the georeferenced county brochure to locate the signed tent symbol on Barrens Lake Road. The brochure shows separate parking and a restroom east of the campsite near Barrens Lake. Direct vehicle access to the camp pad and current road condition are not verified; follow gates and posted directions.',
    costDisplay: 'The county does not list a campsite fee; check current postings before relying on free camping.',
    userFacingCaution: 'Camp only at the signed site. No winter access, drinking water, pad size or fire permission is promised. The map location is approximate and does not route you to the camp.',
    sourceName: 'Wisconsin DNR Northwoods master plan; Florence County Economic Development',
    sourceUrl: plan, website: county, officialRulesUrl: dnr, coordinateSourceUrl: map, detailedMapUrl: map,
    locationPrecision: 'Approximate campsite symbol digitized from the county georeferenced Spread Eagle Barrens brochure, not a surveyed pad or parking entrance.',
    sources: [plan, map, county, dnr],
    lastChecked: '2026-12-20', verificationStatus: 'verified-designated-rustic-site-approximate',
    dataCorrectionVersion: 'v23.1.441'
  });
})();
