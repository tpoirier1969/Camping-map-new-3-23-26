(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA?.WI;
if(!rows)return;
const county="https://www.barroncountywi.gov/index.asp?DE=D8E52876-07B7-4C07-9A9D-A1BEF2535317&SEC=C1ABA41F-7D83-41C8-B091-D01BA34F80DF&Type=B_BASIC";
const annual="https://www.co.barron.wi.us/Meeting_Docs/202501134707354.pdf#page=33";
const map="https://www.co.barron.wi.us/misc%20docs/maps/BearLake_aerial.pdf";
const gis="https://dnrmaps.wi.gov/arcgis/rest/services/LF_DML/LF_DNR_PUBLIC_LAND_WTM_Ext/MapServer/0";
const site={
 id:"wi-barron-narrow-gauge-horse-camp-area",name:"Narrow Gauge Primitive Horse Camping (Area Guide)",
 stateCode:"WI",stateName:"Wisconsin",county:"Barron",nearestTown:"Haugen",
 lat:45.616,lng:-91.885,layer:"rustic",categoryLabel:"Rustic / Primitive",layerLabel:"Rustic / Primitive",
 owner:"Barron County Forestry",ownerLevel:"County",subtype:"Equestrian primitive camping",
 markerType:"system",siteGeometryType:"Area / Rule-Area Record",exactCampsiteLocation:false,nonRoutingReference:true,
 description:"Barron County lists a primitive camp and nearly six miles of horse trails in its Narrow Gauge forest compartment. Its work plan identifies a horse-trailer camping area maintained by the Barron County Horse Trail Association.",
 access:"The county aerial map shows designated horse trails and separate access points. It does not identify the overnight camping entrance. Verify the current overnight arrangements, fees, season and exact trailer approach before travel.",
 userFacingCaution:"Approximate forest orientation only. Not an entrance, campsite, parking location or general vehicle boondocking authorization.",
 sourceName:"Barron County County Forest Trails, county work plan and Bear Lake aerial trail map, with Wisconsin DNR county forest ownership.",
 sourceUrl:county,website:county,officialRulesUrl:annual,coordinateSourceUrl:map,sources:[county,annual,map,gis],
 locationPrecision:"Interior reference in the mapped Narrow Gauge trail compartment, within Wisconsin DNR county forest feature 1680; exact campsite unverified.",
 lastChecked:"2026-12-19",dataCorrectionVersion:"v23.1.417"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
