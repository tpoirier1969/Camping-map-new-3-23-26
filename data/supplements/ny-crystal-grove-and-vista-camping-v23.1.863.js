(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-crystal-grove-diamond-campground",
    "name": "Crystal Grove Diamond Mine & Campground",
    "lat": 43.05014,
    "lng": -74.63662,
    "stateCode": "NY",
    "stateName": "New York",
    "owner": "Private campground operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Tent and RV campground",
    "cost": "Paid",
    "costDisplay": "Confirm current rates with campground.",
    "description": "Operator explicitly offers primitive tents and RV campsites; seasonal reopening for mining and camping April 16, 2027. Confirm dates, reservation and fees. Facility at 161 County Highway 114, near Saint Johnsville.",
    "website": "https://crystalgrove.com/accommodations/",
    "sourceUrl": "https://crystalgrove.com/accommodations/",
    "coordinateSourceUrl": "https://rvresortscout.com/new-york/st-johnsville/campsites/campground/crystal-grove-diamond-minecampground/",
    "sources": [
      "https://crystalgrove.com/accommodations/",
      "https://rvresortscout.com/new-york/st-johnsville/campsites/campground/crystal-grove-diamond-minecampground/",
      "https://crystalgrove.com/",
      "https://mapcarta.com/W1041685354",
      "https://thedyrt.com/camping/new-york/crystal-grove-diamond-mine-campground"
    ],
    "officialRulesUrl": "https://crystalgrove.com/accommodations/",
    "access": "Advance booking required; nonrouting reference only.",
    "legalityStatus": "Current operator documents reservable overnight camping.",
    "userFacingCaution": "Nonrouting reference only; do not use as an exact campsite or roadway direction.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.863",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published campground facility coordinate; not an individual campsite."
  },
  {
    "id": "ny-the-vista-delanson",
    "name": "The Vista — Delanson locality",
    "lat": 42.7453532,
    "lng": -74.1881834,
    "stateCode": "NY",
    "stateName": "New York",
    "owner": "Private campground operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved primitive tent and RV camping",
    "cost": "Paid",
    "costDisplay": "Confirm current rates with campground.",
    "description": "Host advertises six primitive tent/RV campsites and online reservations; exact location provided to booked guests. This marker is only the named public Delanson locality. Do not navigate to this point or assume nearby land is open for camping.",
    "website": "https://www.hipcamp.com/en-US/land/new-york-the-vista-1-9mxhm82m",
    "sourceUrl": "https://www.hipcamp.com/en-US/land/new-york-the-vista-1-9mxhm82m",
    "coordinateSourceUrl": "https://edits.nationalmap.gov/apps/gaz-domestic/public/search/names/948261",
    "sources": [
      "https://www.hipcamp.com/en-US/land/new-york-the-vista-1-9mxhm82m",
      "https://edits.nationalmap.gov/apps/gaz-domestic/public/search/names/948261",
      "https://www.rvparks.com/ny/delanson/the-vista",
      "https://www.sniffspot.com/listings/delanson-ny/the-vista-518-348281"
    ],
    "officialRulesUrl": "https://www.hipcamp.com/en-US/land/new-york-the-vista-1-9mxhm82m",
    "access": "Advance booking required; nonrouting reference only.",
    "legalityStatus": "Current operator documents reservable overnight camping.",
    "userFacingCaution": "Nonrouting reference only; do not use as an exact campsite or roadway direction.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.863",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "GNIS Delanson locality reference only; not actual campground or access."
  }
];
const ids=new Set(state.map(x=>x.id));for(const row of rows){if(!ids.has(row.id)){state.push(row);ids.add(row.id);}}
})();
