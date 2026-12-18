// Upgrade the existing group only; no new point, pad or route.
(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.WI;
  const record = Array.isArray(wi) && wi.find(site => site.id === "wi-forest-robinson-lake-community-reported-v23114");
  if (!record) return;
  Object.assign(record, {
    "name": "Robinson Lake Dispersed Cluster (Community Reported)",
    "nearestTown": "Town of Alvin / Forest–Vilas county line",
    "layer": "boondocking",
    "categoryLabel": "Boondocking / Dispersed",
    "layerLabel": "Boondocking / Dispersed",
    "pending": false,
    "owner": "USDA Forest Service — Chequamegon-Nicolet National Forest",
    "subtype": "community-reported shore camping cluster",
    "rawCategory": "community-reported dispersed camping group",
    "markerType": "system",
    "siteGeometryType": "Non-routing community group reference",
    "exactCampsiteLocation": false,
    "nonRoutingReference": true,
    "legalityStatus": "Community Reported",
    "verificationStatus": "community-reported-v231360-three-reports-and-federal-mvum",
    "confidence": "Medium",
    "confidenceReason": "Three attributable camper reports, historic DNR two-site corroboration, federal surface ownership and approach roads checked. Final motor spur and exact pads are unverified.",
    "communityReportCount": 3,
    "communityReports": "Three camper accounts (September 2024, September 2026 and October 2026); the recent reports include photos.",
    "cost": "No fee reported by campers; verify current postings.",
    "costDisplay": "No fee reported by campers; verify current postings.",
    "permit": "Check current forest rules and local postings.",
    "stayLimit": "Forest order: at most 21 days in 28 at the same dispersed location; move at least one road mile to another site. Follow stricter posted limits.",
    "access": "From County Road A, FR 2547 connects to FR 2547B. Both are mapped year-round for highway-legal vehicles, but have native surfaces and high-clearance maintenance. Motor access to individual clearings was not verified. Check gates, signs and conditions; don't assume winter passage or towing clearance.",
    "warnings": "Area reference only. Do not drive off designated roads or camp at the boat launch. Dispersed camping is prohibited within a quarter mile of developed recreation sites.",
    "description": "Campers report two dispersed shoreline sites at Robinson Lake near Alvin (Wisconsin DNR lake 591300). This reference is on mapped National Forest land and separate from the launch on the northwest shore. Use only lawful, durable sites. Availability and motor access to a specific campsite are not confirmed.",
    "popupNote": "Non-routing area reference. Check the latest Forest Service alerts and posted rules.",
    "locationPrecision": "Approximate community camping group on federal shore, not a pad, parking spot or vehicle access point.",
    "sourceSummary": "Three camper reports, historic DNR two-site account, USFS ownership parcel 57657, connected USFS MVUM roads and aerial shore-clearing verification.",
    "sourceName": "Camper reports, Wisconsin DNR and USDA Forest Service",
    "website": "https://thedyrt.com/camping/wisconsin/robinson-lake-campsite",
    "sourceUrl": "https://thedyrt.com/camping/wisconsin/robinson-lake-campsite",
    "officialRulesUrl": "https://www.fs.usda.gov/r09/chequamegon-nicolet/alerts/forest-order-09-13-25-02-general-occupancy-and-use-restrictions",
    "sourceForOwnership": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/57657",
    "motorVehicleSourceUrl": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1/22407397",
    "sources": [
      "https://thedyrt.com/camping/wisconsin/robinson-lake-campsite",
      "https://apps.dnr.wi.gov/water/waterDetail.aspx?wbic=591300",
      "https://www.fs.usda.gov/r09/chequamegon-nicolet/alerts/forest-order-09-13-25-02-general-occupancy-and-use-restrictions",
      "https://www.fs.usda.gov/r09/chequamegon-nicolet/alerts",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/57657",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1/22407292",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1/22407397"
    ],
    "lastChecked": "2026-12-18",
    "dataCorrectionFile": "data/supplements/wi-forest-robinson-lake-v23.1.360.js",
    "dataCorrectionVersion": "v23.1.360",
    "dataCorrectionDate": "2026-12-18",
    "userFacingCaution": "Community-reported non-routing group. Check current legal access and postings. Do not camp at the public ramp or drive outside designated routes."
  });
})();
