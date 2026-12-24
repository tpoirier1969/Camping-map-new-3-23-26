(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-lake-bonaparte-marina-campground",
    "name": "Lake Bonaparte Marina & Campground (formerly Van Heuvel II)",
    "lat": 44.14027999999999,
    "lng": -75.37905,
    "stateCode": "NY",
    "stateName": "New York",
    "owner": "Private campground operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "RV campground",
    "cost": "Paid",
    "costDisplay": "Confirm current rates with campground.",
    "description": "Current operator advertises campground reservations and power hookups. State tourism under the former Van Heuvel II name confirms daily, weekly or monthly rental. Confirm seasonal availability directly.",
    "website": "https://lakebonapartemarina.com/",
    "sourceUrl": "https://lakebonapartemarina.com/",
    "coordinateSourceUrl": "https://thedyrt.com/camping/new-york/lake-bonaparte-marina-campground",
    "sources": [
      "https://lakebonapartemarina.com/",
      "https://thedyrt.com/camping/new-york/lake-bonaparte-marina-campground",
      "https://www.iloveny.com/listing/van-heuvel-ii-campsites/4562/",
      "https://www.campgroundviews.com/campground/lake-bonaparte-marina-and-campground"
    ],
    "officialRulesUrl": "https://lakebonapartemarina.com/",
    "access": "Confirm availability and permission with operator; nonrouting reference only.",
    "legalityStatus": "Operator or current formal campground booking and tourism listing document overnight camping.",
    "userFacingCaution": "Nonrouting reference only; do not use as an exact campsite or roadway direction.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.858",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published campsite directory facility reference, not individual pad."
  },
  {
    "id": "ny-sportsmans-hideaway-chaumont",
    "name": "Sportsmans Hideaway RV Park & Campground",
    "lat": 44.10228,
    "lng": -76.10389,
    "stateCode": "NY",
    "stateName": "New York",
    "owner": "Private campground operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Tent and RV campground",
    "cost": "Paid",
    "costDisplay": "Confirm current rates with campground.",
    "description": "Operator identifies transient and seasonal RV stays and tent/glamping camping, with a booking link. Located at 30167 County Road 179, a distinct property from the nearby operator-affiliated Chaumont River facility at 28653.",
    "website": "https://www.sportsmanshideaway.com/",
    "sourceUrl": "https://www.sportsmanshideaway.com/",
    "coordinateSourceUrl": "https://www.rvparky.com/location/sportsmans-hideaway-rv-park-chaumont-new-york",
    "sources": [
      "https://www.sportsmanshideaway.com/",
      "https://www.rvparky.com/location/sportsmans-hideaway-rv-park-chaumont-new-york",
      "https://www.chaumontriverrvpark.com/",
      "https://www.allstays.com/truckstops-details/822148.php"
    ],
    "officialRulesUrl": "https://www.sportsmanshideaway.com/",
    "access": "Confirm availability and permission with operator; nonrouting reference only.",
    "legalityStatus": "Operator or current formal campground booking and tourism listing document overnight camping.",
    "userFacingCaution": "Nonrouting reference only; do not use as an exact campsite or roadway direction.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.858",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published campsite directory facility reference, not individual pad."
  }
];
const ids=new Set(state.map(x=>x.id));for(const row of rows){if(!ids.has(row.id)){state.push(row);ids.add(row.id);}}
})();
