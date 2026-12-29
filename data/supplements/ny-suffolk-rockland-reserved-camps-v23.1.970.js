(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-private-harvest-moon-farm-riverhead",
    "name": "Harvest Moon Farm — Riverhead area",
    "lat": 40.917043,
    "lng": -72.66204,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Suffolk",
    "nearestTown": "Riverhead",
    "owner": "Private camping operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved rustic tent and self-contained RV camping",
    "cost": "Paid",
    "costDisplay": "Confirm current rates and availability",
    "description": "Private farm offers one level grassy pull-through site for tent camping and eligible RVs under 40 ft, 2WD access. No hookups, potable water, campfires or generators; toilet provided. Reservation required; not public dispersed camping.",
    "website": "https://www.hipcamp.com/en-US/land/new-york-harvest-moon-farm-3-9mxhv1d0",
    "sourceUrl": "https://www.hipcamp.com/en-US/land/new-york-harvest-moon-farm-3-9mxhv1d0",
    "coordinateSourceUrl": "https://topoquest.com/place/new-york/populated-place/riverhead/962565",
    "sources": [
      "https://www.hipcamp.com/en-US/land/new-york-harvest-moon-farm-3-9mxhv1d0",
      "https://topoquest.com/place/new-york/populated-place/riverhead/962565"
    ],
    "officialRulesUrl": "https://www.hipcamp.com/en-US/land/new-york-harvest-moon-farm-3-9mxhv1d0",
    "access": "Reserve with operator before arrival.",
    "legalityStatus": "Operator explicitly offers overnight camping or camping-style lodging; registered guests only.",
    "userFacingCaution": "Nonrouting locality reference only; not the property or driveway. Confirm arrival directions and availability.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.970",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "GNIS 962565 populated-place reference only."
  },
  {
    "id": "ny-private-54-stream-suffern",
    "name": "’54 Stream — Suffern area",
    "lat": 41.1148179,
    "lng": -74.1495889,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Rockland",
    "nearestTown": "Suffern",
    "owner": "Private camping operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved furnished vintage Airstream lodging",
    "cost": "Paid",
    "costDisplay": "Confirm current rates and availability",
    "description": "Host offers one restored static 1954 Airstream rental beside a stream, with kitchen, bathroom and seasonal pool. Two-night minimum; three on holiday weekends. Host requests established positive booking-platform reviews. Lodging only; no bring-your-own tent or RV site established.",
    "website": "https://www.hipcamp.com/en-US/land/new-york-54-stream-mxvhl6yv",
    "sourceUrl": "https://www.hipcamp.com/en-US/land/new-york-54-stream-mxvhl6yv",
    "coordinateSourceUrl": "https://geo.mytopo.com/feature/new-york/rockland/populated-place/970678/suffern/",
    "sources": [
      "https://www.hipcamp.com/en-US/land/new-york-54-stream-mxvhl6yv",
      "https://geo.mytopo.com/feature/new-york/rockland/populated-place/970678/suffern/"
    ],
    "officialRulesUrl": "https://www.hipcamp.com/en-US/land/new-york-54-stream-mxvhl6yv",
    "access": "Reserve with operator before arrival.",
    "legalityStatus": "Operator explicitly offers overnight camping or camping-style lodging; registered guests only.",
    "userFacingCaution": "Nonrouting locality reference only; not the property or driveway. Confirm arrival directions and availability.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.970",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "GNIS 970678 populated-place reference only."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
