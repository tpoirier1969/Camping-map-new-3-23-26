(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-menla-retreat-camping",
    "name": "Menla — reserved retreat camping",
    "lat": 42.067496721417,
    "lng": -74.368851038196,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Ulster",
    "nearestTown": "Phoenicia",
    "owner": "Menla",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Bring-your-own tent or advance-notice pop-up camping",
    "cost": "Paid or conditional",
    "costDisplay": "Reserved camping; check rates",
    "description": "Wood tent platforms or grassy areas near Pantherkill Stream. Shared showers/restrooms; pop-up campers with advance arrangement, no water/electric hookups. Retreat booking required.",
    "website": "https://menla.org/accomodation/camping/",
    "sourceUrl": "https://menla.org/accomodation/camping/",
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=375+Pantherkill+Rd+Phoenicia+NY&benchmark=Public_AR_Current&format=json",
    "officialRulesUrl": "https://menla.org/accomodation/camping/",
    "sources": [
      "https://menla.org/accomodation/camping/",
      "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=375+Pantherkill+Rd+Phoenicia+NY&benchmark=Public_AR_Current&format=json"
    ],
    "access": "Reserve retreat and lodging; confirm camping availability and stay requirements.",
    "legalityStatus": "Operator explicitly offers overnight camping subject to reservation conditions; no unrestricted camping.",
    "userFacingCaution": "Nonrouting address-level reference; confirm permission, entrance and campsite before travel.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.996",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "US Census address geocoder; no individual pad or surveyed entrance claimed."
  },
  {
    "id": "ny-goldschein-homestead-camping",
    "name": "Goldschein’s Homestead — tent and RV camping",
    "lat": 41.816269174876,
    "lng": -74.761647443623,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Sullivan",
    "nearestTown": "Liberty",
    "owner": "Goldschein’s Homestead",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved tent and full-hookup RV camping",
    "cost": "Paid or conditional",
    "costDisplay": "Reserved camping; check rates",
    "description": "Operator advertises traditional camping, tents and RV sites with full hookups; advance booking and seasonal availability apply.",
    "website": "https://glamping.goldscheinshomestead.com/",
    "sourceUrl": "https://glamping.goldscheinshomestead.com/",
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=196+Revonah+Hill+Rd+Liberty+NY&benchmark=Public_AR_Current&format=json",
    "officialRulesUrl": "https://glamping.goldscheinshomestead.com/",
    "sources": [
      "https://glamping.goldscheinshomestead.com/",
      "https://goldscheinshomestead.com/contact/",
      "https://goldscheinshomestead.com/",
      "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=196+Revonah+Hill+Rd+Liberty+NY&benchmark=Public_AR_Current&format=json"
    ],
    "access": "Reserve with operator; confirm camping dates, terms and facilities.",
    "legalityStatus": "Operator explicitly offers overnight camping subject to reservation conditions; no unrestricted camping.",
    "userFacingCaution": "Nonrouting address-level reference; confirm permission, entrance and campsite before travel.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.996",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "US Census address geocoder; no individual pad or surveyed entrance claimed."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
