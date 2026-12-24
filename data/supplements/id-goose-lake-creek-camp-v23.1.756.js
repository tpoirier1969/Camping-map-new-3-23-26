(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const row={
  "id": "id-next-goose-lake-creek-camp",
  "name": "Goose Creek / Lake Creek Camp — Clearwater",
  "lat": 46.86343099,
  "lng": -115.00364019,
  "stateCode": "ID",
  "stateName": "Idaho",
  "owner": "Nez Perce-Clearwater National Forest",
  "layer": "rustic",
  "categoryLabel": "Rustic campgrounds",
  "subtype": "Named Forest Service primitive campground",
  "cost": "Free",
  "costDisplay": "Agency inventory lists no fee; verify",
  "description": "USFS INFRA inventory CN211354010602 marks existing primitive campground, no fee, capacity10, pack-in/out. Idaho Trails Association documents 2026 overnight car-camp plans near the Goose Creek trailhead. FR250 fire closure affects approach; confirm currently open signed access before travel.",
  "website": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_InfraRecreationSites_01/MapServer/0/query?where=site_cn%3D%27211354010602%27&outFields=*&returnGeometry=true&f=pjson",
  "sourceUrl": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_InfraRecreationSites_01/MapServer/0/query?where=site_cn%3D%27211354010602%27&outFields=*&returnGeometry=true&f=pjson",
  "coordinateSourceUrl": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_InfraRecreationSites_01/MapServer/0/query?where=site_cn%3D%27211354010602%27&outFields=*&returnGeometry=true&f=pjson",
  "officialRulesUrl": "https://inciweb.wildfire.gov/node/331995",
  "sources": [
    "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_InfraRecreationSites_01/MapServer/0/query?where=site_cn%3D%27211354010602%27&outFields=*&returnGeometry=true&f=pjson",
    "https://idahotrailsassociation.org/event/2026-goose-creek/",
    "https://turnoutoverlanding.com/camping/r01-nez-perce-clearwater",
    "https://inciweb.wildfire.gov/node/331995"
  ],
  "access": "Named mapped campground; no guaranteed route, road condition or RV suitability.",
  "legalityStatus": "Agency campground inventory; confirm current road and site restrictions.",
  "userFacingCaution": "Nonrouting campsite reference; check fire closures and posted access.",
  "lastChecked": "2026-12-24",
  "dataCorrectionVersion": "v23.1.756",
  "markerType": "campground_reference",
  "nonRoutingReference": true,
  "exactCampsiteLocation": false,
  "locationPrecision": "Public agency campground reference, not a surveyed pad."
};
if(!state.some(r=>r.id===row.id))state.push(row);
})();
