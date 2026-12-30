(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-oxbow-campsites",
    "name": "Oxbow Campsites",
    "lat": 42.025960336559,
    "lng": -75.11727583857,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Delaware",
    "nearestTown": "East Branch",
    "owner": "Oxbow Campsites",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved RV and tent campground",
    "cost": "Paid or conditional",
    "costDisplay": "Confirm reservation rate",
    "description": "State tourism lists 110 sites at 3026 Route 30 on the Delaware River, most with hookups, fire rings and picnic tables. Seasonal operation; confirm availability with operator.",
    "website": "https://www.iloveny.com/listing/oxbow-campsites/4425/",
    "sourceUrl": "https://www.iloveny.com/listing/oxbow-campsites/4425/",
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=3026%20State%20Route%2030%20East%20Branch%20NY%2013756&benchmark=Public_AR_Current&format=json",
    "officialRulesUrl": "https://www.iloveny.com/listing/oxbow-campsites/4425/",
    "sources": [
      "https://www.iloveny.com/listing/oxbow-campsites/4425/",
      "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=3026%20State%20Route%2030%20East%20Branch%20NY%2013756&benchmark=Public_AR_Current&format=json",
      "https://www.health.ny.gov/environmental/water/drinking/pws_contacts/dela_contacts.htm",
      "https://maps.campendium.com/us/east-branch-ny/camping-rv/oxbow-campsites",
      "https://campgrounds.rvlife.com/regions/new-york/east-branch/oxbow-campsites-10856"
    ],
    "access": "Reserve with operator; obtain exact arrival instructions before travel.",
    "legalityStatus": "Private reserved overnight camping; no unrestricted camping.",
    "userFacingCaution": "Nonrouting address reference only; confirm exact entrance with operator.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.1004",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "US Census interpolated street-address reference, not surveyed entrance or campsite."
  },
  {
    "id": "ny-hidden-meadows-boonville",
    "name": "Hidden Meadows Campground",
    "lat": 43.454809,
    "lng": -75.302911,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Oneida",
    "nearestTown": "Boonville",
    "owner": "Hidden Meadows Campground",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved RV and tent campground",
    "cost": "Paid or conditional",
    "costDisplay": "Confirm reservation rate",
    "description": "Family-run campground offers nightly tents and RVs, as well as seasonal stays, with water, sewer and 30/50 amp service. 8834 Hennessey Road. Confirm current seasonal opening and availability.",
    "website": "https://thedyrt.com/camping/new-york/hidden-meadows-campground",
    "sourceUrl": "https://thedyrt.com/camping/new-york/hidden-meadows-campground",
    "coordinateSourceUrl": "https://thedyrt.com/camping/new-york/hidden-meadows-campground",
    "officialRulesUrl": "https://thedyrt.com/camping/new-york/hidden-meadows-campground",
    "sources": [
      "https://thedyrt.com/camping/new-york/hidden-meadows-campground",
      "https://runsignup.com/Race/NY/Boonville/TugHillExtremeAdventure",
      "https://campgrounds.rvlife.com/regions/new-york/boonville/hidden-meadows-campground-249604"
    ],
    "access": "Reserve with operator; obtain exact arrival instructions before travel.",
    "legalityStatus": "Private reserved overnight camping; no unrestricted camping.",
    "userFacingCaution": "Nonrouting address reference only; confirm exact entrance with operator.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.1004",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published campground reference, not surveyed entrance or campsite."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
