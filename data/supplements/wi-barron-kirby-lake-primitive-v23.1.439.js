(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  if (!wi || wi.some(item => item.id === 'wi-barron-kirby-lake-primitive')) return;
  const rules = 'https://www.co.barron.wi.us/Meeting_Docs/202402124288824.pdf#page=27';
  const feeRules = 'https://www.co.barron.wi.us/Meeting_Docs/202402124288824.pdf#page=12';
  const policy = 'https://parks.co.barron.wi.us/parks/i/lr/park_policies_and_rules_sm2022.pdf#page=3';
  const district = 'https://www.co.barron.wi.us/Meeting_Docs/202405254442621.pdf#page=1';
  const map = 'https://www.barroncountywi.gov/index.asp?SEC=FADE4D85-C7F7-4CA9-B280-971D52C9D190';
  const geography = 'https://leapsllc.com/wp-content/uploads/2022/04/Kirby-Lake-APM-Plan_FINALDNR_-10-30-2021.pdf#page=6';
  wi.push({
    id: 'wi-barron-kirby-lake-primitive',
    name: 'Kirby Lake Primitive Camping Area',
    lat: 45.60142, lng: -92.06977,
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Barron', nearestTown: 'Barronett',
    layer: 'boat-backpack', categoryLabel: 'Boat / Backpack',
    owner: 'Barron County Forestry, Parks & Recreation', ownerLevel: 'County', markerType: 'system',
    subtype: 'designated walk-in primitive tent camping', legalityStatus: 'Verified Legal',
    exactCampsiteLocation: false, nonRoutingReference: true,
    description: 'Designated, first-come primitive tent camping on Kirby Lake in Maple Plain Township. This is a separate county-managed camping area; it is not a DNR campground or a general roadside overnight spot.',
    access: 'Use the county’s Kirby Lake Area map for orientation along the west shore. Walk to the designated camping area from authorized parking; do not camp at the boat ramp or navigate to this approximate marker.',
    costDisplay: 'Paid; $20 per night was documented by the lake district in May 2024. Check current posted rates and payment instructions.',
    stayLimit: 'County rules specify a 7-day limit at designated campgrounds unless extended by approval.',
    userFacingCaution: 'No campsites can be reserved under the county’s primitive-site policy. Exact individual pads, seasonal access and current on-site services were not verified.',
    website: map, sourceName: 'Barron County camping ordinance and park policy; Kirby Lake Management District; Kirby Lake management plan',
    sourceUrl: rules, officialRulesUrl: feeRules, detailedMapUrl: map, coordinateSourceUrl: geography,
    locationPrecision: 'Representative west-shore area point consistent with the lake management plan and public campground listing; not an individual campsite, parking entrance, or navigation destination.',
    sources: [rules, feeRules, policy, district, map, geography, 'https://thedyrt.com/camping/wisconsin/kirby-lake-campsite'],
    lastChecked: '2026-12-20', verificationStatus: 'verified-legal-approximate-primitive-area',
    dataCorrectionVersion: 'v23.1.439'
  });
})();
