(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const layer='https://services.arcgis.com/EeCmkqXss9GYEKIZ/arcgis/rest/services/IAT_Dispersed_Camping_Areas_(DCAs)/FeatureServer/0/';
const hiker='https://experience.arcgis.com/experience/df81ecf850ec44e199e031d880d278e9/';
const rules='https://www.iceagetrail.org/explore/plan-hike/backpacking/';
const coverage='Alliance-mapped designated area reference; not a tent pad, parking lot, or driving destination.';
const common={
 stateCode:'WI',stateName:'Wisconsin',layer:'boat-backpack',categoryLabel:'Boat / Backpack',
 subtype:'designated Ice Age Trail hike-in dispersed camping area',
 markerType:'system',exactCampsiteLocation:false,nonRoutingReference:true,
 costDisplay:'Free; no permit or reservation under Ice Age Trail DCA rules. One night, up to six people.',
 access:'For multi-day Ice Age Trail hikers only. Follow the trail to the designated sign and camp within sight of it. No drive-in camping or campfires. Backpacking stoves are permitted; check current trail alerts.',
 sourceName:'Ice Age Trail Alliance Hiker Resource Map, Dispersed Camping Areas layer',
 sourceUrl:hiker, officialRulesUrl:rules, officialMapUrl:hiker,
 locationPrecision:coverage,lastChecked:'2026-12-20',verificationStatus:'verified-v23.1.447-alliance-current-dca-layer',
 dataCorrectionVersion:'v23.1.447'
};
const sites=[
 [58,{id:'wi-washington-otten-preserve-dca',name:'Otten Preserve Dispersed Camping (Ice Age Trail)',county:'Washington',nearestTown:'Kewaskum',lat:43.48965,lng:-88.23420,
 description:'The designated hike-in dispersed camping area at Otten Preserve on the Kewaskum segment.'}],
 [100,{id:'wi-sheboygan-labudde-creek-dca',name:'LaBudde Creek Dispersed Camping (Ice Age Trail)',county:'Sheboygan',nearestTown:'Elkhart Lake',lat:43.85821,lng:-87.97349,
 description:'The designated hike-in area on the LaBudde Creek segment. Camping is limited to the signed area, not the rest of the State Fishery Area.',
 website:'https://dnr.wisconsin.gov/topic/Lands/FisheriesAreas/1250labuddecreek.html'}],
 [118,{id:'wi-manitowoc-east-twin-river-dca',name:'East Twin River Dispersed Camping (Ice Age Trail)',county:'Manitowoc',nearestTown:'Mishicot',lat:44.26805,lng:-87.66380,
 description:'The designated hike-in dispersed area on the East Twin River segment, separate from Weber’s Woods farther north.'}],
 [122,{id:'wi-manitowoc-webers-woods-tisch-mills-dca',name:'Weber’s Woods Dispersed Camping (Tisch Mills)',county:'Manitowoc',nearestTown:'Tisch Mills',lat:44.32453,lng:-87.63596,
 description:'One designated hike-in dispersed camping area near Tisch Mills Creek on the Ice Age Trail.',
 userFacingCaution:'The Alliance maps a gun-deer-season closure on part of the Tisch Mills segment. Check the current trail and hunting-closure layers before planning an approach in that season.'}]
];
for(const [objectId,record] of sites){
 if(!rows.some(x=>x.id===record.id||x.name===record.name))rows.push({...common,...record,website:record.website||hiker,coordinateSourceUrl:layer+objectId});
}
for(const [id,lat,lng,objectId] of [
 ['wi-dane-badger-prairie-dca',42.99891,-89.51991,25],
 ['wi-dane-springfield-hill-dca',43.22244,-89.61123,35]
]){
 const current=rows.find(x=>x.id===id);if(!current)continue;
 Object.assign(current,{lat,lng,coordinateSourceUrl:layer+objectId,locationPrecision:coverage,
 verificationStatus:common.verificationStatus,dataCorrectionVersion:common.dataCorrectionVersion});
}
})();
