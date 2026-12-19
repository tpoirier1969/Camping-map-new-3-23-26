(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const site={
  id:"wi-buffalo-mississippi-refuge-pool4-island-camping",
  name:"Upper Mississippi River Refuge Island Camping (Buffalo County / Pool 4)",
  county:"Buffalo",nearestTown:"Nelson",stateCode:"WI",stateName:"Wisconsin",lat:44.41163,lng:-92.04906,
  layer:"boat-backpack",categoryLabel:"Boat / Backpack",owner:"U.S. Fish & Wildlife Service",ownerLevel:"Federal",
  subtype:"boat-in dispersed island camping",markerType:"area-rule-record",siteGeometryType:"Area / Rule-Area Record",
  exactCampsiteLocation:false,nonRoutingReference:true,
  description:"Free, undesignated primitive camping is allowed on eligible refuge islands unless posted otherwise. This is a Pool 4 area guide, not permission to camp throughout the bottoms or on the adjoining shore.",
  access:"Water approach only. Use official pool maps to distinguish refuge islands and posted closed areas. Check river levels and closures. This reference does not mark a campsite, landing, parking area or driving destination.",
  amenities:"No designated pads, potable water or toilets; pack out waste. No camping within 200 feet of refuge facilities, including ramps, roads and trails.",
  cost:"Free",costDisplay:"Free on qualifying refuge islands.",
  stayLimit:"Up to 14 days at one refuge site in any 30 days; occupy daily and move at least a half mile after 14 days.",
  userFacingCaution:"During waterfowl hunting seasons, no camping in posted closed or no-hunting zones or at sites not visible from the main commercial navigation channel. Respect all other posted restrictions.",
  sourceUrl:"https://www.fws.gov/refuge/upper-mississippi-river/visit-us/activities/camping",
  website:"https://www.fws.gov/locations/upper-mississippi-river-national-wildlife-and-fish-refuge/pool-maps",
  officialRulesUrl:"https://www.fws.gov/locations/upper-mississippi-river-national-wildlife-and-fish-refuge/rules-and-policies",
  coordinateSourceUrl:"https://www.topoquest.com/place/wisconsin/park/nelson-trevino-bottoms-state-natural-area/2061655",
  locationPrecision:"Nelson-Trevino Bottoms USGS-named-feature reference, not a campsite or a boundary.",
  lastChecked:"2026-12-19", verificationStatus:"verified-v23.1.404-federal-rule-area-reference",dataCorrectionVersion:"v23.1.404"
};
if(!rows.some(row=>row.id===site.id||row.name===site.name))rows.push(site);
})();
