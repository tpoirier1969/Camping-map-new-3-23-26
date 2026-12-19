// Restore the existing Eau Claire forest permit guide; this is not a new site.
(function(){
'use strict';
const id="wi-eau-claire-county-forest-camping-area-v23113";
const rows=window.CAMPING_STATE_DATA?.WI;
const site=Array.isArray(rows)&&rows.find(r=>r.id===id);
if(!site)return;
Object.assign(site,{
  name:"Eau Claire County Forest Dispersed Camping (Permit Area Guide)",
  lat:44.717874, lng:-91.030946,
  layer:"boondocking", categoryLabel:"Boondocking / dispersed", layerLabel:"Boondocking / dispersed", pending:false,
  markerType:"system", siteGeometryType:"Area / Rule-Area Record",
  nonRoutingReference:true, exactCampsiteLocation:false,
  subtype:"seasonal county forest dispersed camping with paid permit",
  rawCategory:"paid permit dispersed camping area guide",
  legalityStatus:"Seasonal camping permitted subject to county rules",
  verificationStatus:"verified-v23.1.382-county-code-and-permit",
  season:"September 16 through April 30 under the general county rule; closed May 1 through September 15.",
  permitRequired:"Paid county forest camping permit required before camping; follow the county's display requirements.",
  cost:"$5 per night or $40 for up to 14 consecutive nights.",
  costDisplay:"$5 per night or $40 for up to 14 consecutive nights. One additional $40 permit for up to 14 nights may be available during the fall extension window ending December 15.",
  stayLimit:"Up to 14 consecutive nights per permit. The county requires at least three nights away after the allowed stay before returning.",
  description:"Seasonal dispersed camping on eligible Eau Claire County Forest land with a paid permit. A reference for one part of the forest, not an established campsite, campground, parking point, or year-round authorization. Coon Fork and Harstad campgrounds have separate rules.",
  access:"Use the county ownership map and verify legal public access and posted restrictions at your chosen location. The broader forest includes private inholdings; keep off gated, beamed, or posted routes. No drive-in campsite or overnight parking location is verified by this entry.",
  userFacingCaution:"Representative forest reference only. No campsite, road access, or blanket camping permission implied.",
  locationPrecision:"Representative interior point in the largest mapped WDNR County Forest polygon, ObjectID 1686; no routing or campsite coordinate.",
  coordinateSource:"Wisconsin DNR County Forests polygon, ObjectID 1686 / property code 1800.",
  sourceName:"Eau Claire County Code §16.30.520(A), county camping permits, and Wisconsin DNR County Forests",
  website:"https://www.eccountyparks.com/parks/passes-and-permits/county_forest_camping_permit/",
  sourceUrl:"https://www.eccountyparks.com/parks/passes-and-permits/county_forest_camping_permit/county_forest_camping_permit/",
  officialRulesUrl:"https://cms2.revize.com/revize/eauclairecountywi/Documents/Government/Transparency/County%20Code/TITLE%2016.pdf?t=202606011050260#page=21",
  coordinateSourceUrl:"https://dnrmaps.wi.gov/arcgis/rest/services/LF_DML/LF_DNR_PUBLIC_LAND_WTM_Ext/MapServer/0/1686",
  officialMapUrl:"https://cms2.revize.com/revize/eauclairecountywi/Documents/Departments/Infrastructure/Parks%20Forest/County%20Forest/2021%202036%20County%20Forest%20Land%20Use%20Plan/Chapter%201000.pdf?t=202509150958120#page=4",
  lastChecked:"2026-12-19", dataCorrectionVersion:"v23.1.382",
  dataCorrectionFile:"data/supplements/wi-eau-claire-forest-permit-v23.1.382.js", dataCorrectionDate:"2026-12-19",
  reviewSummary:"County permit product and current code recovered. Retain only area-level guidance; named sites and public vehicle routes were not established."
});
if(Array.isArray(window.CAMPING_LEADS))window.CAMPING_LEADS=window.CAMPING_LEADS.filter(x=>x.id!=="wi-lead-eau-claire-county-forest-current-camping-authority");
})();
