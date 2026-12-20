(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA?.WI;
if(!rows)return;
const parks="https://www.oneidacountywi.gov/departments/fr/parks-campground/";
const permit="https://www.oneidacountywi.gov/wp-content/uploads/Remote-Camping-Permit-1.pdf";
const geoMap="https://www.oneidacountywi.gov/wp-content/uploads/Enterprise-Grouse-Map.pdf";
const campgroundMap="https://www.oneidacountywi.gov/wp-content/uploads/Campground2025.pdf";
const gis="https://dnrmaps.wi.gov/arcgis/rest/services/LF_DML/LF_DNR_PUBLIC_LAND_WTM_Ext/MapServer/0";
const base={stateCode:"WI",stateName:"Wisconsin",county:"Oneida",nearestTown:"Enterprise",owner:"Oneida County Forestry, Land & Recreation",ownerLevel:"County",lastChecked:"2026-12-19",dataCorrectionVersion:"v23.1.412",exactCampsiteLocation:false};
const additions=[
 { ...base,
  id:"wi-oneida-county-forest-dispersed-permit-guide",name:"Oneida County Forest Dispersed Camping (Permit Area Guide)",
  lat:45.50365,lng:-89.35393,layer:"boondocking",categoryLabel:"Boondocking / dispersed",layerLabel:"Boondocking / dispersed",
  markerType:"system",siteGeometryType:"Area / Rule-Area Record",subtype:"location-specific dispersed permit",nonRoutingReference:true,
  description:"Location-specific dispersed camping on eligible Oneida County Forest land. This reference is in the Enterprise block, not at a campsite, campground or legal place to park.",
  permitRequired:"Apply for a permit for each camping unit and display it where readable from outside. The county form asks for location and dates.",
  costDisplay:"$20 per camping unit; online convenience fee may apply.",
  stayLimit:"Up to 14 consecutive days per permit and 28 days annually; occupy your unit each night.",
  access:"Use only legal roads. Stay out of public road rights-of-way and active timber sales, at least ¼ mile from designated county forest campgrounds and 50 ft from water and open recreation trails. No camping in designated parks, recreation areas or boat landings.",
  userFacingCaution:"County forest orientation only; not a campsite, access point or destination for directions. Confirm the parcel, route and permitted camping location.",
  sourceName:"Oneida County permit and Enterprise GeoPDF; Wisconsin DNR county-forest ownership feature 1697.",
  sourceUrl:parks,website:parks,officialRulesUrl:permit,officialMapUrl:geoMap,coordinateSourceUrl:gis,sources:[parks,permit,geoMap,gis],
  locationPrecision:"General reference on county forest land, verified against DNR county forest feature 1697.",
 },
 { ...base,
  id:"wi-oneida-enterprise-campground",name:"Enterprise Campground",
  lat:45.4899,lng:-89.39872,layer:"rustic",categoryLabel:"Rustic / Primitive",layerLabel:"Rustic / Primitive",
  markerType:"system",siteGeometryType:"Campground reference",subtype:"paid rustic drive-in campground",nonRoutingReference:true,
  description:"Oneida County’s 11-site rustic campground. Some sites can be reserved online; the rest are first come, first served. This is not a dispersed site.",
  costDisplay:"$20 per night per site, according to county listing.",
  amenities:"Hand-pump water, restrooms, picnic tables, grills and fire rings. County map marks an accessible site.",
  access:"Drive in via Shingle Mill Road. Follow the county campground map to 5142 Shingle Mill Rd, Pelican Lake, WI 54463. Also accessible via the Enterprise ATV trail where open.",
  season:"County lists a late-May opening or earlier; closes by early December. Confirm exact dates and availability before traveling.",
  sourceName:"Oneida County Parks & Camping and 2025 Enterprise Campground layout / Enterprise GeoPDF.",
  sourceUrl:parks,website:parks,officialMapUrl:campgroundMap,coordinateSourceUrl:geoMap,sources:[parks,campgroundMap,geoMap],
  locationPrecision:"County GeoPDF campground symbol, for campground orientation; use the signed entrance/address, not this marker for directions.",
  userFacingCaution:"Paid campground, not boondocking. No individual pad or exact entrance coordinate is claimed.",
 },
];
for(const site of additions)if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
