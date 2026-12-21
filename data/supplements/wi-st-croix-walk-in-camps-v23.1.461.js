(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  if (!wi) return;
  const map = 'https://www.nps.gov/sacn/planyourvisit/upload/Section-6_St-Croix_Sand-Creek-Landing-to-Highway-70_2024_508.pdf#page=2';
  const rules = 'https://www.nps.gov/sacn/learn/compendium.htm';
  const current = 'https://www.nps.gov/sacn/planyourvisit/current-conditions.htm';
  const shared = {
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Burnett', nearestTown: 'Grantsburg',
    layer: 'boat-backpack', categoryLabel: 'Boat / Backpack', markerType: 'system',
    owner: 'National Park Service — Saint Croix National Scenic Riverway', ownerLevel: 'Federal',
    legalityStatus: 'Verified Legal', exactCampsiteLocation: false, nonRoutingReference: true,
    permitRequired: 'No camping permit at this upstream NPS site.', cost: 'Free', costDisplay: 'Free, first come, first served',
    stayLimit: 'Three nights per campsite; 30 days annually on the riverway. Use only designated sites.',
    officialRulesUrl: rules, officialMapUrl: map, currentConditionsUrl: current,
    lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.461'
  };
  const sand = 'https://www.nps.gov/sacn/planyourvisit/marshland.htm';
  const trail = 'https://www.nps.gov/sacn/planyourvisit/hiking.htm';
  const nelson = 'https://www.nps.gov/sacn/planyourvisit/nelsonssoderbeck.htm';
  const coord = 'https://rrt5.org/Portals/0/PDFs/NPS_RSP_Tables.pdf#page=32';
  const rows = [{
    id: 'wi-burnett-sandrock-cliffs-nps-walk-in',
    name: 'Sandrock Cliffs Primitive Campsites',
    lat: 45.793974, lng: -92.767927,
    subtype: 'free walk-in and paddle-in designated tent camping',
    description: 'Designated primitive campsites above the sandstone cliffs near St. Croix river mile S91.3. National Park Service Map 6 shows a group campsite here along with the trailhead and canoe access.',
    access: 'Approach on foot from the Sandrock Cliffs trailhead near the end of Tennessee Road, or paddle into the side channel when water levels allow. The Highway 70 Landing is a separate trail access point, not a campsite.',
    userFacingCaution: 'Park and walk to the tent sites. Vehicle access to the tent pads and trailer turnaround are not verified. The side channel can dry up in low water. Bring your own drinking water.',
    sourceName: 'National Park Service Sandrock Cliffs trail, river description and Map 6',
    sourceUrl: sand, detailedMapUrl: map, coordinateSourceUrl: trail,
    locationPrecision: 'NPS trail location; not a tent pad, exact parking spot or driving destination.',
    sources: [sand, trail, map, rules, current]
  }, {
    id: 'wi-burnett-nelsons-landing-nps-walk-in-group',
    name: 'Nelsons Landing Walk-In Group Campsite',
    lat: 45.9054, lng: -92.6771,
    subtype: 'one free walk-in group tent campsite',
    description: 'One National Park Service walk-in group campsite with picnic tables, near Nelsons Landing at St. Croix river mile S101.4. Group limit is 16 people and six tents.',
    access: 'From County F, take Nelson Landing Road to the signed landing approach and walk to the designated group campsite. Road access is to the landing area, not the tent site. The access road is steep.',
    userFacingCaution: 'No camping in the parking area or at the boat ramp. Winter road conditions and trailer turnaround are not verified. Rapids begin downstream.',
    sourceName: 'National Park Service Nelsons to Soderbeck guide, Map 6 and landing location table',
    sourceUrl: nelson, detailedMapUrl: map, coordinateSourceUrl: coord,
    locationPrecision: 'Agency landing reference only; campsite entry and individual tent pad coordinates not confirmed.',
    sources: [nelson, map, coord, rules, current]
  }];
  for (const row of rows) {
    if (!wi.some(x => x.id === row.id || x.name === row.name)) wi.push({ ...shared, ...row });
  }
})();
