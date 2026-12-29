(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-lock-e6-crescent-waterford-tent-camping",
    "name": "Lock E6 Crescent — canal trail tent camping",
    "lat": 42.8031455,
    "lng": -73.7023481,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Saratoga",
    "nearestTown": "Waterford",
    "owner": "New York State Canal Corporation",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Canal Corporation designated biker-hiker-boater tent camping reference",
    "cost": "Free",
    "costDisplay": "Free designated tent camping; confirm availability",
    "description": "Parks & Trails New York lists Lock E6 Crescent as a NYS Canal Corporation biker-hiker-boater campsite. Canal Corporation directs visitors to PTNY for its complete campground list and describes designated tent camping as free, maximum four tents/10 people and 48 hours; no motorized vehicles in campsite. Confirm availability with lock operator; shown point is the historic lock, not a mapped pad.",
    "website": "https://cycle.ptny.org/explore/empire-state-trail/camping",
    "sourceUrl": "https://cycle.ptny.org/explore/empire-state-trail/camping",
    "coordinateSourceUrl": "https://loc.gov/pictures/item/ny2184/",
    "officialRulesUrl": "https://www.canals.ny.gov/trails/camping",
    "sources": [
      "https://cycle.ptny.org/explore/empire-state-trail/camping",
      "https://www.canals.ny.gov/trails/camping",
      "https://loc.gov/pictures/item/ny2184/"
    ],
    "access": "Biker, hiker or boater tent camping only; confirm current permission and exact area with operator (518) 237-4014.",
    "legalityStatus": "Designated canal trail camping listed by PTNY and Canal Corporation camping rules.",
    "userFacingCaution": "Nonrouting lock landmark reference; exact camping pitch unverified; not vehicle overnight camping.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.989",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Library of Congress published lock coordinate; not a tent pitch."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
