(function () {
  'use strict';
  const row = window.CAMPING_STATE_DATA?.WI?.find(item => item.id === 'wi-rusk-county-forest-dispersed-area-v23113');
  if (!row) return;
  const operator = 'https://parks.ruskcounty.org/parks/camping/perch_lake_campground/';
  const permit = 'https://parks.ruskcounty.org/parks/permits/general/dispersed_camping_permit/';
  const approach = 'https://wisconsindot.gov/Pages/travel/road/rustic-roads/rr114.aspx';
  Object.assign(row, {
    exactCampsiteLocation: false,
    nonRoutingReference: true,
    description: 'Permit-based dispersed camping on eligible Rusk County Forest land. The county specifically confirms vehicle-accessible dispersed camping alongside the Bucks Lake Trailhead parking area in the Blue Hills. This is separate from the developed Perch Lake Campground.',
    access: 'For Bucks Lake Trailhead, look for the signed parking area off North Bucks Lake Road, reached from County Highway F north of Weyerhaeuser. See the linked Rustic Road 114 map and follow current signs, gates and vehicle restrictions. This forest-wide marker is not the trailhead or a campsite.',
    userFacingCaution: 'No individual campsite coordinates or amenities are verified. Camp only in the permitted parking-side area at Bucks Lake Trailhead or on other eligible forest land under the permit; do not drive onto restricted land or block roads or trails.',
    sourceName: 'Rusk County Parks and Wisconsin DOT',
    detailedMapUrl: approach,
    sources: [...new Set([...(row.sources || []), operator, permit, approach])],
    lastChecked: '2026-12-20',
    dataCorrectionVersion: 'v23.1.437'
  });
})();
