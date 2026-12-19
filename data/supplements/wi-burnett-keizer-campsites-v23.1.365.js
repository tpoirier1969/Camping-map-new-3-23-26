(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const a=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const record={
  "id": "wi-burnett-keizer-remote-campsites-v231365",
  "name": "Keizer Area Remote Campsites (Group Reference)",
  "lat": 45.91,
  "lng": -92.27,
  "stateCode": "WI",
  "stateName": "Wisconsin",
  "county": "Burnett",
  "nearestTown": "Webster",
  "layer": "boat-backpack",
  "subtype": "four designated nonmotorized tent campsites",
  "categoryLabel": "Boat / Backpack",
  "owner": "Burnett County Forest and Parks",
  "ownerLevel": "County",
  "markerType": "system",
  "exactCampsiteLocation": false,
  "nonRoutingReference": true,
  "description": "Four reservable remote tent campsites on Keizer, Banach, North and Peterson (Big) lakes. Each has a tent pad, picnic table, fire ring and primitive pit toilet; no potable water or electric service. This marker is a Keizer Lake area reference, not a camping spot, boat launch, parking location or other destination.",
  "access": "Hike or bike to all four sites; the county also lists boat access to the Banach, North and Peterson sites. No motorized land access to the campsites. Use the county map to distinguish the tent, parking and landing symbols; confirm the reserved site in the booking portal.",
  "costDisplay": "Reservation required; check seasonal availability and current rates through the county booking portal. One or two tents, maximum six people.",
  "sourceName": "Burnett County Forest and Parks; Wisconsin DNR water-quality station",
  "website": "https://www.burnettcountywi.gov/137/Camping",
  "sourceUrl": "https://www.burnettcountywi.gov/137/Camping",
  "reservationUrl": "https://app.fireflyreservations.com/reserve/property/BURNETTCOUNTYFORESTKEIZERAREACAMPSITES",
  "coordinateSourceUrl": "https://waterqualitydata.us/provider/STORET/WIDNR_WQX/WIDNR_WQX-10001948/",
  "localCorroborationUrl": "https://www.burnettcountywi.gov/DocumentCenter/View/17943/Burnett-County-Outdoor-Recreation-Plan-2026-2030#page=15",
  "locationPrecision": "Rounded Keizer Lake area orientation from a DNR water-monitoring reference, never a tent pad, launch or parking destination.",
  "lastChecked": "2026-12-19",
  "verificationStatus": "verified-v23.1.365-county-designated-remote-group",
  "dataCorrectionVersion": "v23.1.365"
};
if (!a.some(x=>x.id===record.id||x.name===record.name)) a.push(record);
if (Array.isArray(window.CAMPING_LEADS)) window.CAMPING_LEADS=window.CAMPING_LEADS.filter(x=>x.id!=="wi-lead-burnett-keizer-four-designated-remote-sites");
})();
