(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-cardinal-campground",
    "name": "Cardinal Campground",
    "lat": 42.246554384603,
    "lng": -77.273586098981,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Steuben",
    "nearestTown": "Campbell",
    "owner": "Cardinal Campground",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved RV campground",
    "cost": "Paid or conditional",
    "costDisplay": "Confirm reservation rate",
    "description": "Operator offers seasonal and weekend RV camping with electric service, hot showers, dump station and fishing pond. 2027 season April 30\u2013September 30; two-night minimum (three on holidays). No tent sites. Cash or checks only.",
    "website": "https://cardinalcampground.com/",
    "sourceUrl": "https://cardinalcampground.com/",
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=7323%20Dee%20Road%20Campbell%20NY%2014821&benchmark=Public_AR_Current&format=json",
    "officialRulesUrl": "https://cardinalcampground.com/",
    "sources": [
      "https://cardinalcampground.com/",
      "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=7323%20Dee%20Road%20Campbell%20NY%2014821&benchmark=Public_AR_Current&format=json",
      "https://cardinalcampground.com/rates/",
      "https://www.iloveny.com/listing/cardinal-campground/44520/",
      "https://www.health.ny.gov/environmental/water/drinking/pws_contacts/steu_contacts.htm"
    ],
    "access": "Reserve with operator; obtain exact arrival instructions before travel.",
    "legalityStatus": "Private reserved overnight camping; no unrestricted camping.",
    "userFacingCaution": "Nonrouting address reference only; confirm exact entrance with operator.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.1003",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "US Census interpolated street-address reference, not surveyed entrance or campsite."
  },
  {
    "id": "ny-lake-demmon-recreation-area",
    "name": "Lake Demmon Recreation Area",
    "lat": 42.350578390882,
    "lng": -77.475583331078,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Steuben",
    "nearestTown": "Bath",
    "owner": "Lake Demmon Recreation Area",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved RV and tent campground",
    "cost": "Paid or conditional",
    "costDisplay": "Confirm reservation rate",
    "description": "State tourism confirms RV and tent camping at 9139 East Shore Road. Listings report full, partial and primitive sites for short or seasonal stays beside the lake. Confirm current availability and hookup options before travel.",
    "website": "https://www.iloveny.com/listing/lake-demmon-recreation-area/9056/",
    "sourceUrl": "https://www.iloveny.com/listing/lake-demmon-recreation-area/9056/",
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=9139%20East%20Shore%20Road%20Bath%20NY%2014810&benchmark=Public_AR_Current&format=json",
    "officialRulesUrl": "https://www.iloveny.com/listing/lake-demmon-recreation-area/9056/",
    "sources": [
      "https://www.iloveny.com/listing/lake-demmon-recreation-area/9056/",
      "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=9139%20East%20Shore%20Road%20Bath%20NY%2014810&benchmark=Public_AR_Current&format=json",
      "https://www.allstays.com/Campgrounds-details/25495.htm",
      "https://www.campgroundviews.com/campground/lake-demmon-recreation-area",
      "https://maps.campendium.com/us/bath-ny/nature/lake-demmon-campground",
      "https://www.health.ny.gov/environmental/water/drinking/pws_contacts/steu_contacts.htm"
    ],
    "access": "Reserve with operator; obtain exact arrival instructions before travel.",
    "legalityStatus": "Private reserved overnight camping; no unrestricted camping.",
    "userFacingCaution": "Nonrouting address reference only; confirm exact entrance with operator.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.1003",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "US Census interpolated street-address reference, not surveyed entrance or campsite."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
