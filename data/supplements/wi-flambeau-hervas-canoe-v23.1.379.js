(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const a=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const r={
  "id": "wi-flambeau-hervas-canoe-camp",
  "name": "Hervas Landing Canoe Camp",
  "stateCode": "WI",
  "stateName": "Wisconsin",
  "county": "Sawyer",
  "nearestTown": "Winter",
  "lat": 45.64189,
  "lng": -90.82277,
  "layer": "boat-backpack",
  "categoryLabel": "Boat / Backpack",
  "subtype": "three designated free canoe-in campsites",
  "owner": "Wisconsin DNR — Flambeau River State Forest",
  "ownerLevel": "State",
  "siteForm": "designated canoe campground group",
  "markerType": "official-canoe-camp-area",
  "exactCampsiteLocation": false,
  "nonRoutingReference": true,
  "description": "Three DNR-designated primitive canoe campsites near river mile 46.4 on the Flambeau. The pin is the camp group, not any of the three individual pads or the separate Hervas Boat Landing. This is one of the 14 camp groups described in the broader Flambeau River listing.",
  "amenities": "DNR lists an accessible toilet and drinking water; confirm seasonal availability before relying on either.",
  "access": "Approach by canoe or kayak. A separate landing is downstream; no drive-in camping, roadside parking or trail access to the camp is implied. Check water levels and local notices before paddling.",
  "costDisplay": "No fee. First come, first served; one night per stay.",
  "sourceUrl": "https://dnr.wisconsin.gov/topic/StateForests/flambeauriver/recreation/camping",
  "website": "https://dnr.wisconsin.gov/topic/StateForests/flambeauriver/recreation/camping",
  "officialMapUrl": "https://dnr.wisconsin.gov/sites/default/files/topic/TimberSales/flambeau_2025_fall_tract5-25_map.pdf",
  "coordinateSourceUrl": "https://dnr.wisconsin.gov/sites/default/files/topic/TimberSales/flambeau_2025_fall_tract5-25_map.pdf",
  "sourceName": "Wisconsin DNR river-camping inventory and georeferenced Tract 5-25 map; Wisconsin Trail Guide FN5",
  "locationPrecision": "Camp-group symbol georeferenced from the Wisconsin DNR map, not a campsite pad or boat landing.",
  "lastChecked": "2026-12-19",
  "verificationStatus": "verified-v23.1.379-canoe-group-geopdf",
  "dataCorrectionVersion": "v23.1.379"
};
if(!a.some(x=>x.id===r.id||x.name===r.name))a.push(r);
})();
