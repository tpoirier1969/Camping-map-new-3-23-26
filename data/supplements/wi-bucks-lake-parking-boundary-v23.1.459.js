(function () {
  'use strict';
  const rows = window.CAMPING_STATE_DATA?.WI;
  if (!rows) return;
  const ordinance = 'https://ruskwi.govoffice3.com/vertical/sites/%7B0E3C6206-148D-4975-AF41-4ECFC3FF0AF0%7D/uploads/Chapter1000%281%29.pdf#page=26';
  const caution = 'Do not camp in the Bucks Lake Trailhead parking lot. The published county ordinance allows camping at Remote Camp Site 5 only with camping units outside the parking area. Follow the permit and current signs; the camping boundary and vehicle turnaround are not mapped here.';
  const changes = {
    'wi-rusk-county-forest-dispersed-area-v23113': {
      description: 'Permit-based dispersed camping on eligible Rusk County Forest land. This includes the separate camping area near Bucks Lake Trailhead, not the trailhead parking lot or the developed Perch Lake Campground.'
    },
    'wi-rusk-bucks-lake-trailhead-dispersed': {
      description: 'County-permitted dispersed camping near Bucks Lake Trailhead, outside its parking lot. The county ordinance calls it Remote Camp Site 5. This is separate from the developed Perch Lake Campground.',
      access: 'From County Highway F north of Weyerhaeuser, use North Bucks Lake Road toward the signed trailhead near the Hemlock Creek dam. Check signs and permit directions for the adjoining camping area; the map marker is an approximate road reference, not an entrance or camping pad.'
    }
  };
  for (const [id, patch] of Object.entries(changes)) {
    const row = rows.find(item => item.id === id);
    if (!row) continue;
    Object.assign(row, patch, {
      exactCampsiteLocation: false, nonRoutingReference: true,
      userFacingCaution: caution, parkingRestrictionSourceUrl: ordinance,
      sources: [...new Set([...(row.sources || []), ordinance])],
      lastChecked: '2026-12-20', dataCorrectionVersion: 'v23.1.459'
    });
  }
})();
