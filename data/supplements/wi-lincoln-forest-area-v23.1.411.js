(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA?.WI;
if(!rows)return;
const ordinance="https://www.co.lincoln.wi.us/media/91271#page=5";
const recreation="https://www.co.lincoln.wi.us/media/20326#page=43";
const forestPlan="https://www.co.lincoln.wi.us/media/63066#page=36";
const gis="https://maps.co.lincoln.wi.us/arcgis/rest/services/WebMerc_PLSS_Control_Project/MapServer/7";
const site={
 id:"wi-lincoln-county-forest-dispersed-area",
 name:"Lincoln County Forest Dispersed Camping (Area Guide)",
 stateCode:"WI",stateName:"Wisconsin",county:"Lincoln",nearestTown:"Harrison",
 lat:45.43063,lng:-89.52095,
 layer:"boondocking",categoryLabel:"Boondocking / dispersed",layerLabel:"Boondocking / dispersed",
 owner:"Lincoln County Forestry, Land and Parks",ownerLevel:"County",
 subtype:"free dispersed camping on eligible county forest land",markerType:"system",siteGeometryType:"Area / Rule-Area Record",
 exactCampsiteLocation:false,nonRoutingReference:true,
 description:"Lincoln County allows free recreational camping on eligible County Forest land outside designated campgrounds. Tents, trailers, cars and trucks are allowed where access is lawful. Paid developed sites have separate rules.",
 stayLimit:"Up to 14 days total per calendar year, not 14 days per spot.",
 costDisplay:"Free on eligible undeveloped county forest land.",
 access:"Do not block roads, parking or lake access. Closed roads, trails and fire lanes are off-limits to motor vehicles. The county lists no camping at High, Fox, Moraine, Henson and Kordick lake landings. Check the tract and legal access before setting out.",
 userFacingCaution:"Harrison forest-block orientation only, not a designated campsite, legal parking point or driving destination.",
 sourceName:"Lincoln County ordinance §16.07, county recreation and forest plans, and Lincoln County Forestry GIS.",
 sourceUrl:ordinance,website:forestPlan,officialRulesUrl:ordinance,officialMapUrl:gis,coordinateSourceUrl:gis,
 locationPrecision:"Nonrouting reference inside the Harrison forest-block polygon (feature 8); verify land ownership and openings independently before camping.",
 sources:[ordinance,recreation,forestPlan,gis],
 lastChecked:"2026-12-19",verificationStatus:"verified-county-ordinance-and-gis-area",dataCorrectionVersion:"v23.1.411"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
