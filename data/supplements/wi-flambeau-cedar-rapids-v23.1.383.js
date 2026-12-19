(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const site={
  id:"wi-flambeau-cedar-rapids-canoe-camp",
  name:"Cedar Rapids Canoe Camp",
  stateCode:"WI", stateName:"Wisconsin", county:"Rusk", nearestTown:"Cedar Rapids Township",
  lat:45.63031, lng:-90.85089,
  layer:"boat-backpack", categoryLabel:"Boat / Backpack",
  subtype:"five designated free canoe-in campsites in one group",
  owner:"Wisconsin DNR — Flambeau River State Forest", ownerLevel:"State",
  markerType:"official-canoe-camp-area", siteForm:"designated canoe campground group",
  exactCampsiteLocation:false, nonRoutingReference:true,
  description:"The Wisconsin DNR lists five campsites in the Cedar Rapids canoe-camp area: two developed sites, two group sites (up to 15 campers each), and one more primitive site. The map shows one reference for the group, not the individual sites.",
  access:"Use as a paddle-in camping reference on the right bank near Cedar Rapids. The marker is not a rapids route, take-out, public road, or parking location. Check river conditions and the DNR paddling guide before travel.",
  amenities:"Picnic tables, fire rings and toilets are listed; bring drinking water and toilet paper.",
  costDisplay:"No fee. First come, first served; one night per stay.",
  sourceUrl:"https://dnr.wisconsin.gov/topic/StateForests/flambeauriver/recreation/camping",
  website:"https://dnr.wisconsin.gov/topic/StateForests/flambeauriver/recreation/paddle",
  coordinateSourceUrl:"https://dnr.wisconsin.gov/sites/default/files/topic/TimberSales/flambeau_2025_spring_tract2-25_map.pdf",
  sourceName:"Wisconsin DNR camping inventory and georeferenced Tract 2-25 campsite symbol; Wisconsin Trail Guide FN5 for named bank location.",
  locationPrecision:"The DNR map's right-bank canoe campsite symbol near Cedar Rapids, not an individual tent pad or rapids waypoint.",
  lastChecked:"2026-12-19", verificationStatus:"verified-v23.1.383-dnr-canoe-group-map", dataCorrectionVersion:"v23.1.383"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
