(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const rules="https://embed.widencdn.net/download/widnr/xkzjbogzzb/woodborocamp.pdf?u=7vkdxn";
const map="https://widnr.widen.net/s/zwbrqgh5jw/woodboro-map-2024";
const property="https://dnr.wisconsin.gov/topic/Lands/WildlifeAreas/woodboro";
const site={
  id:"wi-woodboro-lakes-wildlife-four-designated-campsites",
  name:"Woodboro Lakes Wildlife Area — Seasonal Dispersed Camping",
  stateCode:"WI", stateName:"Wisconsin", county:"Oneida", nearestTown:"Woodboro / Rhinelander",
  lat:45.644, lng:-89.671,
  layer:"boondocking", categoryLabel:"Boondocking / Dispersed",
  subtype:"four designated seasonal campsites, one area reference",
  owner:"Wisconsin DNR — Woodboro Lakes Wildlife Area", ownerLevel:"State",
  siteGeometryType:"Non-routing designated camping area reference",
  exactCampsiteLocation:false, nonRoutingReference:true,
  description:"The main Woodboro Lakes unit has four designated primitive campsites, numbered on the official DNR map. Camp only at those marked sites, not anywhere else in the wildlife area. First come, first served.",
  access:"Use the DNR map to locate sites and distinguish main roads, ATV routes, walking trails and gates. Main-road vehicle travel does not guarantee vehicle or trailer access to any campsite. Roads are not plowed or serviced for camping. Never block gates.",
  permitRequired:"Fill out the free permit at the parking lot just south of County Highway K and leave it in the ticket box.",
  season:"September 1 through December 31.",
  stayLimit:"10 consecutive days across the wildlife area.",
  costDisplay:"Free permit. First come, first served.",
  amenities:"No drinking water or restrooms. Pack out trash; use only dead and down wood.",
  userFacingCaution:"General area reference only, not a campsite, parking location or driving destination.",
  sourceName:"Wisconsin DNR property page, camping rules and numbered site map",
  sourceUrl:property, website:property, officialRulesUrl:rules, coordinateSourceUrl:property,
  locationPrecision:"Rounded orientation near the northern part of the main unit, based on the official property page. Use the numbered site map, not this point, to find campsites.",
  sources:[property,rules,map],
  lastChecked:"2026-12-19", verificationStatus:"verified-four-designated-sites-dnr", dataCorrectionVersion:"v23.1.393"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
