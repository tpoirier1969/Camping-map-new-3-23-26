(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const shared={
  stateCode:'WI',stateName:'Wisconsin',county:'Langlade',nearestTown:'Deerbrook',
  layer:'boat-backpack',categoryLabel:'Boat / Backpack',owner:'Langlade County',ownerLevel:'County',
  markerType:'system',exactCampsiteLocation:false,nonRoutingReference:true,
  sourceName:'Langlade County park information, campground policies and Jack Lake Area Trails map',
  sourceUrl:'https://www.langladecounty.org/play/?category15=Parks',
  website:'https://www.langladeforestryandparks.com/parks/recreation/page/jack-lake-recreation-area/',
  officialRulesUrl:'https://www.langladeforestryandparks.com/parks/i/lr/veterans_memorial_park_policies_-_2022_updated.pdf#page=3',
  officialMapUrl:'https://www.langladecounty.org/pages/game-lake-trail-map/',
  coordinateSourceUrl:'https://www.langladecounty.org/pages/game-lake-trail-map/',
  lastChecked:'2026-12-20',verificationStatus:'verified-v23.1.445-county-mapped-outpost-area',
  dataCorrectionVersion:'v23.1.445'
};
const sites=[
 {id:'wi-langlade-loon-cry-outpost-area',name:'Loon Cry Outpost (Jack Lake)',
  lat:45.3284,lng:-89.0911,leadId:'wi-lead-langlade-loon-cry-outpost',
  subtype:'primitive county boat-in outpost',
  description:'A designated primitive county outpost near the east shore of Jack Lake, separate from the developed Jack Lake Campground and its boat landing.',
  access:'Plan to paddle from the public Jack Lake launch. County camping policy lists boat access; the hiking map shows trails nearby but does not supersede the camping rules. No motor-vehicle access to the campsite.',
  costDisplay:'County tourism lists free, first-come, first-served. Check current park signs and access before relying on availability.',
  locationPrecision:'Approximate east-shore area reference from the county campsite symbol and Wisconsin DNR Jack Lake map location; not exact campsite or a route destination.'},
 {id:'wi-langlade-game-lake-outpost-area',name:'Game Lake Outpost (Hike-In)',
  lat:45.3216,lng:-89.0903,leadId:'wi-lead-langlade-game-lake-outpost',
  subtype:'primitive county hike-in outpost',
  description:'A designated primitive county outpost near the north shore of Game Lake, separate from the developed Jack Lake Campground.',
  access:'Hike from the Jack Lake Recreation Area trail system using the county map and signed trails. No motor-vehicle access to the campsite. County publications differ on how to obtain a site, so confirm current instructions with the park before setting out.',
  costDisplay:'Current fee and reservation or first-come status not independently verified.',
  locationPrecision:'Approximate north-shore area reference from the county campsite symbol and Wisconsin DNR Game Lake map location; not exact campsite or a route destination.'}
];
for(const {leadId,...site} of sites){
 if(!rows.some(x=>x.id===site.id||x.name===site.name))rows.push({...shared,...site});
 const lead=Array.isArray(window.CAMPING_LEADS)?window.CAMPING_LEADS.find(x=>x.id===leadId):null;
 if(lead)Object.assign(lead,{status:'area_guide_live_geometry_followup',relatedActiveOrPendingRecord:site.id,
   lastCheckedVersion:'v23.1.445',blocker:'Nonrouting area guide supported by the county map. Exact tent pad and current seasonal provisions are not verified.'});
}
})();
