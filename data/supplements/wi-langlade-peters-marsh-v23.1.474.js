(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  const id = 'wi-langlade-peters-marsh-seasonal-camping';
  if (!wi || wi.some(site => site.id === id)) return;
  const dnr = 'https://dnr.wisconsin.gov/topic/Lands/WildlifeAreas/petersmarsh';
  const county = 'https://www.langladeforestryandparks.com/i/f/files/Peters%20Marsh%20Wildlife%20Area%20brochure%202021.pdf';
  const map = 'https://p.widencdn.net/ppzmvg/8212petersmarsh';
  const detail = 'https://p.widencdn.net/2hf9pb/petersmarsh_secondary';
  const lake = 'https://apps.dnr.wi.gov/lakes/lakepages/LakeDetail.aspx?page=facts&wbic=1011500';
  wi.push({
    id, name: 'Peters Marsh Wildlife Area — Seasonal Rustic Camping',
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Langlade', nearestTown: 'Antigo',
    lat: 45.2834492, lng: -89.049984, layer: 'boondocking', categoryLabel: 'Boondocking / Dispersed',
    owner: 'Wisconsin DNR', ownerLevel: 'State', subtype: 'seasonal rustic pull-ins',
    markerType: 'area-rule-record', siteGeometryType: 'Non-routing seasonal camping area reference',
    nonRoutingReference: true, exactCampsiteLocation: false,
    description: 'Wisconsin DNR confirms seasonal rustic pull-in camping without amenities. Use only locations posted or otherwise identified by DNR for overnight camping.',
    access: 'The property is off County Highway A northeast of Antigo. Consult DNR maps and postings. The marker is a Peters Lake reference, not a campsite, road or overnight parking lot.',
    season: 'County brochure lists September 1 through December 31. Confirm posted dates; the current DNR page describes camping as seasonal without publishing exact dates.',
    costDisplay: 'Fees and permit requirements not confirmed; check current DNR information before travel.',
    amenities: 'No amenities at the rustic pull-ins. Bring water and pack out waste.',
    userFacingCaution: 'Exact overnight pull-ins, road clearance and RV suitability are unverified. Day-use parking is not permission to camp.',
    sourceUrl: dnr, website: dnr, officialRulesUrl: dnr, officialMapUrl: map,
    coordinateSourceUrl: lake, locationPrecision: 'DNR Peters Lake reference inside the wildlife area; not a camping or routing point.',
    sources: [dnr, county, map, detail, lake], lastChecked: '2026-12-21',
    verificationStatus: 'verified-dnr-seasonal-camping-area-only', dataCorrectionVersion: 'v23.1.474'
  });
})();
