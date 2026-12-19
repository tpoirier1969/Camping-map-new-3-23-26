(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const site={
  id:"wi-burnett-county-forest-undesignated-permit",
  name:"Burnett County Forest Dispersed Camping (Permit Area Guide)",
  stateCode:"WI", stateName:"Wisconsin", county:"Burnett", nearestTown:"Jackson",
  lat:45.98036, lng:-92.24696,
  layer:"boondocking", categoryLabel:"Boondocking / dispersed", layerLabel:"Boondocking / dispersed",
  owner:"Burnett County Forest & Parks", ownerLevel:"County",
  subtype:"undesignated dispersed camping with paid county permit",
  markerType:"system", siteGeometryType:"Area / Rule-Area Record",
  exactCampsiteLocation:false, nonRoutingReference:true,
  description:"Permit-based primitive camping on eligible county forest land. The map reference is in forest land in Jackson Township, section 5. This is not a campsite or access point. Use the county's township maps to choose your own tract and check for closed areas before buying a location-specific permit.",
  access:"No road approach, overnight parking or drive-in pad verified. Stay off trails, parks, landings, active timber sales and posted exclusions. Stay at least 50 feet from water, 200 feet from state or county roads, and one-quarter mile from another valid permit unless the county authorizes otherwise. Within 412 feet of the Namekagon or St. Croix, use only jointly designated riverway sites.",
  permitRequired:"Paid county permit for the specific township, section and dates; visibly display the signed permit with its receipt.",
  costDisplay:"Paid permit required; confirm the current fee on the county permit page. Campers up to 25 feet.",
  stayLimit:"1–10 consecutive days; shelter must be occupied daily. Up to three shelters and ten people per permit.",
  userFacingCaution:"Forest reference only. No campsite, public vehicle approach or blanket camping permission implied.",
  sourceName:"Burnett County Forest & Parks: camping regulations, online permit and georeferenced Jackson T40N R15W county forest map.",
  sourceUrl:"https://www.burnettcountywi.gov/137/Camping",
  website:"https://www.burnettcountywi.gov/1137/Online-Camping-Permit",
  officialRulesUrl:"https://www.burnettcountywi.gov/DocumentCenter/View/6591",
  officialMapUrl:"https://www.burnettcountywi.gov/1138/CFL-Maps",
  coordinateSourceUrl:"https://www.burnettcountywi.gov/DocumentCenter/View/7666/JACKSON",
  locationPrecision:"Representative interior point on green county forest land in Jackson section 5, outside mapped red exclusions. Do not route to it.",
  lastChecked:"2026-12-19", verificationStatus:"verified-v23.1.387-county-permit-and-mapped-forest", dataCorrectionVersion:"v23.1.387"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
if(Array.isArray(window.CAMPING_LEADS)){
  const lead=window.CAMPING_LEADS.find(x=>x.id==="wi-lead-burnett-county-undesignated-camping");
  if(lead)Object.assign(lead,{status:"area_guide_live_geometry_followup",relatedActiveOrPendingRecord:site.id,lastCheckedVersion:"v23.1.387",blocker:"A nonrouting permit-area guide is live. Exact countywide eligible boundaries and exclusions have not been converted to a map overlay."});
}
})();
