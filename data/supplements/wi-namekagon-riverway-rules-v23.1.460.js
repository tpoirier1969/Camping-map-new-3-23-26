(function () {
  'use strict';
  const row = window.CAMPING_STATE_DATA?.WI?.find(x => x.id === 'wi-st-croix-namekagon-primitive-system-area-v23113');
  if (!row) return;
  const rules = 'https://www.nps.gov/sacn/learn/compendium.htm';
  const permits = 'https://www.nps.gov/sacn/planyourvisit/camping-permit.htm';
  const maps = 'https://www.nps.gov/sacn/planyourvisit/maps.htm';
  const firstSection = 'https://www.nps.gov/sacn/planyourvisit/upload/Section-1_Namekagon_Namekagon-Dam-to-Hayward-Landing_2024_508_Compliant.pdf';
  Object.assign(row, {
    exactCampsiteLocation: false, nonRoutingReference: true,
    description: 'Free, first-come National Park Service river campsites. Use marked campsites on the Namekagon and upper St. Croix. The lower St. Croix has a permit zone followed by an island-only zone.',
    access: 'Use NPS river-section maps to choose a launch and a designated campsite. The linked Namekagon Dam–Hayward map shows landings and campsite river miles separately. Most sites are reached from the water. This map marker does not identify a landing or a campsite.',
    cost: 'Free NPS river campsites; nearby state, county and private campgrounds are separate.',
    permitRequired: 'No permit on the Namekagon or at other NPS river campsites outside the St. Croix Highway 8–Soo Line High Bridge zone. A free annual permit is required in that zone outside state parks.',
    stayLimit: 'Up to three nights per site on the Namekagon and the St. Croix through the Soo Line High Bridge; island-only camping below that bridge to Boom Site Landing allows up to seven consecutive days. See NPS rules for annual limits.',
    userFacingCaution: 'This is a river camping guide, not a drive-to campsite. Below the Soo Line High Bridge to Boom Site Landing, camp on designated islands only. Carry the required portable toilet or use an approved on-board facility where required. Check NPS closures and river levels before launching.',
    sourceName: 'National Park Service camping zones, permit instructions and Superintendent’s Compendium',
    officialRulesUrl: rules, officialMapUrl: maps, sourceUrl: permits, detailedMapUrl: firstSection,
    sources: [rules, permits, maps, firstSection],
    lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.460'
  });
})();
