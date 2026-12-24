(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-grouse-lake-lemhi-frank-church",
    "name": "Grouse Lake (Lemhi County) — wilderness backpack camping area",
    "lat": 44.83152,
    "lng": -114.69239,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "owner": "US Forest Service — Salmon-Challis National Forest",
    "subtype": "Wilderness backpack camping area",
    "cost": "Free / check restrictions",
    "costDisplay": "Free / check restrictions",
    "description": "A documented 2016 long-distance wilderness trek camped at this Grouse Lake near Woodtick Summit and Martin Mountain. Their published GPS trip log independently establishes the location of the overnight. Current USGS maps identify the lake. The report describes heavy wildfire damage and difficult conditions; the area is for experienced wilderness users only. Distinct from Grouse Lake in Idaho County and the Payette Grouse Campground.",
    "website": "https://www.wildernessneed.org/portfolio/idaho-pioneer-boulder-white-clouds-sawthooth-frank-church-wilderness-backpacking-planning/",
    "sourceUrl": "https://www.wildernessneed.org/portfolio/idaho-pioneer-boulder-white-clouds-sawthooth-frank-church-wilderness-backpacking-planning/",
    "coordinateSourceUrl": "https://www.anyplaceamerica.com/directory/id/lemhi-county-16059/lakes/grouse-lake-382749/",
    "officialRulesUrl": "https://www.fs.usda.gov/r04/alerts/northern-and-intermountain-regions-frank-church-river-no-return-wilderness",
    "currentConditionsUrl": "https://www.fs.usda.gov/r04/salmon-challis/alerts",
    "sources": [
      "https://www.wildernessneed.org/portfolio/idaho-pioneer-boulder-white-clouds-sawthooth-frank-church-wilderness-backpacking-planning/",
      "https://www.anyplaceamerica.com/directory/id/lemhi-county-16059/lakes/grouse-lake-382749/",
      "https://wildernessneed.org/wp-content/uploads/ID-Central-Idaho-Trek-2016.kmz",
      "https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/USTopo/PDF/ID/ID_Sleeping_Deer_Mountain_20131115_TM_geo.pdf#page=1",
      "https://www.fs.usda.gov/r04/alerts/northern-and-intermountain-regions-frank-church-river-no-return-wilderness",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0",
      "https://apps.fs.usda.gov/fsgisx02/rest/services/r04/R04_Alerts_And_Closures_01/MapServer/0"
    ],
    "access": "Remote wilderness trail area only; no vehicle route, precise pad, or maintained trail guarantee.",
    "legalityStatus": "Current agency ownership and closure GIS confirm National Forest land and applicable Frank Church Wilderness restrictions. Check current orders, local signage and suitability of camps before travel.",
    "userFacingCaution": "Lake reference only, not a campsite. Avoid fragile shorelines, snags, burn areas, historic sites and active outfitter camps. No potable water guaranteed.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.729",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published lake geographic-feature reference, not actual campsite."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
