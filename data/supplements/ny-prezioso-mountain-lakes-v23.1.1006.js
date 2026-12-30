(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-prezioso-mountain-lakes-park",
    "name": "Sal J. Prezioso Mountain Lakes Park — reserved rustic camping",
    "lat": 41.30900093,
    "lng": -73.56900055,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Westchester",
    "nearestTown": "North Salem",
    "owner": "Westchester County Parks",
    "layer": "rustic",
    "categoryLabel": "Rustic campgrounds",
    "subtype": "County park reserved rustic campsites",
    "cost": "Paid or conditional",
    "costDisplay": "Confirm camping fee and reservation requirements",
    "description": "County tourism lists camping in the 1,082-acre park; Lewisboro Land Trust reports eleven separated campsites, and the campground listing describes rustic lean-tos and trails. Day/sleepaway camps operate seasonally; confirm individual camping dates, fee and current access before travel. 201 Hawley Road.",
    "website": "https://www.visitwestchesterny.com/listing/sal-j-prezioso-mountain-lakes-park/162/",
    "sourceUrl": "https://www.visitwestchesterny.com/listing/sal-j-prezioso-mountain-lakes-park/162/",
    "coordinateSourceUrl": "https://thedyrt.com/camping/new-york/new-york-sal-j-prezioso-mountain-lakes-park",
    "officialRulesUrl": "https://parks.westchestergov.com/sal-j-prezioso-mountain-lakes",
    "sources": [
      "https://www.visitwestchesterny.com/listing/sal-j-prezioso-mountain-lakes-park/162/",
      "https://fieldguide.lewisborolandtrust.org/article/mountain-lakes-park/",
      "https://westchesternorth.com/listing/mt-lakes-park/",
      "https://thedyrt.com/camping/new-york/new-york-sal-j-prezioso-mountain-lakes-park",
      "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=201%20Hawley%20Rd%20North%20Salem%20NY%2010560&benchmark=Public_AR_Current&format=json"
    ],
    "access": "Reserve with park office; camping gear/access mode varies by assigned campsite.",
    "legalityStatus": "County park camping by reservation; do not camp elsewhere in the park.",
    "userFacingCaution": "Nonrouting campground reference only; obtain exact entrance and campsite instructions from the park office.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.1006",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published campground reference, not surveyed entrance or individual pad."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
