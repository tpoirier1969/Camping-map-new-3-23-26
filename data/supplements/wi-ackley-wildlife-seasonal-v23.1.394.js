(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const property="https://dnr.wisconsin.gov/topic/Lands/WildlifeAreas/ackley.html";
const map="https://embed.widencdn.net/download/widnr/qj2lmjcxrj/7010ackley.pdf?u=pn30yy";
const detail="https://p.widencdn.net/u171cm/ackley_secondary";
const site={
  id:"wi-ackley-wildlife-area-seasonal-camping",
  name:"Ackley Wildlife Area — Seasonal Rustic Camping",
  stateCode:"WI", stateName:"Wisconsin", county:"Langlade", nearestTown:"Antigo",
  lat:45.144, lng:-89.406,
  layer:"boondocking", categoryLabel:"Boondocking / Dispersed",
  subtype:"seasonal rustic pull-ins; general area reference",
  owner:"Wisconsin DNR — Ackley Wildlife Area", ownerLevel:"State",
  siteGeometryType:"Non-routing seasonal camping area reference",
  exactCampsiteLocation:false, nonRoutingReference:true,
  description:"Wisconsin DNR lists seasonal rustic pull-in camping without amenities at Ackley Wildlife Area. Use only places posted or otherwise identified for camping. The property map is not permission to camp anywhere within the wildlife area.",
  access:"State Highway 64 traverses the property. The DNR maps mark parking and walking access, not overnight pull-in locations. Do not treat a day-use lot, trail or this area marker as a campsite or RV route.",
  season:"Seasonal; exact dates are not listed on the DNR property page. Check current postings and the property office before travel.",
  costDisplay:"Fee and permit requirements not confirmed. Check before travel.",
  amenities:"None stated. Bring water and pack out waste.",
  userFacingCaution:"Area guide only. Exact overnight locations, season dates and clearance are unverified.",
  sourceName:"Wisconsin DNR Ackley property page and official georeferenced property map",
  sourceUrl:property, website:property, coordinateSourceUrl:map,
  locationPrecision:"Rounded point within illustrated DNR land south of Highway 64; not a campsite or parking lot.",
  sources:[property,map,detail],
  lastChecked:"2026-12-19", verificationStatus:"verified-dnr-seasonal-camping-area-only", dataCorrectionVersion:"v23.1.394"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
