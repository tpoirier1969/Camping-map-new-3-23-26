(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const common={
  stateCode:'WI',stateName:'Wisconsin',county:'Dane',owner:'Dane County Parks',ownerLevel:'County',
  layer:'boat-backpack',categoryLabel:'Boat / Backpack',
  subtype:'designated Ice Age Trail hike-in dispersed camping area',
  markerType:'system',exactCampsiteLocation:false,nonRoutingReference:true,
  costDisplay:'Free; no permit or reservation under the Ice Age Trail DCA rules. One night, up to six people.',
  access:'For multi-day Ice Age Trail hikers only. Hike to the marked area and camp within sight of its sign. No drive-in camping or campfires; backpacking stoves are allowed. Check local trail alerts before departure.',
  sourceUrl:'https://www.danecountyparks.com/Trail/Ice-Age-National-Scenic-Trail',
  officialRulesUrl:'https://www.iceagetrail.org/explore/plan-hike/backpacking/',
  lastChecked:'2026-12-20',verificationStatus:'verified-v23.1.446-county-listed-mapped-dca-area',
  dataCorrectionVersion:'v23.1.446'
};
const rowsToAdd=[
 {id:'wi-dane-badger-prairie-dca',name:'Badger Prairie County Park Dispersed Camping (Ice Age Trail)',
  lat:42.9973,lng:-89.5214,nearestTown:'Verona',
  description:'A signed overnight area in the restored prairie near the Ice Age Trail, shown as DA21 in the Ice Age Trail Alliance atlas. Not general camping in the county park.',
  sourceName:'Dane County Parks camping rules and Ice Age Trail Alliance Atlas Map 66f',
  website:'https://www.danecountyparks.com/park/BadgerPrairie',
  officialMapUrl:'https://www.iceagetrail.org/wp-content/uploads/Verona_Itinerary_21_withMaps.pdf#page=3',
  coordinateSourceUrl:'https://www.iceagetrail.org/wp-content/uploads/Verona_Itinerary_21_withMaps.pdf#page=3',
  locationPrecision:'Approximate trail-area reference read against the atlas graticule. Follow the sign; not an exact tent pad, parking lot, or driving destination.'},
 {id:'wi-dane-springfield-hill-dca',name:'Springfield Hill Dispersed Camping (Ice Age Trail)',
  lat:43.2222,lng:-89.6112,nearestTown:'Roxbury',
  description:'A designated overnight area on the eastern side of the Ice Age Trail loop in Springfield Hill Natural Resource Area, east of Ballweg Road. It is separate from the trailhead.',
  sourceName:'Dane County Parks camping rules and county georeferenced Springfield Hill property map',
  website:'https://www.danecountyparks.com/park/Springfield-Hill-Natural-Resource-Area',
  officialMapUrl:'https://www.danecountyparks.com/documents/PDFs/Maps/SpringfieldHillNRA.pdf',
  coordinateSourceUrl:'https://www.danecountyparks.com/documents/PDFs/Maps/SpringfieldHillNRA.pdf',
  locationPrecision:'Approximate area at the DCA symbol on the georeferenced county map. Follow the sign; not an exact tent pad, parking lot, or driving destination.'}
];
for(const site of rowsToAdd)if(!rows.some(x=>x.id===site.id||x.name===site.name))rows.push({...common,...site});
})();
