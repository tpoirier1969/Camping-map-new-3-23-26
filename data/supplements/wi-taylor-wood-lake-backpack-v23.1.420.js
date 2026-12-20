(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA?.WI;
if(!rows)return;
const map="https://www.arcgis.com/home/item.html?id=a6ee245eb85a4caa9c540c30fdbc5ecd";
const parcels="https://services.arcgis.com/EeCmkqXss9GYEKIZ/arcgis/rest/services/IAT_PrimitiveCamping/FeatureServer/0";
const path="https://services.arcgis.com/EeCmkqXss9GYEKIZ/arcgis/rest/services/IAT_Segments1/FeatureServer/0";
const segment="https://www.iceagetrail.org/get-involved/volunteer/chapters/high-point/trail-segments/wood-lake/";
const rules="https://www.nps.gov/iatr/planyourvisit/index.htm";
const site={
 id:"wi-taylor-wood-lake-primitive-backpack",name:"Wood Lake Ice Age Trail Primitive Camping (Area Guide)",
 stateCode:"WI",stateName:"Wisconsin",county:"Taylor",nearestTown:"Rib Lake",
 lat:45.3598,lng:-90.0856,layer:"boat-backpack",categoryLabel:"Boat / Backpack",layerLabel:"Boat / Backpack",
 owner:"Taylor County Forestry & Recreation",ownerLevel:"County",subtype:"primitive backpacking area",
 markerType:"system",siteGeometryType:"Area / Rule-Area Record",exactCampsiteLocation:false,nonRoutingReference:true,
 description:"The Ice Age Trail Alliance marks a Taylor County Forest parcel crossed by its Wood Lake segment as open to primitive camping. This backcountry reference is separate from the developed Wood Lake County Forest Campground.",
 access:"Use the Alliance trail map for the Wood Lake segment’s signed hiking access. Use the Alliance map to check the eligible parcel boundaries and follow posted rules. Confirm current restrictions and any permit requirements before leaving.",
 userFacingCaution:"Area reference only; not a campsite, parking location or driving destination. Do not assume camping is allowed along the entire segment or that any site can be reached by vehicle.",
 sourceName:"Ice Age Trail Alliance Hiker Resource Map and Wood Lake segment, with National Park Service primitive camping guidance.",
 sourceUrl:map,website:segment,officialMapUrl:map,officialRulesUrl:rules,coordinateSourceUrl:parcels,sources:[map,parcels,path,segment,rules],
 locationPrecision:"Rounded trail reference inside mapped Taylor County Forest primitive camping polygon 18, checked against the Wood Lake segment route; not a campsite.",
 lastChecked:"2026-12-19",dataCorrectionVersion:"v23.1.420"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
