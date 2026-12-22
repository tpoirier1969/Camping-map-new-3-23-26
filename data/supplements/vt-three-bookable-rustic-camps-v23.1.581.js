(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.581",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Publicly marketed named operator",
    "subtype": "reservation-only camping",
    "cost": "Paid",
    "costDisplay": "Check current booking and camping terms.",
    "access": "Advance booking required; operator supplies actual location and access.",
    "legalityStatus": "Named host openly markets actual overnight camping.",
    "userFacingCaution": "Municipality reference only; no road routing or drop-in camping.",
    "locationPrecision": "General municipality reference, not exact property or campsite.",
    "id": "vt-camp-wizby",
    "name": "Camp Wizby VT",
    "lat": 43.78,
    "lng": -72.71,
    "website": "https://www.hipcamp.com/en-US/land/vermont-camp-wizby-vt-88lhvmym",
    "sourceUrl": "https://www.hipcamp.com/en-US/land/vermont-camp-wizby-vt-88lhvmym",
    "officialRulesUrl": "https://www.hipcamp.com/en-US/land/vermont-camp-wizby-vt-88lhvmym",
    "coordinateSourceUrl": "https://edits.nationalmap.gov/apps/gaz-domestic/public/",
    "sources": [
      "https://www.hipcamp.com/en-US/land/vermont-camp-wizby-vt-88lhvmym",
      "https://www.campwizbyvt.com/",
      "https://schooloftheforest.com/2026/08/17/free-outdoor-living-skills-workshop-at-camp-wizby-in-vt/"
    ],
    "description": "Short walk-in booked tent camps, potable water and seasonal shared kitchen; confirm toilet facilities and host rules."
  },
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.581",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Publicly marketed named operator",
    "subtype": "reservation-only camping",
    "cost": "Paid",
    "costDisplay": "Check current booking and camping terms.",
    "access": "Advance booking required; operator supplies actual location and access.",
    "legalityStatus": "Named host openly markets actual overnight camping.",
    "userFacingCaution": "Municipality reference only; no road routing or drop-in camping.",
    "locationPrecision": "General municipality reference, not exact property or campsite.",
    "id": "vt-la-lu-farm",
    "name": "La Lu Farm Camp Site",
    "lat": 44.11,
    "lng": -72.85,
    "website": "https://www.hipcamp.com/en-US/land/vermont-la-lu-farm-camp-site-glz9hl99?amenities=toilet",
    "sourceUrl": "https://www.hipcamp.com/en-US/land/vermont-la-lu-farm-camp-site-glz9hl99?amenities=toilet",
    "officialRulesUrl": "https://www.hipcamp.com/en-US/land/vermont-la-lu-farm-camp-site-glz9hl99?amenities=toilet",
    "coordinateSourceUrl": "https://edits.nationalmap.gov/apps/gaz-domestic/public/",
    "sources": [
      "https://www.hipcamp.com/en-US/land/vermont-la-lu-farm-camp-site-glz9hl99?amenities=toilet"
    ],
    "description": "Named current host advertises four BYO tent sites plus yurt, short walk, shared barn bathroom/shower, water; no pets."
  },
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.581",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Publicly marketed named operator",
    "subtype": "reservation-only camping",
    "cost": "Paid",
    "costDisplay": "Check current booking and camping terms.",
    "access": "Advance booking required; operator supplies actual location and access.",
    "legalityStatus": "Named host openly markets actual overnight camping.",
    "userFacingCaution": "Municipality reference only; no road routing or drop-in camping.",
    "locationPrecision": "General municipality reference, not exact property or campsite.",
    "id": "vt-peaceful-country-haven",
    "name": "Peaceful Country Haven",
    "lat": 44.12,
    "lng": -73.15,
    "website": "https://www.hipcamp.com/en-US/land/vermont-peaceful-country-haven-1xmh2jw0",
    "sourceUrl": "https://www.hipcamp.com/en-US/land/vermont-peaceful-country-haven-1xmh2jw0",
    "officialRulesUrl": "https://www.hipcamp.com/en-US/land/vermont-peaceful-country-haven-1xmh2jw0",
    "coordinateSourceUrl": "https://edits.nationalmap.gov/apps/gaz-domestic/public/",
    "sources": [
      "https://www.hipcamp.com/en-US/land/vermont-peaceful-country-haven-1xmh2jw0"
    ],
    "description": "One dedicated booked tent/RV campsite, reported 2WD access and up to 45ft, pit toilet, water, fire ring; no hookups. Confirm fit and access."
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
