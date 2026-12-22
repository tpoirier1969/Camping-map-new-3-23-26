(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-waterfall-brook-camping",
    "name": "Waterfall & Brook Camping",
    "lat": 44.3,
    "lng": -72.39,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "owner": "Private booking operator",
    "subtype": "paid walk-in tent campsite",
    "cost": "Paid",
    "costDisplay": "Current rate and availability through booking operator.",
    "description": "Paid rustic walk-in tent camps, not drive-in.",
    "website": "https://www.hipcamp.com/en-US/land/vermont-waterfall-brook-camping-kk9h8p2j",
    "sourceUrl": "https://www.hipcamp.com/en-US/land/vermont-waterfall-brook-camping-kk9h8p2j",
    "coordinateSourceUrl": "https://thedyrt.com/camping/vermont/waterfall-brook-camping",
    "officialRulesUrl": "https://www.hipcamp.com/en-US/land/vermont-waterfall-brook-camping-kk9h8p2j",
    "sources": [
      "https://www.hipcamp.com/en-US/land/vermont-waterfall-brook-camping-kk9h8p2j",
      "https://thedyrt.com/camping/vermont/waterfall-brook-camping"
    ],
    "access": "Reserve first and obtain directions from host. Broad approximate locality from publicly displayed listing; not a private address or exact site.",
    "legalityStatus": "Host publicly advertises camping via reservation.",
    "userFacingCaution": "Approximate nonrouting marker only; do not enter without reservation and host directions.",
    "locationPrecision": "Public listing location rounded to two decimal degrees; no exact campsite.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.563",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  },
  {
    "id": "vt-madbush-brookside-tents",
    "name": "Madbush Falls Brookside Tents",
    "lat": 44.15,
    "lng": -72.84,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Private booking operator",
    "subtype": "paid furnished tent camping / glamping",
    "cost": "Paid",
    "costDisplay": "Current rate and availability through booking operator.",
    "description": "Paid reservation canvas tent sites with shared brook, no bring-your-own or RV claim.",
    "website": "https://www.madbushfalls.com/brookside-tents",
    "sourceUrl": "https://www.madbushfalls.com/brookside-tents",
    "coordinateSourceUrl": "https://mapcarta.com/N13309291792",
    "officialRulesUrl": "https://www.madbushfalls.com/brookside-tents",
    "sources": [
      "https://www.madbushfalls.com/brookside-tents",
      "https://mapcarta.com/N13309291792"
    ],
    "access": "Reserve first and obtain directions from host. Broad approximate locality from publicly displayed listing; not a private address or exact site.",
    "legalityStatus": "Host publicly advertises camping via reservation.",
    "userFacingCaution": "Approximate nonrouting marker only; do not enter without reservation and host directions.",
    "locationPrecision": "Public listing location rounded to two decimal degrees; no exact campsite.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.563",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  },
  {
    "id": "vt-highwood-retreat-tents",
    "name": "Highwood Retreat — Safari Tents",
    "lat": 43.26,
    "lng": -72.45,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Private booking operator",
    "subtype": "paid furnished tent camping / glamping",
    "cost": "Paid",
    "costDisplay": "Current rate and availability through booking operator.",
    "description": "Paid furnished safari tents, not BYO or RV.",
    "website": "https://highwoodretreat.com/camps",
    "sourceUrl": "https://highwoodretreat.com/camps",
    "coordinateSourceUrl": "https://maps.roadtrippers.com/us/springfield-vt/camping-rv/highwood-retreat",
    "officialRulesUrl": "https://highwoodretreat.com/camps",
    "sources": [
      "https://highwoodretreat.com/camps",
      "https://maps.roadtrippers.com/us/springfield-vt/camping-rv/highwood-retreat"
    ],
    "access": "Reserve first and obtain directions from host. Broad approximate locality from publicly displayed listing; not a private address or exact site.",
    "legalityStatus": "Host publicly advertises camping via reservation.",
    "userFacingCaution": "Approximate nonrouting marker only; do not enter without reservation and host directions.",
    "locationPrecision": "Public listing location rounded to two decimal degrees; no exact campsite.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.563",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
