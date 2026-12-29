(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-lighthouse-landing-marathon",
    "name": "Lighthouse Landing Campground",
    "lat": 42.383087,
    "lng": -76.002477,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Broome",
    "nearestTown": "Marathon",
    "owner": "Lighthouse Landing Campground",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved private tent/RV campground",
    "cost": "Paid or conditional",
    "costDisplay": "Check reservation rate",
    "description": "Operator offers tent/RV camping, Tioughnioga River frontage at 3780 US-11, Marathon postal address. Check seasonal availability, rules and rates.",
    "website": "https://lighthouselandings.org/",
    "sourceUrl": "https://lighthouselandings.org/",
    "coordinateSourceUrl": "https://maps.campendium.com/us/marathon-ny/camping-rv/lighthouse-landing-campground",
    "officialRulesUrl": "https://lighthouselandings.org/rules/",
    "sources": [
      "https://lighthouselandings.org/",
      "https://maps.campendium.com/us/marathon-ny/camping-rv/lighthouse-landing-campground",
      "https://lighthouselandings.org/rules/",
      "https://lighthouselandings.org/amenities",
      "https://www.iloveny.com/listing/lighthouse-landing/10383/"
    ],
    "access": "Reserve with operator; confirm exact placement and arrival instructions.",
    "legalityStatus": "Operator explicitly offers overnight camping subject to reservation; no unrestricted camping.",
    "userFacingCaution": "Nonrouting reference only; not an individual pad or verified road direction.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.1000",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published facility reference; corroborated listing coordinates and matching street address, no pad/entrance verified."
  },
  {
    "id": "ny-camp-kazooli-norwich",
    "name": "Camp Kazooli — rustic tent camping",
    "lat": 42.551494825002,
    "lng": -75.672654555806,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Chenango",
    "nearestTown": "Norwich",
    "owner": "Camp Kazooli",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved rustic tent camping",
    "cost": "Paid or conditional",
    "costDisplay": "$35/night advertised tent rate; check reservation",
    "description": "Operator lists bookable tent site #12 at $35/night and rustic cabins, 1362 County Road 10. RV sites marked coming soon; do not assume RV availability. Check operator rules and facilities before travel.",
    "website": "https://www.campkazooli.com/copy-of-cabin-rentals",
    "sourceUrl": "https://www.campkazooli.com/copy-of-cabin-rentals",
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=1362%20County%20Road%2010%20Norwich%20NY%2013815&benchmark=Public_AR_Current&format=json",
    "officialRulesUrl": "https://www.campkazooli.com/faqs",
    "sources": [
      "https://www.campkazooli.com/copy-of-cabin-rentals",
      "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=1362%20County%20Road%2010%20Norwich%20NY%2013815&benchmark=Public_AR_Current&format=json",
      "https://www.campkazooli.com/faqs",
      "https://www.campkazooli.com/",
      "https://nylocal.online/chenango-county/businesses/camp-kazooli"
    ],
    "access": "Reserve with operator; confirm exact placement and arrival instructions.",
    "legalityStatus": "Operator explicitly offers overnight camping subject to reservation; no unrestricted camping.",
    "userFacingCaution": "Nonrouting reference only; not an individual pad or verified road direction.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.1000",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "US Census TIGER address-range interpolation, not surveyed property entrance or tent site."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
