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
 locationPrecision:coverage,lastChecked:'2026-12-20',verificationStatus:'verified-v23.1.448-alliance-current-dca-layer',
 dataCorrectionVersion:'v23.1.448'
};
const sites=[
 [
  5,
  {
   "id": "wi-walworth-clover-valley-dca",
   "name": "Clover Valley Dispersed Camping (Ice Age Trail)",
   "county": "Walworth",
   "lat": 42.78232,
   "lng": -88.77343,
   "description": "Designated hike-in dispersed camping at Clover Valley. Camping is limited to the signed area."
  }
 ],
 [
  16,
  {
   "id": "wi-dane-montrose-dca",
   "name": "Montrose Dispersed Camping (Ice Age Trail)",
   "county": "Dane",
   "lat": 42.87683,
   "lng": -89.49917,
   "description": "Designated hike-in dispersed camping at Montrose. Camping is limited to the signed area."
  }
 ],
 [
  24,
  {
   "id": "wi-waukesha-waterville-dca",
   "name": "Waterville A and B Dispersed Camping (Ice Age Trail)",
   "county": "Waukesha",
   "lat": 42.98736,
   "lng": -88.45205,
   "description": "Two separately signed areas (A and B) in the Waterville segment, about 350 meters apart. The reference marker is at Area A. Consult the Alliance map for both signs."
  }
 ],
 [
  30,
  {
   "id": "wi-dane-glacial-passage-dca",
   "name": "Glacial Passage Dispersed Camping (Ice Age Trail)",
   "county": "Dane",
   "lat": 43.07837,
   "lng": -89.62158,
   "description": "Designated hike-in dispersed camping at Glacial Passage. Camping is limited to the signed area."
  }
 ],
 [
  32,
  {
   "id": "wi-dane-andersen-preserve-dca",
   "name": "Andersen Preserve Dispersed Camping (Ice Age Trail)",
   "county": "Dane",
   "lat": 43.12422,
   "lng": -89.65863,
   "description": "Designated hike-in dispersed camping at Andersen Preserve. Camping is limited to the signed area."
  }
 ],
 [
  36,
  {
   "id": "wi-dane-lodi-marsh-dca",
   "name": "Eastern Lodi Marsh Dispersed Camping (Ice Age Trail)",
   "county": "Dane",
   "lat": 43.28666,
   "lng": -89.53503,
   "description": "Designated hike-in dispersed camping at Eastern Lodi Marsh. Camping is limited to the signed area."
  }
 ],
 [
  42,
  {
   "id": "wi-columbia-steenbock-preserve-dca",
   "name": "Steenbock Preserve Dispersed Camping (Ice Age Trail)",
   "county": "Columbia",
   "lat": 43.36106,
   "lng": -89.60681,
   "description": "The designated hike-in area at Steenbock Preserve, separate from the western campsite on the Eastern Lodi Marsh Segment.",
   "website": "https://www.iceagetrail.org/wp-content/uploads/Steenbock-Reserve.pdf#page=2"
  }
 ],
 [
  82,
  {
   "id": "wi-marquette-muir-preserve-dca",
   "name": "Muir Preserve Dispersed Camping (Ice Age Trail)",
   "county": "Marquette",
   "lat": 43.67744,
   "lng": -89.377,
   "description": "Designated hike-in dispersed camping at Muir Preserve. Camping is limited to the signed area.",
   "userFacingCaution": "Closed during the nine-day gun deer hunting season, including access via the preserve loop."
  }
 ],
 [
  103,
  {
   "id": "wi-marquette-karner-meadow-dca",
   "name": "Karner Meadow Dispersed Camping (Ice Age Trail)",
   "county": "Marquette",
   "lat": 43.965,
   "lng": -89.54834,
   "description": "Designated hike-in dispersed camping at Karner Meadow. Camping is limited to the signed area.",
   "website": "https://www.iceagetrail.org/wp-content/uploads/2025_KarnerBlueSegment.pdf#page=1"
  }
 ],
 [
  107,
  {
   "id": "wi-waushara-mecan-river-dca",
   "name": "Mecan River Dispersed Camping (Ice Age Trail)",
   "county": "Waushara",
   "lat": 44.06999,
   "lng": -89.49525,
   "description": "Designated hike-in dispersed camping at Mecan River. Camping is limited to the signed area."
  }
 ]
];
for(const [objectId,record] of sites){
 if(!rows.some(x=>x.id===record.id||x.name===record.name))rows.push({...common,...record,website:record.website||hiker,coordinateSourceUrl:layer+objectId});
}
})();
