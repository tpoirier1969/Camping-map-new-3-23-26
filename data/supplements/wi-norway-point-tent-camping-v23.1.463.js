(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  if (!wi || wi.some(x => x.id === 'wi-burnett-norway-point-nps-walk-in')) return;
  const map = 'https://www.nps.gov/sacn/planyourvisit/upload/Section-6_St-Croix_Sand-Creek-Landing-to-Highway-70_2024_508.pdf#page=2';
  const rules = 'https://www.nps.gov/sacn/learn/compendium.htm';
  const dnr = 'https://dnr.wisconsin.gov/topic/statenaturalareas/NorwayPointBottomlands';
  const location = 'https://rrt5.org/Portals/0/PDFs/NPS_RSP_Tables.pdf#page=31';
  const field = 'https://www.minnesotacampguide.com/stcroix';
  wi.push({
    id: 'wi-burnett-norway-point-nps-walk-in', name: 'Norway Point Landing Walk-In Campsites',
    lat: 45.9237, lng: -92.6399, stateCode: 'WI', stateName: 'Wisconsin',
    county: 'Burnett', nearestTown: 'Grantsburg',
    layer: 'boat-backpack', categoryLabel: 'Boat / Backpack', markerType: 'system',
    subtype: 'free short walk-in and paddle-in designated tent camping',
    owner: 'National Park Service — Saint Croix National Scenic Riverway', ownerLevel: 'Federal',
    legalityStatus: 'Verified Legal', exactCampsiteLocation: false, nonRoutingReference: true,
    description: 'Designated St. Croix River tent camping on the Wisconsin shore at river mile S104.0, near Norway Point Landing. The NPS river map marks camping at the landing area; use the individual or group posts on site.',
    access: 'Reach the landing via County F and Norway Point Road north of Grantsburg, then walk to the signed campsites. The site can also be reached from the water. A local field guide reports a short walk from the parking area; no driving onto tent pads.',
    userFacingCaution: 'The pin represents the landing area, not a tent pad or address. Camp only at signed NPS campsites, not at the boat ramp or in the natural area. Distinct from Minnesota’s Norway Point Group Center. Check current conditions; no winter access or parking fit is guaranteed.',
    permitRequired: 'No permit at this upstream NPS campsite.', cost: 'Free', costDisplay: 'Free, first come, first served',
    stayLimit: 'Three nights per campsite; 30 days annually on the riverway.',
    officialRulesUrl: rules, officialMapUrl: map, detailedMapUrl: map, sourceUrl: map,
    coordinateSourceUrl: location, locationPrecision: 'NPS landing reference, not an individual campsite, exact pad or driving destination.',
    sourceName: 'National Park Service river map and land access table; Wisconsin DNR; field guide',
    sources: [map, rules, dnr, location, field],
    lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.463'
  });
})();
