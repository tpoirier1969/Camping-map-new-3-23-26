(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const site={
  id:"wi-flambeau-camp-41-canoe-camp",
  name:"Camp 41 Canoe Camp",
  stateCode:"WI", stateName:"Wisconsin", county:"Sawyer", nearestTown:"Winter",
  lat:45.6914, lng:-90.8115,
  layer:"boat-backpack", categoryLabel:"Boat / Backpack",
  subtype:"three designated free canoe-in campsites",
  owner:"Wisconsin DNR — Flambeau River State Forest", ownerLevel:"State",
  markerType:"official-canoe-camp-area", siteForm:"designated canoe campground group",
  exactCampsiteLocation:false, nonRoutingReference:true,
  description:"Three designated canoe campsites overlooking the North Fork of the Flambeau River on river left just downstream from Camp 41 Landing, near river mile 52.3. The DNR lists all three as secluded.",
  access:"Paddle in. The camp is on the opposite bank and downstream from the separate launch. This approximate camp-group reference is not a road destination, parking point, landing or rapids waypoint. Check river conditions before travel.",
  amenities:"Pit toilet, picnic tables and fire rings. Bring drinking water.",
  costDisplay:"No fee. First come, first served; one night per stay.",
  sourceUrl:"https://dnr.wisconsin.gov/topic/StateForests/flambeauriver/recreation/camping",
  website:"https://dnr.wisconsin.gov/topic/StateForests/flambeauriver/recreation/paddle",
  coordinateSourceUrl:"https://widnr.widen.net/s/rtsvqc27lz/flambeauriverstateforest_map",
  sourceName:"Wisconsin DNR river camping inventory and forest map, canoe camp symbol 9 versus landing symbol 4; USGS river hydrography; Wisconsin Trail Guide FN4 for bank and mile.",
  locationPrecision:"Approximate campground-group position between the mapped launch and first rapids, on the bank shown by the DNR. Not an individual pad or a navigation waypoint.",
  lastChecked:"2026-12-19", verificationStatus:"verified-v23.1.385-dnr-schematic-canoe-group", dataCorrectionVersion:"v23.1.385"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
