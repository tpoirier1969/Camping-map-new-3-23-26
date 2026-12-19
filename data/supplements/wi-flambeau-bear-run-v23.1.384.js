(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const site={
  id:"wi-flambeau-bear-run-canoe-camp",
  name:"Bear Run Canoe Camp",
  stateCode:"WI", stateName:"Wisconsin", county:"Sawyer", nearestTown:"Winter",
  lat:45.6445, lng:-90.814,
  layer:"boat-backpack", categoryLabel:"Boat / Backpack",
  subtype:"two designated free canoe-in campsites",
  owner:"Wisconsin DNR — Flambeau River State Forest", ownerLevel:"State",
  markerType:"official-canoe-camp-area", siteForm:"designated canoe campground group",
  exactCampsiteLocation:false, nonRoutingReference:true,
  description:"Two designated canoe campsites on the left bank of the Flambeau River, below Forks Camp and above Hervas Landing near mile 47. The DNR describes them as 30–40 feet apart with no vegetation screen.",
  access:"Paddle in; use the DNR river map and look for the designated camp on the left bank after the right bend. This approximate group marker is not a landing, rapids waypoint, road approach or parking location. Check river conditions before travel.",
  amenities:"Pit toilet, picnic tables and fire rings. Bring drinking water.",
  costDisplay:"No fee. First come, first served; one night per stay.",
  sourceUrl:"https://dnr.wisconsin.gov/topic/StateForests/flambeauriver/recreation/camping",
  website:"https://dnr.wisconsin.gov/topic/StateForests/flambeauriver/recreation/paddle",
  coordinateSourceUrl:"https://widnr.widen.net/s/rtsvqc27lz/flambeauriverstateforest_map",
  sourceName:"Wisconsin DNR camping inventory and official forest map, camp symbol 12; USGS National Hydrography Dataset for the matching bend; Wisconsin Trail Guide FN4 for bank and mile.",
  locationPrecision:"Approximate camp-group reference transferred from the DNR schematic to the matching river bend between Forks and Hervas. Not an individual site or navigable waypoint.",
  lastChecked:"2026-12-19", verificationStatus:"verified-v23.1.384-dnr-schematic-canoe-group", dataCorrectionVersion:"v23.1.384"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
