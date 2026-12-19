(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const added=[
  {id:"wi-pierce-kinnickinnic-delta-overnight-mooring",name:"Kinnickinnic Delta Overnight Boat Mooring",
   county:"Pierce",nearestTown:"River Falls",lat:44.832336,lng:-92.764904,
   layer:"boat-backpack",categoryLabel:"Boat / Backpack",owner:"Wisconsin DNR",ownerLevel:"State",
   subtype:"paid sleep-aboard mooring area",markerType:"area-rule-record",siteGeometryType:"Area / Rule-Area Record",
   exactCampsiteLocation:false,nonRoutingReference:true,
   description:"Registered boats can moor overnight on the delta beach or water and sleep aboard. This is not shore-tent, vehicle or RV camping.",
   access:"Approach by water on the St. Croix River. The point is a delta orientation reference only; no public vehicle access to the beach or exact berth is implied. Follow postings and check river levels and weather.",
   amenities:"Provide your own toilet facility and sleep aboard; generators are prohibited throughout the mooring area. Offshore boats must have a toilet and holding tank.",
   permitRequired:"Book a DNR overnight-mooring permit and register before staying.",
   costDisplay:"Paid; confirm the current rate for your boat at booking.",
   sourceUrl:"https://dnr.wisconsin.gov/topic/parks/kinnickinnic/recreation",
   website:"https://wisconsin.goingtocamp.com/",
   officialRulesUrl:"https://www.law.cornell.edu/regulations/wisconsin/Wis-Admin-Code-SS-NR-45-13",
   coordinateSourceUrl:"https://rrt5.org/Portals/0/PDFs/NPS_RSP_Tables.pdf",
   locationPrecision:"National Park Service response table 6a, mapped delta beach orientation, not a berth, ramp or vehicle destination."},
  {id:"wi-dunn-myran-park-campground",name:"Myran Park & Campground (Myron Park)",
   county:"Dunn",nearestTown:"Sand Creek",lat:45.19265,lng:-91.7044,
   layer:"modern",categoryLabel:"Modern",owner:"Town of Sand Creek",ownerLevel:"Municipal",
   subtype:"developed town campground",markerType:"municipal-campground-reference",exactCampsiteLocation:false,nonRoutingReference:true,
   description:"Town campground on the Red Cedar River with tent and trailer camping, electric hookups listed by state tourism, and two group-camping areas. This is not dispersed camping.",
   access:"Published campground address: E8904 County Road I, Chetek. Use the campground address and signs rather than the park reference marker. The small-craft landing is not itself a campsite.",
   amenities:"Showers, flush toilets, Wi-Fi and a dump station for guests. Confirm hookups and dimensions for the selected site.",
   cost:"$30/night",costDisplay:"Dunn County lists $30/night; confirm at booking.",
   sourceUrl:"https://dunncountywi.gov/myranpark",website:"https://www.campspot.com/book/myran-park",
   amenitySourceUrl:"https://www.travelwisconsin.com/stay/campgrounds-rv-parks/myran-park-campground",
   officialRulesUrl:"https://dunncountywi.gov/myranpark",
   coordinateSourceUrl:"https://mapcarta.com/22873884",
   locationPrecision:"Named park reference, not the entrance or a campsite."}
];
for(const site of added){
  if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push({
    stateCode:"WI",stateName:"Wisconsin",...site,lastChecked:"2026-12-19",
    verificationStatus:"verified-v23.1.403-owner-rules-area-reference",dataCorrectionVersion:"v23.1.403"
  });
}
const old=rows.find(row=>row.id==="wi-dunnville-wa-chippewa-sandbar-area-v23113");
if(old)Object.assign(old,{
  name:"Lower Chippewa River Sandbar Camping (Dunnville Area Guide)",
  county:"Dunn / Pepin / Buffalo",owner:"Wisconsin DNR",nonRoutingReference:true,
  sourceName:"Wisconsin DNR Lower Chippewa River State Natural Area and Dunnville Wildlife Area",
  sourceUrl:"https://dnr.wisconsin.gov/topic/statenaturalareas/LowerChippewaRiver",
  website:"https://dnr.wisconsin.gov/topic/Lands/WildlifeAreas/dunnville",
  officialRulesUrl:"https://dnr.wisconsin.gov/topic/statenaturalareas/LowerChippewaRiver",
  permitRequired:"No permit required for this state-owned sandbar exception.",
  cost:"Free",costDisplay:"Free, no permit required.",
  stayLimit:"Up to three days.",
  description:"Paddle-in camping is allowed on eligible state-owned sandbars from County Highway H in Dunn County downstream to the Mississippi River. The north shore between Dunnville Road and the mouth of the Red Cedar River is excluded.",
  access:"Choose a legal public water-access point and check current levels, ownership and postings. Sandbars may be submerged or move. This marker is not a campsite, land access point or parking recommendation.",
  userFacingCaution:"No camping on private bars, off the eligible state-owned sandbars, or in the excluded north-shore reach. Do not camp in parking or launch areas.",
  locationPrecision:"Existing Dunnville-area orientation point; not a campsite or boundary.",
  reviewSummary:"Checked official river-wide exception, time limit and north-shore exclusion; linked DNR guides.",
  lastChecked:"2026-12-19",verificationStatus:"verified-v23.1.403-dnr-river-rule",dataCorrectionVersion:"v23.1.403"
});
})();
