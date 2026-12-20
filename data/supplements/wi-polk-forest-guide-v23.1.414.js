(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA?.WI;
if(!rows)return;
const rules="https://cms5.revize.com/revize/polk/Document%20_Center/Divisions%20and%20Departments/Environmental%20Services%20Division/Forestry/Land%20Use%20Plan/PlanForestCompLandUse900Recreation.pdf#page=5";
const county="https://www.polkcountywi.gov/forestry";
const maps="https://cms5.revize.com/revize/polk/Document%20_Center/Divisions%20and%20Departments/Public%20Safety_Public%20Works/Parks%20%26%20Trails/MasterPlans/ComprehensiveTrailNetwork/PlanPolkCountyComprehensiveTrailNetwork.pdf#page=17";
const gis="https://dnrmaps.wi.gov/arcgis/rest/services/LF_DML/LF_DNR_PUBLIC_LAND_WTM_Ext/MapServer/0";
const site={
 id:"wi-polk-county-forest-dispersed-area",name:"Polk County Forest Dispersed Camping (Area Guide)",
 stateCode:"WI",stateName:"Wisconsin",county:"Polk",nearestTown:"Northeastern Polk County",
 lat:45.61848,lng:-92.24509,layer:"boondocking",categoryLabel:"Boondocking / dispersed",layerLabel:"Boondocking / dispersed",
 owner:"Polk County Forestry",ownerLevel:"County",subtype:"dispersed camping with prior county permission",
 markerType:"system",siteGeometryType:"Area / Rule-Area Record",exactCampsiteLocation:false,nonRoutingReference:true,
 description:"Polk County’s forest plan allows seasonal dispersed camping on eligible county forest land with prior Forestry approval. The marker is for orientation only.",
 permitRequired:"Contact Polk County Forestry by phone or email and obtain permission before camping. Confirm your selected location with the county.",
 costDisplay:"No camping fee for eligible dispersed use under the county’s published rules; confirm current terms with Forestry.",
 stayLimit:"Up to 14 days; county ordinance material specifies 14 days total in a calendar year.",
 season:"April 1 through December 1 per the county forest plan. Confirm dates and closures with Forestry.",
 access:"No overnight camping at county parks, boat landings or recreation trailheads. The plan excludes mobile campers within 200 ft of state, county or town roads. Never obstruct roads, trails or firebreaks. No confirmed parking or vehicle approach at this reference.",
 userFacingCaution:"County forest orientation only, not a campsite or driving destination. Not the neighboring DNR wildlife area or state park. Use county permission and current access maps.",
 sourceName:"Polk County Forest Comprehensive Land Use Plan §930.4, county trail map and DNR County Forests ownership.",
 sourceUrl:rules,website:county,officialRulesUrl:rules,officialMapUrl:maps,coordinateSourceUrl:gis,sources:[rules,county,maps,gis],
 locationPrecision:"Approximate interior point within the county forest ownership feature 1698; no individual campsite claimed.",
 lastChecked:"2026-12-19",dataCorrectionVersion:"v23.1.414"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
