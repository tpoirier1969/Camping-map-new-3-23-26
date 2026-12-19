(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const site={
  id:"wi-flambeau-wannigan-canoe-camp",
  name:"Wannigan Group Camp",
  stateCode:"WI", stateName:"Wisconsin", county:"Sawyer", nearestTown:"Winter",
  lat:45.6685, lng:-90.8126,
  layer:"boat-backpack", categoryLabel:"Boat / Backpack",
  subtype:"one designated free canoe-in group site",
  owner:"Wisconsin DNR — Flambeau River State Forest", ownerLevel:"State",
  markerType:"official-canoe-camp-area", siteForm:"designated canoe campground group",
  exactCampsiteLocation:false, nonRoutingReference:true,
  description:"One designated canoe-in group campsite on river right just above the second pitch of Wannigan Rapids, about river mile 50.7. The DNR describes the front as rocky and the tenting area farther back as secluded without a river view.",
  access:"Paddle in. This map-derived reference is not a take-out, safe rapids route, road approach or parking location. Use current DNR information and scout conditions before travel.",
  amenities:"Pit toilet, picnic tables, benches, fire rings and a canoe rack. Bring drinking water.",
  costDisplay:"No fee. First come, first served; one night per stay.",
  sourceUrl:"https://dnr.wisconsin.gov/topic/StateForests/flambeauriver/recreation/camping",
  website:"https://dnr.wisconsin.gov/topic/StateForests/flambeauriver/recreation/paddle",
  coordinateSourceUrl:"https://widnr.widen.net/s/rtsvqc27lz/flambeauriverstateforest_map",
  sourceName:"Wisconsin DNR camping inventory and official forest map, canoe camp symbol 10; Wisconsin Trail Guide FN5 for upstream bank and mile; USGS hydrography for river corridor.",
  locationPrecision:"Approximate group-camp reference, accurate to the river reach rather than an exact landing or tent pad. Do not route to it.",
  lastChecked:"2026-12-19", verificationStatus:"verified-v23.1.386-dnr-schematic-canoe-group", dataCorrectionVersion:"v23.1.386"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
