(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-white-oaks-atv-east-nassau",
    "name": "White Oaks ATV Park — member camping",
    "lat": 42.54794753120843,
    "lng": -73.58273188489727,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Rensselaer",
    "nearestTown": "East Nassau",
    "owner": "White Oaks ATV Park",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Membership-only primitive tent and designated RV camping",
    "cost": "Paid",
    "costDisplay": "Membership $200 individual / $250 family through March 31, 2027; confirm renewal",
    "description": "ATV club with primitive tent camping and designated vehicle/RV camping places; no hookups. Approved membership and valid insurance required; no general day or guest passes. Trucks and Jeeps prohibited on riding trails.",
    "website": "https://whiteoaksatvpark.com/about/",
    "sourceUrl": "https://whiteoaksatvpark.com/about/",
    "coordinateSourceUrl": "https://whiteoaksatvpark.com/contact/",
    "officialRulesUrl": "https://whiteoaksatvpark.com/about/",
    "sources": [
      "https://whiteoaksatvpark.com/about/",
      "https://whiteoaksatvpark.com/contact/"
    ],
    "access": "Approved membership; obtain club access and campsite directions from operator.",
    "legalityStatus": "Operator explicitly permits member overnight camping subject to club rules.",
    "userFacingCaution": "Nonrouting operator map reference; not a campsite or driveway. No general public overnight access without membership.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.993",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Operator contact map center; no individual pad or entrance claimed."
  },
  {
    "id": "ny-feinberg-park-altona",
    "name": "Feinberg Park Campground",
    "lat": 44.879577585282,
    "lng": -73.655677790623,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Clinton",
    "nearestTown": "Altona",
    "owner": "Town of Altona",
    "layer": "modern",
    "categoryLabel": "Modern campgrounds",
    "subtype": "Municipal RV and tent campground",
    "cost": "Paid",
    "costDisplay": "2026 seasonal rental $1,000; short-stay rate not published, confirm",
    "description": "385 Devils Den Road. Town lists 58 camper lots and two tent sites, showers, laundry, fishing and riverfront recreation. May 15 through September 30; swimming prohibited. Town has a date-specific booking form. The $2 visitor pass is not a camping fee.",
    "website": "https://townaltonany.gov/feinberg-park-campground/",
    "sourceUrl": "https://townaltonany.gov/feinberg-park-campground/",
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=385%20Devils%20Den%20Road%2C%20Altona%2C%20NY%2012910&benchmark=Public_AR_Current&format=json",
    "officialRulesUrl": "https://townaltonany.gov/feinberg-park-campground/",
    "sources": [
      "https://townaltonany.gov/feinberg-park-campground/",
      "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=385%20Devils%20Den%20Road%2C%20Altona%2C%20NY%2012910&benchmark=Public_AR_Current&format=json"
    ],
    "access": "Arrange lot availability with town campground manager before travel.",
    "legalityStatus": "Town-operated camping subject to seasonal opening, applicable rules and reservation availability.",
    "userFacingCaution": "Nonrouting address-level reference; confirm entrance, site availability and rates.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.993",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "US Census address geocoder; no individual pad or surveyed driveway claimed."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
