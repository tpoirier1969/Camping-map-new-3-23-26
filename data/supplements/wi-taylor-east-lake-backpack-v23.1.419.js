(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA?.WI;
if(!rows)return;
const map="https://www.arcgis.com/home/item.html?id=a6ee245eb85a4caa9c540c30fdbc5ecd";
const parcels="https://services.arcgis.com/EeCmkqXss9GYEKIZ/arcgis/rest/services/IAT_PrimitiveCamping/FeatureServer/0";
const path="https://services.arcgis.com/EeCmkqXss9GYEKIZ/arcgis/rest/services/IAT_Segments1/FeatureServer/0";
const segment="https://www.iceagetrail.org/get-involved/volunteer/chapters/high-point/trail-segments/east-lake/";
const rules="https://www.nps.gov/iatr/planyourvisit/index.htm";
const site={
 id:"wi-taylor-east-lake-primitive-backpack",name:"East Lake Ice Age Trail Primitive Camping (Area Guide)",
 stateCode:"WI",stateName:"Wisconsin",county:"Taylor",nearestTown:"Rib Lake",
 lat:45.3382,lng:-90.2316,layer:"boat-backpack",categoryLabel:"Boat / Backpack",layerLabel:"Boat / Backpack",
 owner:"Taylor County Forestry & Recreation",ownerLevel:"County",subtype:"primitive backpacking area",
 markerType:"system",siteGeometryType:"Area / Rule-Area Record",exactCampsiteLocation:false,nonRoutingReference:true,
 description:"The Ice Age Trail Alliance marks three Taylor County Forest parcels crossed by its East Lake segment as open to primitive camping. Its map does not show a designated campsite in these parcels.",
 access:"Hike in from the signed East Lake trailhead on County Highway D or the State Highway 13 wayside. Use the Alliance map to check the eligible parcel boundaries and follow posted rules. Confirm current restrictions and any permit requirements before leaving.",
 userFacingCaution:"Area reference only; not a campsite, parking location or driving destination. Do not assume camping is allowed along the entire segment or that any site can be reached by vehicle.",
 sourceName:"Ice Age Trail Alliance Hiker Resource Map and East Lake segment, with National Park Service primitive camping guidance.",
 sourceUrl:map,website:segment,officialMapUrl:map,officialRulesUrl:rules,coordinateSourceUrl:parcels,sources:[map,parcels,path,segment,rules],
 locationPrecision:"Rounded trail reference inside mapped Taylor County Forest primitive camping polygon 21, checked against Ice Age Trail route feature 35; not a campsite.",
 lastChecked:"2026-12-19",dataCorrectionVersion:"v23.1.419"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
