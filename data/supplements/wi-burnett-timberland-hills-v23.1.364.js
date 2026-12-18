(function(){
'use strict';
const wi=(window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{}).WI||[];
window.CAMPING_STATE_DATA.WI=wi;
const r={
  "id": "wi-burnett-timberland-hills-walk-in-campsites-v231364",
  "name": "Timberland Hills Walk-in Campsites (Group Reference)",
  "lat": 45.654502,
  "lng": -92.077805,
  "stateCode": "WI",
  "stateName": "Wisconsin",
  "county": "Burnett",
  "nearestTown": "Barronett",
  "layer": "boat-backpack",
  "subtype": "five designated hike-in or bike-in tent campsites",
  "categoryLabel": "Boat / Backpack",
  "owner": "Burnett County Forest and Parks",
  "ownerLevel": "County",
  "markerType": "system",
  "exactCampsiteLocation": false,
  "nonRoutingReference": true,
  "description": "Five paid, reservable rustic tent campsites: Beaver Lake, Swing Hammer Lake, Taloa Hut, Lodge Point, and Clam River. Each has a tent pad, picnic table, fire ring with grill, and a pit toilet nearby. This marker orients you to Timberland Hills; it is not a campsite, cabin booking, or parking destination.",
  "access": "Hike or bike only; no motorized access. From the Timberland Hills trailhead, the Foundation lists hike distances of about 2.25 miles to Beaver Lake, 1.5 to Swing Hammer Lake, 4.25 to Taloa Hut (or 3.5 from Leach Lake Road), 2.5 to Lodge Point and 2 to Clam River. For a separate map and description of each site, open the Foundation's Stay page and select Location under its name.",
  "costDisplay": "Paid reservation required; confirm current rates and availability in the county booking portal.",
  "sourceName": "Burnett County Forest and Parks; Timberland Hills Foundation",
  "website": "https://timberlandhills.com/stay",
  "sourceUrl": "https://www.burnettcountywi.gov/1278/Cabin-and-Campsite-Reservation-Portal",
  "reservationUrl": "https://app.fireflyreservations.com/reserve/property/TIMBERLANDHILLSCAMPSITES",
  "coordinateSourceUrl": "https://www.travelwisconsin.com/stay/cabins/timberland-hills-camper-cabin",
  "localCorroborationUrl": "https://www.burnettcountywi.gov/Archive/ViewFile/Item/6735#page=45",
  "locationPrecision": "Timberland Hills Boyd Lane area orientation from the state tourism listing, not an individual campsite, exact parking position, or driving destination.",
  "lastChecked": "2026-12-18",
  "verificationStatus": "verified-v23.1.364-county-designated-walk-in-group",
  "dataCorrectionVersion": "v23.1.364"
};
if(!wi.some(x=>x.id===r.id||x.name===r.name))wi.push(r);
if(Array.isArray(window.CAMPING_LEADS))window.CAMPING_LEADS=window.CAMPING_LEADS.filter(x=>x.id!=="wi-lead-burnett-timberland-hills-five-walkin-sites");
})();