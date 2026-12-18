// One mapped walk-in camping group, not five exact locations; Fanny Lake Trailhead USFS INFRA 55526 is separate.
(function () {
  'use strict';
  window.CAMPING_STATE_DATA = window.CAMPING_STATE_DATA || {};
  const wi = window.CAMPING_STATE_DATA.WI = window.CAMPING_STATE_DATA.WI || [];
  const record = {
    "id": "wi-cnf-fanny-lake-walk-in-camping-area-v231358",
    "name": "Fanny Lake Walk-in Campsites (Group Reference)",
    "lat": 45.2660794,
    "lng": -88.665662,
    "stateCode": "WI",
    "stateName": "Wisconsin",
    "county": "Oconto",
    "nearestTown": "Townsend",
    "layer": "boat-backpack",
    "subtype": "designated hike-in primitive campsite grouping",
    "categoryLabel": "Boat / Backpack",
    "owner": "USDA Forest Service — Chequamegon-Nicolet National Forest",
    "ownerLevel": "Federal",
    "markerType": "system",
    "exactCampsiteLocation": false,
    "nonRoutingReference": true,
    "description": "Five designated walk-in tent sites beside Fanny Lake in the Jones Spring area. Use the linked Forest Service map to identify the five camping symbols. This is one reference for the group, not an individual site's location. No vehicle camping.",
    "access": "From County Highway T, approach via Fanny Lake Road (FR 2938) only where open. Park at the signed trailhead and hike in. Check the current MVUM and local postings; do not camp in the trailhead lot.",
    "costDisplay": "Camping fee not confirmed; USFS lists $5 per vehicle per day for trailhead day use. Verify current fees and overnight parking requirements before visiting.",
    "sourceName": "USDA Forest Service Jones Spring trail map and georeferenced Reservoir Pond FSTopo; Visit Oconto County",
    "website": "https://www.fs.usda.gov/sites/nfs/files/r09/chequamegon-nicolet/publication/Jones%20Spring%20Area%20Hunter%20Hiking%20Trail.pdf",
    "sourceUrl": "https://www.fs.usda.gov/sites/nfs/files/r09/chequamegon-nicolet/publication/Jones%20Spring%20Area%20Hunter%20Hiking%20Trail.pdf",
    "coordinateSourceUrl": "https://data.fs.usda.gov/geodata/rastergateway/data3/45088/fstopo/Reservoir_Pond_451508837_FSTopo.pdf",
    "coordinateCorroborationUrl": "https://www.anyplaceamerica.com/directory/wi/oconto-county-55083/locales/fanny-lake-walk-in-campground-1580951/",
    "localCorroborationUrl": "https://visitocontocounty.org/trails/united-states/wisconsin/townsend/jones-spring-area-trail/",
    "locationPrecision": "Mapped southern Fanny Lake walk-in group reference, not a pad, driveway or parking point.",
    "lastChecked": "2026-12-18",
    "verificationStatus": "verified-v23.1.358-walk-in-camping-group",
    "dataCorrectionVersion": "v23.1.358"
  };
  if (!wi.some(site => site.id === record.id || site.name === record.name)) wi.push(record);
})();
