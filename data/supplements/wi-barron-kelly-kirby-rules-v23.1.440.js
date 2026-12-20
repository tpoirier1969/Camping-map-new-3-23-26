(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  if (!wi) return;
  const enactment = 'https://www.co.barron.wi.us/Meeting_Docs/Ordinance/4307794.pdf';
  const reservationRule = 'https://www.co.barron.wi.us/Meeting_Docs/202402124288824.pdf#page=13';
  const feeRule = 'https://www.co.barron.wi.us/Meeting_Docs/202402124288824.pdf#page=12';
  const stayRule = 'https://www.co.barron.wi.us/Meeting_Docs/202402124288824.pdf#page=27';
  const accessMap = 'https://www.co.barron.wi.us/misc%20docs/maps/BearLake.pdf';
  const county = 'https://www.barroncountywi.gov/index.asp?SEC=78C8C3FE-65F1-4B98-817B-49C42D732589';
  const kirby = wi.find(r => r.id === 'wi-barron-kirby-lake-primitive');
  if (kirby) Object.assign(kirby, {
    description: 'Designated paid primitive tent camping at Kirby Lake in Maple Plain Township. This is a separate county camping area, not a DNR campground or a roadside overnight spot.',
    officialRulesUrl: reservationRule,
    permitRequired: 'The adopted county ordinance requires advance reservations; use the county Parks office to confirm the booking process.',
    userFacingCaution: 'Older county park policy says first-come, but the site-specific 2024 ordinance requires reservations. Do not plan on walking up. Exact pads, season and on-site services are unverified.',
    sources: [...new Set([...kirby.sources, enactment, reservationRule])],
    dataCorrectionVersion: 'v23.1.440'
  });
  const forest = wi.find(r => r.id === 'wi-barron-county-forest-tent-area');
  if (forest) Object.assign(forest, {
    costDisplay: 'The county ordinance applies director-set tent camping fees on county forest blocks. Confirm the current rate and registration requirements.',
    stayLimit: 'The county ordinance applies its seven-day rule to county forest tent camping.',
    officialRulesUrl: feeRule,
    sources: [...new Set([...forest.sources, enactment, feeRule, stayRule])],
    dataCorrectionVersion: 'v23.1.440'
  });
  if (wi.some(r => r.id === 'wi-barron-kelly-lake-primitive')) return;
  wi.push({
    id: 'wi-barron-kelly-lake-primitive',
    name: 'Kelly Lake Primitive Tent Camping Area',
    lat: 45.60997, lng: -91.89837,
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Barron', nearestTown: 'Haugen',
    layer: 'boat-backpack', categoryLabel: 'Boat / Backpack',
    owner: 'Barron County Forestry, Parks & Recreation', ownerLevel: 'County', markerType: 'system',
    legalityStatus: 'Verified Legal', subtype: 'designated primitive tent camping with advance reservation',
    exactCampsiteLocation: false, nonRoutingReference: true,
    description: 'Barron County’s enacted parks ordinance specifically identifies paid tent camping at Kelly Lake in the Bear Lake area. Advance reservation is required. This is not a developed campground, vehicle camping listing, or launch reservation.',
    access: 'The county map shows 13th Street as the motor-vehicle approach toward Kelly Lake. Confirm where to park and walk to the assigned campsite when arranging the reservation; the lake-access vicinity marker is not a route or a camping pad.',
    permitRequired: 'Reserve with the county before visiting. No site-specific online reservation path verified.',
    costDisplay: 'Paid, director-set rate under the county ordinance. Current Kelly Lake amount not independently verified.',
    stayLimit: 'Seven-day rule under county §§42.13 and 42.40, unless extended with prior approval.',
    userFacingCaution: 'Do not sleep in vehicles or camp at the boat access. Season, number of pads and individual campsite coordinates were not verified.',
    sourceName: 'Barron County Ordinance 2024-2 and County Forest Trail Map',
    sourceUrl: feeRule, officialRulesUrl: reservationRule, website: county, detailedMapUrl: accessMap,
    coordinateSourceUrl: 'https://apps.dnr.wi.gov/lakes/lakepages/LakeDetail.aspx?wbic=1857700',
    locationPrecision: 'Lake-access vicinity near the mapped 13th Street approach, not a verified individual site or driving destination.',
    sources: [enactment, feeRule, reservationRule, stayRule, accessMap, county],
    lastChecked: '2026-12-20', verificationStatus: 'verified-legal-approximate-primitive-area',
    dataCorrectionVersion: 'v23.1.440'
  });
})();
