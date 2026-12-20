(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA?.WI;
if(!rows)return;
const county="https://www.barroncountywi.gov/county-forest";
const rules="https://www.barroncountywi.gov/vertical/sites/%7B55B35465-9825-4C7F-A839-E0EDFC6408E8%7D/uploads/15_yr_Plan_Chap_900__rev_12-9-21.pdf#page=6";
const policy="https://www.barroncountywi.gov/vertical/sites/%7B55B35465-9825-4C7F-A839-E0EDFC6408E8%7D/uploads/15_yr_Plan_Chap_1000_rev12-8-21.pdf#page=42";
const gis="https://dnrmaps.wi.gov/arcgis/rest/services/LF_DML/LF_DNR_PUBLIC_LAND_WTM_Ext/MapServer/0";
const site={
 id:"wi-barron-county-forest-tent-area",name:"Barron County Forest Dispersed Tent Camping (Area Guide)",
 stateCode:"WI",stateName:"Wisconsin",county:"Barron",nearestTown:"Northeastern Barron County",
 lat:45.589,lng:-91.555,layer:"boondocking",categoryLabel:"Boondocking / dispersed",layerLabel:"Boondocking / dispersed",
 owner:"Barron County Forestry",ownerLevel:"County",subtype:"dispersed tent camping",
 markerType:"system",siteGeometryType:"Area / Rule-Area Record",exactCampsiteLocation:false,nonRoutingReference:true,
 description:"The approved county forest plan allows dispersed tent camping on eligible county forest land, except at Pipestone Quarry and other designated no-camping areas. No developed campsites are implied.",
 access:"Bring a tent or comparable shelter. Do not assume a road or trail is open to vehicles, that overnight parking is allowed, or that a pickup-bed, van or camper setup qualifies.",
 season:"The plan limits its camper exception to established forest waysides or parking lots during designated gun deer seasons. Confirm the exact place, dates and posted rules with the county before relying on this exception.",
 userFacingCaution:"Forest orientation only. The marker is not a campsite, parking spot or driving destination. Check county boundaries, access and posted closures before picking a spot.",
 sourceName:"Barron County approved 2021–2035 County Forest Plan §§930.4 and 1010.5, and Wisconsin DNR County Forest ownership.",
 sourceUrl:rules,website:county,officialRulesUrl:rules,coordinateSourceUrl:gis,sources:[county,rules,policy,gis],
 locationPrecision:"Verified interior reference within Wisconsin DNR county forest feature 1680, not an individual campsite.",
 lastChecked:"2026-12-19",dataCorrectionVersion:"v23.1.416"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
