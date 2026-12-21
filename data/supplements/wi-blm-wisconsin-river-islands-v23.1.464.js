(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  if (!wi || wi.some(x => x.id === 'wi-blm-wisconsin-river-islands-rapids')) return;
  const blm = 'https://www.blm.gov/visit/wisconsin-river-islands';
  const map = 'https://experience.arcgis.com/experience/bde784e367c3495fa76e3d071720182b#widget_6=active_datasource_id:dataSource_6,center:-89.849%2C44.372%2C4326,level:14';
  const rec = 'https://www.recreation.gov/gateways/14566';
  wi.push({
    id: 'wi-blm-wisconsin-river-islands-rapids',
    name: 'Wisconsin River BLM Island Camping (Stevens Point–Nekoosa)',
    lat: 44.372, lng: -89.849, stateCode: 'WI', stateName: 'Wisconsin',
    county: 'Wood', nearestTown: 'Wisconsin Rapids',
    layer: 'boat-backpack', categoryLabel: 'Boat / Backpack', markerType: 'system',
    subtype: 'free dispersed boat-in island tent camping',
    owner: 'Bureau of Land Management', ownerLevel: 'Federal',
    legalityStatus: 'Verified Legal', exactCampsiteLocation: false, nonRoutingReference: true,
    description: 'Free, first-come primitive camping on public BLM islands unless posted closed. This guide covers the Wisconsin River flowages between Stevens Point and Nekoosa, not the separate Lower Wisconsin State Riverway.',
    access: 'Water access only. Use the BLM map to confirm island ownership and select a public launch on the same pool. Check water levels, currents and dam hazards before paddling.',
    userFacingCaution: 'This is an area guide, not an individual tent pad or boat launch. Nearby islands may be privately owned or managed under different rules. No amenities or confirmed winter access; no glass and pack out all trash.',
    permitRequired: 'No permit required on public BLM islands unless posted otherwise.',
    cost: 'Free', costDisplay: 'Free, first come, first served', stayLimit: 'Up to three days.',
    officialRulesUrl: blm, officialMapUrl: map, detailedMapUrl: map, sourceUrl: blm,
    coordinateSourceUrl: rec, locationPrecision: 'Federal recreation-area reference in mapped BLM land; not a campsite or driving destination.',
    sourceName: 'BLM island camping rules and land map; Recreation.gov Wisconsin Rapids gateway',
    sources: [blm, map, rec], lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.464'
  });
})();
