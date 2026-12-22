(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-path-of-life-garden-camping",
    "name": "Path of Life Sculpture Garden — Great River Outfitters Tent Camping",
    "lat": 43.51296,
    "lng": -72.39999,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Great River Outfitters",
    "subtype": "paid reservation-based private tent camping",
    "cost": "Paid",
    "costDisplay": "Current prices and availability by booking.",
    "description": "Operator advertises personal-tent camping in multiple portions of the Path of Life Sculpture Garden in Windsor, plus outfitted tent options. Booking required; 2027 summer season begins May 15 per operator. No vehicle camping within garden; overnight dogs prohibited.",
    "website": "https://www.greatriveroutfitters.com/camping",
    "sourceUrl": "https://www.greatriveroutfitters.com/camping",
    "coordinateSourceUrl": "https://mapcarta.com/W308153804",
    "officialRulesUrl": "https://www.greatriveroutfitters.com/policies",
    "sources": [
      "https://www.greatriveroutfitters.com/camping",
      "https://www.greatriveroutfitters.com/policies",
      "https://www.greatriveroutfitters.com/path-of-life",
      "https://mapcarta.com/W308153804",
      "https://www.openstreetmap.org/way/308153804"
    ],
    "access": "Check in with outfitter at 36 Park Road, Windsor; designated parking and foot access to campsite only. No direct vehicle access to garden or exact pitch.",
    "legalityStatus": "Operator explicitly advertises paid tent camping subject to booking and house rules.",
    "userFacingCaution": "Nonrouting garden reference, not a campsite pad. No dogs overnight; follow current operator rules, reservations and seasonal dates.",
    "locationPrecision": "OSM public garden area reference only.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.548",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
