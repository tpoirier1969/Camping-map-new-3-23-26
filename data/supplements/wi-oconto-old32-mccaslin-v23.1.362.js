// Enrich the existing Old 32/McCaslin Brook group; leave site coordinates and count unchanged.
(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.WI;
  const record = Array.isArray(wi) && wi.find(site => site.id === "wi-cnf-mccaslin-brook-dispersed-v2318");
  if (!record) return;
  Object.assign(record, {
    "name": "McCaslin Brook / Old 32 Dispersed Camping Area",
    "nearestTown": "Lakewood",
    "nearestRoadOrAccess": "Old 32 Road / FR 2106 at McCaslin Brook",
    "subtype": "fee-bearing dispersed camping area",
    "rawCategory": "fee-bearing primitive dispersed camping area",
    "markerType": "system",
    "siteGeometryType": "Non-routing camping area reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "legalityStatus": "USFS-mapped dispersed camping",
    "verificationStatus": "verified-v231362-old32-mccaslin-area-fee",
    "qualityGate": "official camping map and posted fee corroborated by firsthand reports; no site-specific routing",
    "confidence": "High",
    "confidenceReason": "District map marks dispersed camping on Old 32 Road at the brook; recent firsthand accounts and a photographed Forest Service sign specifically naming Old 32 confirm the match. Exact pads and safe entry remain unverified.",
    "website": "https://www.fs.usda.gov/media/242939",
    "sourceUrl": "https://www.fs.usda.gov/media/242939",
    "sourceName": "USDA Forest Service district map, recreation inventory and camper reports",
    "sourceSummary": "District trail map and camper accounts identify three reported pull-ins along Old 32. Forest Service sign at the group identifies it as Old 32 and lists the fee and payment location; USFS INFRA site 56119 is fee-bearing but its point is inland and not used for routing or as a separate site.",
    "coordinateSource": "Original McCaslin Brook group pin, corroborated by the Forest Service map; not an exact campsite.",
    "coordinateSourceUrl": "https://thedyrt.com/camping/wisconsin/mccauslin-brook-dispersed-site",
    "publishedCoordinateSourceUrl": "https://thedyrt.com/camping/wisconsin/mccauslin-brook-dispersed-site",
    "cost": "Photographed Forest Service sign: $5 per vehicle per night, payable at Wheeler Lake Beach. Verify current postings.",
    "costDisplay": "$5 per vehicle nightly on photographed USFS sign (pay at Wheeler Lake Beach); verify current postings.",
    "toilets": "Campers report pit toilets; current condition not verified.",
    "amenities": "Campers report primitive sites; services and current facilities not verified.",
    "season": "No verified operating season. Check signs, alerts and road conditions.",
    "access": "Area is along Old 32 Road (FR 2106). Camper accounts report washed-out entrances; this marker does not verify any specific pull-in, parking, or suitability for trailers. Do not drive closed hunter-trail spurs.",
    "warnings": "Fee area. Verify current signs and use legal, durable pull-ins only. No directions to individual pads.",
    "knownRestrictions": "Follow current postings, Forest Service rules and any temporary closures.",
    "ruleSummary": "Forest Order 09-13-25-02 applies; check signs and current closures.",
    "stayLimit": "Forest order: at most 21 days in 28 at the same dispersed location; move at least one road mile to another site. Follow stricter posted limits.",
    "description": "The Forest Service district map shows dispersed camping along Old 32 Road at McCaslin Brook near Lakewood. Campers describe three rustic spots along the brook. The existing marker represents the area only, not any campsite or driveway.",
    "locationPrecision": "Approximate Old 32 roadside camping group, not an exact pad or safe vehicle destination.",
    "popupNote": "Fee area; check posted instructions. This is a non-routing camping area reference.",
    "reviewSummary": "Retained the established 45.28784,-88.475541 group reference; the current USFS Old 32 inventory point is 1.55 km east and not near Old 32 Road, and does not establish a separate site. No duplicate point created.",
    "officialRulesUrl": "https://www.fs.usda.gov/r09/chequamegon-nicolet/alerts/forest-order-09-13-25-02-general-occupancy-and-use-restrictions",
    "officialOwnershipUrl": "https://www.fs.usda.gov/media/242939",
    "motorVehicleSourceUrl": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RoadBasic_01/MapServer/0/61264298",
    "sources": [
      "https://www.fs.usda.gov/media/242939",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/query?where=SITE_ID%3D%2756119%27&outFields=SITE_ID%2CSITE_NAME%2CSITE_TYPE%2CSEASONAL_OPERATIONAL_STATUS%2CFEE_CHARGED%2CFEE_TYPE&returnGeometry=true&f=pjson",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RoadBasic_01/MapServer/0/61264298",
      "https://www.fs.usda.gov/r09/chequamegon-nicolet/alerts/forest-order-09-13-25-02-general-occupancy-and-use-restrictions",
      "https://www.fs.usda.gov/r09/chequamegon-nicolet/conditions",
      "https://thedyrt.com/camping/wisconsin/mccauslin-brook-dispersed-site",
      "https://photos.thedyrt.com/photo/media/mccauslin-brook-dispersed-site_c11e6b1f-3b51-4bbd-b254-f5e1f046234f.jpg",
      "https://www.youtube.com/watch?v=m_uySygmpZQ&t=79s"
    ],
    "lastChecked": "2026-12-18",
    "dataCorrectionFile": "data/supplements/wi-oconto-old32-mccaslin-v23.1.362.js",
    "dataCorrectionVersion": "v23.1.362",
    "dataCorrectionDate": "2026-12-18",
    "userFacingCaution": "This is a fee area; verify posted payment instructions. The reference does not confirm a legal or passable driveway or trailer access."
  });
})();
