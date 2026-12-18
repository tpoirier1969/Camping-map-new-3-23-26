// Himley Lake camping area, USFS site 56117. Keep separate from the DNR boat landing and unverified individual sites.
(function () {
  'use strict';
  window.CAMPING_STATE_DATA = window.CAMPING_STATE_DATA || {};
  const wi = window.CAMPING_STATE_DATA.WI = window.CAMPING_STATE_DATA.WI || [];
  const record = {
    "id": "wi-cnf-himley-lake-dispersed-camping-area-v231359",
    "name": "Himley Lake Dispersed Camping Area (Group Reference)",
    "lat": 45.457086,
    "lng": -88.749682,
    "stateCode": "WI",
    "stateName": "Wisconsin",
    "county": "Forest",
    "nearestTown": "Wabeno / Town of Freedom",
    "layer": "rustic",
    "subtype": "fee-required dispersed camping area",
    "categoryLabel": "Rustic / Primitive",
    "owner": "USDA Forest Service — Chequamegon-Nicolet National Forest",
    "ownerLevel": "Federal",
    "markerType": "system",
    "exactCampsiteLocation": false,
    "nonRoutingReference": true,
    "description": "Forest Service camping area on Himley Lake. The December 2026 agency inventory lists it as open with a fee. This is a general reference for the camping area, not an individual site, boat launch, or parking point. Do not camp at the launch.",
    "access": "FR 2860 via Richardson Lake Road is mapped open to highway-legal vehicles year-round. The Forest Service classifies it as a high-clearance road; part is native surface. Check posted closures, conditions and turnarounds, especially before towing. Do not use the nearby ATV trail as a road.",
    "costDisplay": "Camping fee listed by USFS; current amount not published in the campground inventory. Check posted fee before staying.",
    "sourceName": "USDA Forest Service camping inventory (site 56117), Himley Lake map and Motor Vehicle Use Map",
    "website": "https://www.fs.usda.gov/media/242803",
    "sourceUrl": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/5105207",
    "coordinateSourceUrl": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/5105207?f=pjson",
    "motorVehicleSourceUrl": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1",
    "feeSourceUrl": "https://www.fs.usda.gov/media/244329#page=10",
    "locationPrecision": "Official camping-area point is for orientation only; about 32 m from the separate launch, not an exact pad.",
    "lastChecked": "2026-12-18",
    "verificationStatus": "verified-v23.1.359-official-primitive-group-and-road-approach",
    "dataCorrectionVersion": "v23.1.359"
  };
  if (!wi.some(site => site.id === record.id || site.name === record.name)) wi.push(record);
})();
