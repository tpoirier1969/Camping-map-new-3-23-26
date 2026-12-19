(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const site={
  id:"wi-rusk-bruce-village-park-campground",
  name:"Bruce Village Park Campground",
  stateCode:"WI",stateName:"Wisconsin",county:"Rusk",nearestTown:"Bruce",
  lat:45.454572,lng:-91.279539,
  layer:"rustic",categoryLabel:"Rustic / Primitive",
  subtype:"municipal primitive campground by permission",
  owner:"Village of Bruce",ownerLevel:"Municipal",
  markerType:"municipal-campground-reference",exactCampsiteLocation:false,nonRoutingReference:true,
  description:"The village permits overnight camping at its park with advance permission. The county and state tourism listings describe primitive campsites without hookups. This is a municipal campground, not open dispersed land.",
  access:"County and state list the campground at 525 W Arthur Ave (US 8). Get permission from the Village Municipal Office at 715-868-2185 before arriving; confirm the campsite area and vehicle fit. The marker is for park orientation, not a pad or driveway.",
  permitRequired:"Advance permission from the Village Municipal Office.",
  amenities:"No hookups. Confirm available restrooms and other seasonal services with the village.",
  costDisplay:"A May 2025 camper reported no charge; the village does not publish a camping rate on its park page. Confirm when requesting permission.",
  sourceUrl:"https://villageofbruce.org/places-to-visit/",
  website:"https://ruskcountywi.com/bruce-village-park-campgrounds/",
  coordinateSourceUrl:"https://maps.campendium.com/us/bruce-wi/nature/bruce-village-park",
  sourceName:"Village of Bruce camping permission; Rusk County and Travel Wisconsin campground listings; Campendium park reference and camper report.",
  locationPrecision:"Approximate campground-area reference at the provider's park point, not an exact campsite or driving waypoint.",
  lastChecked:"2026-12-19",verificationStatus:"verified-v23.1.401-village-camping-permission",dataCorrectionVersion:"v23.1.401"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
