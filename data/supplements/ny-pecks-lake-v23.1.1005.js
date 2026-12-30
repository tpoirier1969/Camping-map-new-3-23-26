(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-pecks-lake-campground",
    "name": "Peck's Lake Campground",
    "lat": 43.099579190042,
    "lng": -74.432325592336,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Fulton",
    "nearestTown": "Gloversville",
    "owner": "Peck's Lake Enterprises",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved RV and tent campground",
    "cost": "Paid or conditional",
    "costDisplay": "Confirm reservation rate",
    "description": "State tourism identifies short-term tent and RV camping at Peck’s Lake; 2026 APA permit documents the existing 78-site campground. Address 180 Peck Lake Road. Confirm seasonal operation and availability.",
    "website": "https://www.iloveny.com/listing/pecks-lake-family-fishing-vacationland-%26-marina/4431/",
    "sourceUrl": "https://www.iloveny.com/listing/pecks-lake-family-fishing-vacationland-%26-marina/4431/",
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=180%20Peck%20Lake%20Rd%20Gloversville%20NY&benchmark=Public_AR_Current&format=json",
    "officialRulesUrl": "https://www.iloveny.com/listing/pecks-lake-family-fishing-vacationland-%26-marina/4431/",
    "sources": [
      "https://www.iloveny.com/listing/pecks-lake-family-fishing-vacationland-%26-marina/4431/",
      "https://apa.ny.gov/files/permits/issued/2026/08/P2019-0186A-Permit-Final.pdf#page=2",
      "https://business.fultonmontgomeryny.org/list/member/peck-s-lake-enterprises-inc-790",
      "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=180%20Peck%20Lake%20Rd%20Gloversville%20NY&benchmark=Public_AR_Current&format=json"
    ],
    "access": "Reserve with operator; obtain exact arrival instructions.",
    "legalityStatus": "Private reserved overnight camping; no unrestricted camping.",
    "userFacingCaution": "Nonrouting address reference only; confirm exact entrance with operator.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.1005",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "US Census interpolated street-address reference, not surveyed entrance or campsite."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
