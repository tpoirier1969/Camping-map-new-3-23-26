(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-tranquility-trails-wellsville",
    "name": "Tranquility Trails & Cabins — tent camping",
    "lat": 42.07442,
    "lng": -78.03709,
    "stateCode": "NY",
    "stateName": "New York",
    "owner": "Private campground operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reservable tent camping",
    "cost": "Paid",
    "costDisplay": "Confirm current rates with campground.",
    "description": "Operator explicitly offers private reserve tent sites on a 138-acre preserve; current booking listing offers tent and RV camping. Consult the operator after booking for actual site location and access instructions, not this marker.",
    "website": "https://www.tranquilitytrailscabins.com/",
    "sourceUrl": "https://www.tranquilitytrailscabins.com/",
    "coordinateSourceUrl": "https://camplore.co/us/ny/tranquility-trails-and-cabins",
    "sources": [
      "https://www.tranquilitytrailscabins.com/",
      "https://camplore.co/us/ny/tranquility-trails-and-cabins",
      "https://www.tranquilitytrailscabins.com/hemlock-haven",
      "https://www.hipcamp.com/en-US/land/new-york-tranquility-trails-cabins-zwjhw5q9",
      "https://wellsvilleareachamber.com/business-directory/accommodations/",
      "https://geocoding.geo.census.gov/geocoder/geographies/address?form"
    ],
    "officialRulesUrl": "https://www.tranquilitytrailscabins.com/",
    "access": "Advance booking or program arrangement required; nonrouting reference only.",
    "legalityStatus": "Current operator documents overnight camping; reservation or applicable program eligibility is required.",
    "userFacingCaution": "Nonrouting reference only; do not use as an exact campsite or roadway direction.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.861",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published separate campground area reference; Census confirmed operator public business address nearby. Not a campsite or directions; obtain details after booking."
  },
  {
    "id": "ny-chambers-wesleyan-camp",
    "name": "Chambers Wesleyan Camp & Retreat Center",
    "lat": 42.2630084,
    "lng": -76.9648048,
    "stateCode": "NY",
    "stateName": "New York",
    "owner": "Private campground operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved primitive tent and RV camping",
    "cost": "Paid",
    "costDisplay": "Confirm current rates with campground.",
    "description": "Current operator publishes 2027 camp programs and reservation information, primitive tent platforms and RV stays; county health inspected the campground in 2025. Confirm dates, eligibility and current accommodations with operator before visiting.",
    "website": "https://chamberscamp.com/lodging-options/",
    "sourceUrl": "https://chamberscamp.com/lodging-options/",
    "coordinateSourceUrl": "https://opengovny.com/place/ChIJMWCHjtdE0IkRlmXyNuaG2S4",
    "sources": [
      "https://chamberscamp.com/lodging-options/",
      "https://opengovny.com/place/ChIJMWCHjtdE0IkRlmXyNuaG2S4",
      "https://chamberscamp.com/",
      "https://www.chemungcountyny.gov/DocumentCenter/View/18199/CHAMBERS-CAMPGROUND-08-12-2025-insp-EM#page=1",
      "https://camplore.co/us/ny/chambers-wesleyan-camp-and-retreat-center",
      "https://geocoding.geo.census.gov/geocoder/geographies/address?form"
    ],
    "officialRulesUrl": "https://chamberscamp.com/lodging-options/",
    "access": "Advance booking or program arrangement required; nonrouting reference only.",
    "legalityStatus": "Current operator documents overnight camping; reservation or applicable program eligibility is required.",
    "userFacingCaution": "Nonrouting reference only; do not use as an exact campsite or roadway direction.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.861",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published campground facility reference corroborated by Census exact business address; not an individual campsite."
  }
];
const ids=new Set(state.map(x=>x.id));for(const row of rows){if(!ids.has(row.id)){state.push(row);ids.add(row.id);}}
})();
