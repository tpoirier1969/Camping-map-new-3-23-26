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
 locationPrecision:coverage,lastChecked:'2026-12-20',verificationStatus:'verified-v23.1.450-alliance-current-dca-layer',
 dataCorrectionVersion:'v23.1.450'
};
const sites=[
 [
  171,
  {
   "id": "wi-chippewa-western-horseshoe-lake-dca",
   "name": "Western Horseshoe Lake (Landmark Conservancy) Dispersed Camping (Ice Age Trail)",
   "county": "Chippewa",
   "lat": 45.22998,
   "lng": -91.4397,
   "description": "The designated Ice Age Trail hike-in area is on the western side of Horseshoe Lake on Landmark Conservancy land."
  }
 ],
 [
  208,
  {
   "id": "wi-taylor-heilige-nacht-rusch-preserve-dca",
   "name": "Heilige Nacht at Rusch Preserve Dispersed Camping (Ice Age Trail)",
   "county": "Taylor",
   "lat": 45.36316,
   "lng": -90.17011,
   "description": "Designated area at Rusch Preserve, separate from the designated group east of Surek Lane.",
   "userFacingCaution": "Check the Alliance map for the nearby Rib Lake trail closure during the nine-day gun deer season."
  }
 ],
 [
  225,
  {
   "id": "wi-polk-centuria-gandy-dancer-dca",
   "name": "Centuria on the Gandy Dancer Dispersed Camping (Ice Age Trail)",
   "county": "Polk",
   "lat": 45.45307,
   "lng": -92.55584,
   "description": "The Alliance maps one signed overnight area on the Gandy Dancer portion of the Ice Age Trail."
  }
 ],
 [
  231,
  {
   "id": "wi-polk-mohs-straight-river-dca",
   "name": "Moh’s at Straight River Dispersed Camping (Ice Age Trail)",
   "county": "Polk",
   "lat": 45.57941,
   "lng": -92.35272,
   "description": "This is the separately mapped Moh’s area, not the paired areas farther northwest.",
   "userFacingCaution": "Closed during the nine-day gun deer season."
  }
 ],
 [
  233,
  {
   "id": "wi-polk-long-lake-straight-river-dca",
   "name": "Long Lake on the Straight River Segment Dispersed Camping (Ice Age Trail)",
   "county": "Polk",
   "lat": 45.58648,
   "lng": -92.36639,
   "description": "One signed camping area on authorized private land. Public access applies to the signed trail and designated area only.",
   "userFacingCaution": "The Alliance maps a segment closure during the nine-day gun deer season. Check the closure layer before planning an approach."
  }
 ],
 [
  237,
  {
   "id": "wi-polk-straight-river-preserve-two-areas-dca",
   "name": "Straight River Preserve Areas 1 and 2 Dispersed Camping (Ice Age Trail)",
   "county": "Polk",
   "lat": 45.5976,
   "lng": -92.38553,
   "description": "Two signed areas about 70 meters apart at the preserve, grouped for trip planning. The reference marker is at Area 2. Separate from the developed Straight Lake State Park walk-in campground.",
   "userFacingCaution": "Check seasonal access using the Alliance map; a Straight Lake segment closure is marked nearby during the nine-day gun deer season."
  }
 ],
 [
  242,
  {
   "id": "wi-polk-pedersen-preserve-dca",
   "name": "Pedersen Preserve Dispersed Camping (Ice Age Trail)",
   "county": "Polk",
   "lat": 45.61628,
   "lng": -92.49344,
   "description": "The Alliance maps a designated hike-in area constructed in 2025."
  }
 ]
];
for(const [objectId,record] of sites){
 if(!rows.some(x=>x.id===record.id||x.name===record.name))rows.push({...common,...record,website:record.website||hiker,coordinateSourceUrl:layer+objectId});
}
})();
