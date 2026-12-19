(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const site={
  id:"wi-florence-pine-flowage-wilderness-shores",
  name:"Pine Flowage Wilderness Shores Campgrounds (24 & 34)",
  lat:45.830,lng:-88.255,
  stateCode:"WI",stateName:"Wisconsin",county:"Florence",nearestTown:"Commonwealth",
  layer:"rustic",categoryLabel:"Rustic / Primitive",layerLabel:"Rustic / Primitive",
  owner:"We Energies",ownerLevel:"Utility",
  subtype:"two seasonal rustic campgrounds; six designated campsites",
  markerType:"system",siteGeometryType:"two-group campground reference",
  exactCampsiteLocation:false,nonRoutingReference:true,
  description:"Wisconsin DNR and the operator map identify three designated campsites at north-side area 34 and three at south-side area 24. Toilets at both; the operator map shows drinking water only at 34. Bring water if availability is uncertain. These are paid sites, separate from Pine and Popple Wild Rivers canoe camping.",
  access:"Florence County lists Pine River Road on the north and Pine Backwaters Road on the south. Use the operator map for the correct shore; the marker is not a campsite or turn-by-turn destination. Verify seasonal access and bring water. No off-road vehicle use on operator land.",
  costDisplay:"$15 per site per night, paid on arrival before setup. Check the operator for changes.",
  stayLimit:"15 days per season per recreation area. Typically opens by Memorial Day weekend; closed by September 30.",
  userFacingCaution:"Designated sites only. No island camping. Representative north-shore reference for two campgrounds, not an exact pad or launch.",
  website:"https://www.we-energies.com/environment/wilderness-shores",
  sourceUrl:"https://dnr.wisconsin.gov/topic/lands/pinepopple/recreation/camping",
  officialRulesUrl:"https://www.we-energies.com/environment/wilderness-shores",
  officialMapUrl:"https://www.we-energies.com/environment/pdf/wilderness_shores-complete-area-map.pdf",
  coordinateSourceUrl:"https://maps.campendium.com/us/florence-wi/nature/wilderness-shores-site-34",
  locationPrecision:"Rounded north-side campground directory locator cross-checked against the utility map and county road inventory. Do not route to this reference point.",
  sources:["https://baylakerpc.org/wp-content/uploads/2025/04/Florence-County-HMP-FINAL.pdf#page=91"],
  verificationStatus:"verified-v23.1.389-operator-and-dnr-grouping",
  dataCorrectionVersion:"v23.1.389",lastChecked:"2026-12-19"
};
if(!rows.some(row=>row.id===site.id||row.name===site.name))rows.push(site);
})();
