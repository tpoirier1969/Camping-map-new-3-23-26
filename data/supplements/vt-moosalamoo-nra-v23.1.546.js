(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-gmnf-moosalamoo-nra",
    "name": "Moosalamoo National Recreation Area — Primitive Camping Area",
    "lat": 43.908435,
    "lng": -73.034925,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "owner": "US Forest Service — Green Mountain National Forest",
    "subtype": "national recreation area free primitive camping where allowed",
    "cost": "Free",
    "costDisplay": "Free general forest primitive camping; developed facilities are separate.",
    "description": "The Moosalamoo Association camping guide confirms general-forest dispersed camping is free within the national recreation area except posted closures. Federal GIS NRA polygon and ownership checked at interior reference. Developed Moosalamoo and Silver Lake campgrounds mapped separately; no implied road-accessible site.",
    "website": "https://www.moosalamoo.org/camping",
    "sourceUrl": "https://www.moosalamoo.org/camping",
    "coordinateSourceUrl": "https://apps.fs.usda.gov/ArcX/rest/services/EDW/EDW_OtherNationalDesignatedArea_01/MapServer/0/55",
    "sourceForOwnership": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/47573",
    "officialRulesUrl": "https://www.fs.usda.gov/r09/gmfl/alerts/special-orders-and-closures-green-mountain-national-forest",
    "sources": [
      "https://www.moosalamoo.org/camping",
      "https://www.moosalamoo.org/map",
      "https://www.fs.usda.gov/Internet/FSE_MEDIA/stelprdb5318739.pdf#page=1",
      "https://apps.fs.usda.gov/ArcX/rest/services/EDW/EDW_OtherNationalDesignatedArea_01/MapServer/0/55",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/47573",
      "https://www.fs.usda.gov/r09/gmfl/alerts/special-orders-and-closures-green-mountain-national-forest"
    ],
    "access": "Use legal foot access via public routes; no vehicle route or exact camping pad. Existing sites preferred; avoid closed/day-use areas and Silver Lake restricted zone.",
    "legalityStatus": "USFS general-forest permission explicitly stated by NRA association; posted restrictions apply.",
    "userFacingCaution": "Area reference only, not a campsite. Observe 14-day/30-day forest limit and recommended 200-foot separation from roads/trails/water; obey Silver Lake camping restrictions and other current closures.",
    "locationPrecision": "Interior federal NRA polygon reference, not pad or trailhead.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.546",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
