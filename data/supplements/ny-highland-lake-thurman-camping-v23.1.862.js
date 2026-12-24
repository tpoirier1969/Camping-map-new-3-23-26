(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-koinonia-highland-lake",
    "name": "Koinonia Family Camp — Highland Lake",
    "lat": 41.543466705037,
    "lng": -74.847645779368,
    "stateCode": "NY",
    "stateName": "New York",
    "owner": "Private campground operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reservable seasonal tent campground",
    "cost": "Paid",
    "costDisplay": "Confirm current rates with campground.",
    "description": "Operator explicitly publishes tent campsites and 2027 rates, with bookings open for May 2027; campground is currently closed for the winter season. Confirm reservations and campsite access. Distinct from the Middlesex facility.",
    "website": "https://www.koinoniany.org/new-campgrounds",
    "sourceUrl": "https://www.koinoniany.org/new-campgrounds",
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/geographies/address?form",
    "sources": [
      "https://www.koinoniany.org/new-campgrounds",
      "https://geocoding.geo.census.gov/geocoder/geographies/address?form",
      "https://www.koinoniany.org/rentals-and-retreats",
      "https://www.health.ny.gov/environmental/water/drinking/pws_contacts/sull_contacts.htm"
    ],
    "officialRulesUrl": "https://www.koinoniany.org/new-campgrounds",
    "access": "Advance booking required; nonrouting reference only.",
    "legalityStatus": "Current operator documents reservable overnight camping.",
    "userFacingCaution": "Nonrouting reference only; do not use as an exact campsite or roadway direction.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.862",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Census exact public business address road interpolation, not individual campsite."
  },
  {
    "id": "ny-tedrock-thurman",
    "name": "Camp TedRock Adirondack Retreat — Thurman locality",
    "lat": 43.5334,
    "lng": -73.915959,
    "stateCode": "NY",
    "stateName": "New York",
    "owner": "Private campground operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reservable primitive tent site",
    "cost": "Paid",
    "costDisplay": "Confirm current rates with campground.",
    "description": "Host lists off-grid forest tent camping with current booking options and a July 2026 tent camper review. Location is remote; obtain host directions after reservation and do not navigate to the reference point. This pin is only the published Thurman locality, not the campsite or private property.",
    "website": "https://www.hipcamp.com/en-US/land/new-york-camp-tedrock-adirondack-retreat-mxvhxp2m",
    "sourceUrl": "https://www.hipcamp.com/en-US/land/new-york-camp-tedrock-adirondack-retreat-mxvhxp2m",
    "coordinateSourceUrl": "https://edits.nationalmap.gov/apps/gaz-domestic/public/summary/973156",
    "sources": [
      "https://www.hipcamp.com/en-US/land/new-york-camp-tedrock-adirondack-retreat-mxvhxp2m",
      "https://edits.nationalmap.gov/apps/gaz-domestic/public/summary/973156",
      "https://www.geonames.org/5140963/thurman.html"
    ],
    "officialRulesUrl": "https://www.hipcamp.com/en-US/land/new-york-camp-tedrock-adirondack-retreat-mxvhxp2m",
    "access": "Advance booking required; nonrouting reference only.",
    "legalityStatus": "Current operator documents reservable overnight camping.",
    "userFacingCaution": "Nonrouting reference only; do not use as an exact campsite or roadway direction.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.862",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "GNIS Thurman locality reference only; no actual campsite coordinate."
  }
];
const ids=new Set(state.map(x=>x.id));for(const row of rows){if(!ids.has(row.id)){state.push(row);ids.add(row.id);}}
})();
