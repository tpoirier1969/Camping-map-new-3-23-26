(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-stonecutters-ledge",
    "name": "Stonecutters Ledge",
    "lat": 41.96905,
    "lng": -74.100585,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Ulster",
    "nearestTown": "West Hurley",
    "owner": "Private operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Developed tent/glamping camping",
    "cost": "Paid",
    "costDisplay": "Paid; reserve with host",
    "description": "Operator advertises paid tent camping and glamping, water/electric/shower/hot tub, bring or rent gear. Current bookable host listing; not rustic or free boondocking.",
    "website": "https://thedyrt.com/camping/new-york/stonecutters-ledge-ny",
    "sourceUrl": "https://thedyrt.com/camping/new-york/stonecutters-ledge-ny",
    "coordinateSourceUrl": "https://thedyrt.com/camping/new-york/stonecutters-ledge-ny",
    "sources": [
      "https://thedyrt.com/camping/new-york/stonecutters-ledge-ny",
      "https://www.camping.com/en/listing/campsite/thedyrt/stonecutters-ledge-ny"
    ],
    "access": "Reserve with private operator, follow host directions.",
    "legalityStatus": "Current operator offers paid camping reservations.",
    "userFacingCaution": "Nonrouting operator reference, not an exact campsite.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published host reference only",
    "lastChecked": "2026-12-31",
    "dataCorrectionVersion": "v23.1.1095"
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
