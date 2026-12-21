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
 locationPrecision:coverage,lastChecked:'2026-12-20',verificationStatus:'verified-v23.1.451-alliance-current-dca-layer',
 dataCorrectionVersion:'v23.1.451'
};
const sites=[
 [
  162,
  {
   "id": "wi-chippewa-firth-lake-areas-1-2-dca",
   "name": "Firth Lake State Trail Area 1 and 2 (Ice Age Trail)",
   "county": "Chippewa",
   "lat": 45.19679,
   "lng": -91.209,
   "description": "Two designated areas within the State Ice Age Trail Area, about 300 meters apart. Marker references Area 2. For an approach use the signed trail from 250th Avenue and follow the Alliance map; the parking lot is not a campsite."
  }
 ],
 [
  165,
  {
   "id": "wi-chippewa-firth-lake-area-3-dca",
   "name": "Firth Lake Area 3 on Chippewa County Forest (Ice Age Trail)",
   "county": "Chippewa",
   "lat": 45.20634,
   "lng": -91.2621,
   "description": "A distinct designated area over 4 km west of Areas 1 and 2, on the Firth Lake segment. It is separate from Picnic Lake DCA. Check nearby Harwood Lakes trail closure during the nine-day gun deer season."
  }
 ]
];
for(const [objectId,record] of sites){
 if(!rows.some(x=>x.id===record.id||x.name===record.name))rows.push({...common,...record,website:'https://www.iceagetrail.org/wp-content/uploads/Cornell_Itinerary_withMaps.pdf',coordinateSourceUrl:layer+objectId});
}
for(const [id,n,east,note] of [
 ['wi-langlade-moraine-outwash-dca-v231444',153,152,'Two signed Alliance dispersed camping areas inside Moraine-Outwash Preserve, about 0.5 km apart. The marker is an area reference, not a vehicle access point.'],
 ['wi-langlade-antigo-heights-mueller-lake-dca-v231370',155,156,'Two signed Alliance dispersed camping areas around Mueller Lake, about 0.4 km apart. The marker is an area reference, not a vehicle access point.']
]){
 const r=rows.find(x=>x.id===id);
 if(r)Object.assign(r,{description:note,officialMapUrl:hiker,coordinateSourceUrl:layer+n,
 sources:[...new Set([...(r.sources||[]),layer+n,layer+east])],
 locationPrecision:'Approximate area reference. Use the two signed locations shown on the official map.',
 dataCorrectionVersion:'v23.1.451'});
}
})();
