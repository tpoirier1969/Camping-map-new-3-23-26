(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const i=vt.findIndex(r=>r.id==='vt-sugar-brook-stjohnsbury');if(i>=0)vt.splice(i,1);
const existing=vt.find(r=>r.id==='vt-base-camp-nek');if(existing){existing.sources=Array.from(new Set([...(existing.sources||[]),'https://www.basecampnek.com/']));}
const rows=[
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.586",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Publicly marketed named operator",
    "subtype": "reservation-only camping",
    "cost": "Paid",
    "costDisplay": "Check current booking and camping terms.",
    "access": "Reserve with host; host supplies actual location and access.",
    "legalityStatus": "Named operator openly markets actual overnight camping.",
    "userFacingCaution": "Municipality reference only; no road routing or drop-in camping.",
    "locationPrecision": "General municipality reference, not exact property or campsite.",
    "id": "vt-bear-cave-wall-tent-woodbury",
    "name": "Bear Cave Wall Tent — Woodbury",
    "lat": 44.43,
    "lng": -72.4,
    "website": "https://www.airbnb.com/rooms/1452301532111582792",
    "sourceUrl": "https://www.airbnb.com/rooms/1452301532111582792",
    "officialRulesUrl": "https://www.airbnb.com/rooms/1452301532111582792",
    "coordinateSourceUrl": "https://edits.nationalmap.gov/apps/gaz-domestic/public/",
    "sources": [
      "https://www.airbnb.com/rooms/1452301532111582792"
    ],
    "description": "Named canvas wall tent with guest reviews; host describes Woodbury, although listing heading says Wolcott. Municipality reference only."
  },
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.586",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Publicly marketed named operator",
    "subtype": "reservation-only camping",
    "cost": "Paid",
    "costDisplay": "Check current booking and camping terms.",
    "access": "Reserve with host; host supplies actual location and access.",
    "legalityStatus": "Named operator openly markets actual overnight camping.",
    "userFacingCaution": "Municipality reference only; no road routing or drop-in camping.",
    "locationPrecision": "General municipality reference, not exact property or campsite.",
    "id": "vt-yurt-of-paradise-charleston",
    "name": "Yurt of Paradise — Charleston",
    "lat": 44.88,
    "lng": -72.05,
    "website": "https://www.airbnb.com/rooms/39857117",
    "sourceUrl": "https://www.airbnb.com/rooms/39857117",
    "officialRulesUrl": "https://www.airbnb.com/rooms/39857117",
    "coordinateSourceUrl": "https://edits.nationalmap.gov/apps/gaz-domestic/public/",
    "sources": [
      "https://www.airbnb.com/rooms/39857117"
    ],
    "description": "Rustic off-grid yurt at base of Bald Mountain; outhouse, hand pump, guests bring camping gear."
  },
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.586",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Publicly marketed named operator",
    "subtype": "reservation-only camping",
    "cost": "Paid",
    "costDisplay": "Check current booking and camping terms.",
    "access": "Reserve with host; host supplies actual location and access.",
    "legalityStatus": "Named operator openly markets actual overnight camping.",
    "userFacingCaution": "Municipality reference only; no road routing or drop-in camping.",
    "locationPrecision": "General municipality reference, not exact property or campsite.",
    "id": "vt-cozy-mountain-yurt-monkton",
    "name": "Cozy Mountain Yurt on Organic Farm — Monkton",
    "lat": 44.26,
    "lng": -73.12,
    "website": "https://www.airbnb.com/rooms/41955965",
    "sourceUrl": "https://www.airbnb.com/rooms/41955965",
    "officialRulesUrl": "https://www.airbnb.com/rooms/41955965",
    "coordinateSourceUrl": "https://edits.nationalmap.gov/apps/gaz-domestic/public/",
    "sources": [
      "https://www.airbnb.com/rooms/41955965"
    ],
    "description": "Wood-heated yurt with drop toilet, separate kitchen; host also advertises tent camping for group events. Listing describes Winona Lake/Monkton; municipality reference only."
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
