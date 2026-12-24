(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-papoose-campground-seven-devils",
    "name": "Papoose Campground — lower Seven Devils",
    "lat": 45.3906303,
    "lng": -116.41956728,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "US Forest Service — Nez Perce-Clearwater National Forest",
    "layer": "rustic",
    "categoryLabel": "Rustic campground",
    "subtype": "Primitive named campground area",
    "cost": "Unknown",
    "costDisplay": "Confirm fee and current access",
    "description": "Historic USGS/topographic map names Papoose Campground along lower Seven Devils corridor. Aug 2025 firsthand camping report describes a leveled primitive camp area without amenities. Current reference verified USFS ownership; exact site configuration, fee, RV suitability and seasonal roads unconfirmed. Check official restrictions before visiting.",
    "website": "https://thedyrt.com/camping/idaho/papoose-campground",
    "sourceUrl": "https://thedyrt.com/camping/idaho/papoose-campground",
    "coordinateSourceUrl": "https://thedyrt.com/camping/idaho/papoose-campground",
    "officialRulesUrl": "https://www.fs.usda.gov/r01/nezperce-clearwater",
    "sources": [
      "https://thedyrt.com/camping/idaho/papoose-campground",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_BasicOwnership_01/MapServer/0/query?geometry=-116.41956728%2C45.3906303&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=*&returnGeometry=false&f=json",
      "https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/USTopo/PDF/ID/ID_Kessler_Creek_20131204_TM_geo.pdf#page=1",
      "https://www.allstays.com/Campgrounds-details/19308.htm",
      "https://eugenecarsey.com/camp/hellscanyon/heavensgate.html"
    ],
    "access": "Approximate campground vicinity, no route; check road condition and permits with forest manager.",
    "legalityStatus": "Historic named public campground with recent camping report and land ownership verified; current closure status must be checked.",
    "userFacingCaution": "Nonrouting named campground reference, not individual pad; services and fees unconfirmed.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.763",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Community campground reference point on USFS-owned land, not surveyed pad."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
