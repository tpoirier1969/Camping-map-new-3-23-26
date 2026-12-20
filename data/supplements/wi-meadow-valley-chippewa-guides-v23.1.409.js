(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA?.WI;
if(!rows)return;
const meadow="https://dnr.wisconsin.gov/topic/Lands/WildlifeAreas/meadowvalley";
const meadowMap="https://widnr.widen.net/s/rfqpcrjjvg/meadowvalleywa_campground";
const dnrLand="https://dnrmaps.wi.gov/arcgis/rest/services/LF_DML/LF_DNR_Managed_Lands_Dissolved_WTM_Ext/MapServer/0";
const chippewa="https://www.chippewacountywi.gov/337/Forest-Trails";
const chippewaRules="https://www.chippewacountywi.gov/DocumentCenter/View/142/Chapter-16---County-Forest-Lands-PDF#page=4";
const changes=[
 ["wi-meadow-valley-wa-primitive-area-v23113",{
   lat:44.1545,lng:-90.2805,nearestTown:"Between Babcock and Necedah",
   coordinateSource:"Approximate reference within DNR-managed Meadow Valley Wildlife Area, verified against Wisconsin DNR Managed Lands record 1336032.",
   coordinateSourceUrl:dnrLand, sourceUrl:meadow, website:meadowMap, officialRulesUrl:meadow, sources:[meadow,meadowMap,dnrLand],
   description:"Nine designated primitive camping areas. Camping is free during the fall window (September 1–December 31) and the spring turkey seasons only. Use the DNR camping map to find the designated areas.",
   access:"Interior access roads and dikes are closed to motor vehicles. Use only legal approaches to the designated camping areas; use the DNR map and obey signs. No vehicle approach or parking is identified by this marker.",
   permitRequired:"Self-register at designated camping areas.",
   cost:"Free in season",costDisplay:"Free at designated camping areas during the open seasons.",
   amenities:"Some areas have pit toilets. Bring water and pack out garbage.",
   userFacingCaution:"Area reference only; not a pad, parking space or driving destination. Meadow Valley rules do not apply to neighboring Necedah National Wildlife Refuge."
 }],
 ["wi-chippewa-county-forest-camping-area-v23113",{
   sourceUrl:chippewa,website:chippewa,officialRulesUrl:chippewaRules,
   officialMapUrl:"https://www.arcgis.com/home/item.html?id=a6ee245eb85a4caa9c540c30fdbc5ecd",
   sources:[chippewa,chippewaRules,"https://www.arcgis.com/home/item.html?id=a6ee245eb85a4caa9c540c30fdbc5ecd","https://www.iceagetrail.org/wp-content/uploads/Cornell_Itinerary_withMaps.pdf"],
   cost:"Free on eligible county forest land",costDisplay:"Free on eligible forest land; developed campgrounds may charge.",
   stayLimit:"Up to 14 days. Leave the county forest for at least 24 hours after a full stay before setting up elsewhere. An unattended camp may be treated as abandoned after 48 hours.",
   description:"The county allows free overnight camping on eligible county forest land, including tents, trailers and vehicles where legally accessible. Posted no-camping areas and developed campgrounds are excluded.",
   access:"Use the official county parcel boundaries and road maps. Some roads in the Ruby section allow vehicles only when the ground is frozen. Follow closures and signs, and respect private land. For hike-in access, the Ice Age Trail Alliance maps eligible county-forest parcels along Harwood Lakes and Firth Lake segments. Use Deer Fly Trail parking for Harwood Lakes or the 250th Avenue parking area for Firth Lake, then hike to eligible parcels shown on the Alliance map. Neither trailhead is a campsite, and overnight parking is not verified.",
   userFacingCaution:"Area guide, not a campsite or driving destination. No exact vehicle approach or parking spot is verified at this marker."
 }]
];
for (const [id,patch] of changes) {
 const row=rows.find(r=>r.id===id);
 if(row)Object.assign(row,patch,{
   nonRoutingReference:true,exactCampsiteLocation:false,
   locationPrecision:"General orientation only. Use the manager’s map for access and camping limits.",
   lastChecked:"2026-12-19",dataCorrectionDate:"2026-12-19",dataCorrectionVersion:id==="wi-chippewa-county-forest-camping-area-v23113"?"v23.1.421":"v23.1.409"
 });
}
})();
