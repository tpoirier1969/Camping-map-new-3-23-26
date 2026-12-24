(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-grindstone-organic-blueberry-pond",
    "name": "Grindstone Farm — Organic Blueberry Pond camping",
    "lat": 43.506773139796,
    "lng": -76.108770267431,
    "stateCode": "NY",
    "stateName": "New York",
    "owner": "Private campground/operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved camping",
    "cost": "Paid/verify",
    "costDisplay": "Paid reservation; confirm current fees.",
    "description": "Private rustic camping beside a blueberry pond on a working organic farm; host offers reserved camping through Hipcamp. Seasonal muddy road conditions can affect access. Confirm booking, current conditions and directions with the operator; not the nearby Streamside RV park.",
    "website": "https://www.hipcamp.com/en-US/land/new-york-camp-on-the-organic-blueberry-pond-nelh1em8",
    "sourceUrl": "https://grindstonefarm.com/our-story/",
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=780%20County%20Route%2028%20Pulaski%20NY%2013142&benchmark=Public_AR_Current&format=json",
    "sources": [
      "https://grindstonefarm.com/our-story/",
      "https://grindstonefarm.com/contact/",
      "https://www.hipcamp.com/en-US/land/new-york-camp-on-the-organic-blueberry-pond-nelh1em8",
      "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=780%20County%20Route%2028%20Pulaski%20NY%2013142&benchmark=Public_AR_Current&format=json"
    ],
    "officialRulesUrl": "https://www.hipcamp.com/en-US/land/new-york-camp-on-the-organic-blueberry-pond-nelh1em8",
    "access": "Reservation or prior permission required; obtain route from operator.",
    "legalityStatus": "Current operator explicitly offers reserved camping; eligibility and seasonal rules apply.",
    "userFacingCaution": "Nonrouting reference only; do not use as an exact campsite or roadway direction.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.846",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "US Census TIGER interpolated public farm road-address reference; not a campsite or entrance."
  },
  {
    "id": "ny-lewis-county-k-deer-river",
    "name": "Lewis County Area K — Deer River reserved remote tent camping",
    "lat": 43.7475471032281,
    "lng": -75.7540431803334,
    "stateCode": "NY",
    "stateName": "New York",
    "owner": "Lewis County",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / backpack camping",
    "subtype": "Reserved remote tent camping",
    "cost": "Paid/verify",
    "costDisplay": "Paid reservation; confirm current fees.",
    "description": "County remote tent camping reservation listing identifies Area K at Deer River south of Worth Road. The county map indicates a picnic-area reference near Deer River; no campsite symbol is shown. Obtain exact reserved camping location and lawful approach directly through county booking; do not camp at the mapped picnic symbol on the basis of the symbol alone.",
    "website": "https://www.campspot.com/park/singing-waters-campground-greig-ny",
    "sourceUrl": "https://www.campspot.com/park/singing-waters-campground-greig-ny",
    "coordinateSourceUrl": "https://lewiscountyny.gov/wp-content/uploads/2025/03/Area-K-Worth.pdf",
    "sources": [
      "https://www.campspot.com/park/singing-waters-campground-greig-ny",
      "https://lewiscountyny.gov/wp-content/uploads/2025/03/Area-K-Worth.pdf"
    ],
    "officialRulesUrl": "https://www.campspot.com/park/singing-waters-campground-greig-ny",
    "access": "County remote tent reservation required; hike-in/confirm legal access with county.",
    "legalityStatus": "County reservation inventory explicitly identifies remote tent camping; campsite and access must be confirmed.",
    "userFacingCaution": "Nonrouting reference only; do not use as an exact campsite or roadway direction.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.846",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Approximate official county GeoPDF picnic vicinity; area context only, not a campsite, landing or routing point."
  }
];
const ids=new Set(state.map(x=>x.id));for(const row of rows){if(!ids.has(row.id)){state.push(row);ids.add(row.id);}}
})();
