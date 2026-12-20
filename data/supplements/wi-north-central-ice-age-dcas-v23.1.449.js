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
 locationPrecision:coverage,lastChecked:'2026-12-20',verificationStatus:'verified-v23.1.449-alliance-current-dca-layer',
 dataCorrectionVersion:'v23.1.449'
};
const sites=[
 [
  133,
  {
   "id": "wi-marathon-white-cedar-dca",
   "name": "White Cedar at Rice Lake Preserve Dispersed Camping (Ice Age Trail)",
   "county": "Marathon",
   "lat": 44.83135,
   "lng": -89.34671,
   "description": "The signed overnight area is on the White Cedar segment within Rice Lake Preserve."
  }
 ],
 [
  139,
  {
   "id": "wi-marathon-ringle-dca",
   "name": "Ringle Dispersed Camping (Ice Age Trail)",
   "county": "Marathon",
   "lat": 44.90623,
   "lng": -89.38345,
   "description": "The signed area is on the Ringle segment within State Ice Age Trail Area land."
  }
 ],
 [
  144,
  {
   "id": "wi-chippewa-east-otter-lake-dca",
   "name": "East Otter Lake Preserve Dispersed Camping (Ice Age Trail)",
   "county": "Chippewa",
   "lat": 45.05102,
   "lng": -90.92834,
   "description": "Overnight use is limited to the signed DCA, not the entire preserve or lake shore."
  }
 ],
 [
  148,
  {
   "id": "wi-langlade-ice-override-dca",
   "name": "Ice Override Preserve Dispersed Camping (Ice Age Trail)",
   "county": "Langlade",
   "lat": 45.08052,
   "lng": -89.16827,
   "description": "One guide to the signed camping area in Ice Override Preserve. Not a pin for an individual tent pad."
  }
 ],
 [
  164,
  {
   "id": "wi-chippewa-picnic-lake-dca",
   "name": "Picnic Lake Dispersed Camping (Ice Age Trail)",
   "county": "Chippewa",
   "lat": 45.20613,
   "lng": -91.28054,
   "description": "The separate Picnic Lake DCA is on the Harwood Lakes segment in the Chippewa County Forest.",
   "userFacingCaution": "The Alliance maps a nearby segment closure during the nine-day gun deer season. Check the closure layer before choosing an approach."
  }
 ],
 [
  193,
  {
   "id": "wi-langlade-summit-moraine-dca",
   "name": "Summit Moraine Dispersed Camping (Ice Age Trail)",
   "county": "Langlade",
   "lat": 45.31967,
   "lng": -89.05169,
   "description": "The signed DCA is on the Summit Moraine segment in the Langlade County Forest."
  }
 ],
 [
  204,
  {
   "id": "wi-taylor-rib-lake-dca",
   "name": "Rib Lake Segment near Surek Lane Dispersed Camping (Ice Age Trail)",
   "county": "Taylor",
   "lat": 45.33995,
   "lng": -90.17904,
   "description": "The Alliance lists three off-trail sites just east of Surek Lane. Follow the signed trail route; the designated area is not general permission to camp on surrounding private land.",
   "userFacingCaution": "The Alliance maps a nearby segment closure during the nine-day gun deer season. Check the closure layer before choosing an approach.",
   "website": "https://www.iceagetrail.org/get-involved/volunteer/chapters/high-point/trail-segments/rib-lake/"
  }
 ]
];
for(const [objectId,record] of sites){
 if(!rows.some(x=>x.id===record.id||x.name===record.name))rows.push({...common,...record,website:record.website||hiker,coordinateSourceUrl:layer+objectId});
}
})();
