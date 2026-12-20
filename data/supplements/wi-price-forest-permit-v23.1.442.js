(function(){
 'use strict';
 const item=window.CAMPING_STATE_DATA?.WI?.find(x=>x.id==="wi-price-county-forest-dispersed-area-v23113");
 if (!item) return;
 Object.assign(item, {
  "nonRoutingReference": true,
  "exactCampsiteLocation": false,
  "sourceName": "Price County Forestry & Parks current permit form and recreation plan",
  "website": "https://www.co.price.wi.us/184/Forms-Permits",
  "sourceUrl": "https://www.co.price.wi.us/DocumentCenter/View/145/Dispersed-Camping-Permit",
  "officialRulesUrl": "https://www.co.price.wi.us/DocumentCenter/View/145/Dispersed-Camping-Permit",
  "sources": [
    "https://www.co.price.wi.us/DocumentCenter/View/145/Dispersed-Camping-Permit",
    "https://www.co.price.wi.us/184/Forms-Permits",
    "https://www.co.price.wi.us/DocumentCenter/View/6003/Chapter-900-Recreation#page=5"
  ],
  "cost": "Free with approved permit.",
  "costDisplay": "Free; obtain a site-specific permit from Price County before camping.",
  "permitRequired": "Yes. Use the county’s Special Camp Registration form and camp only at the approved location.",
  "access": "Use legally open roads only and keep roads, trails, gates and rights-of-way clear. The marker is not a campsite, trailhead or route to county forest land.",
  "description": "Price County allows free dispersed camping on its county forest with a permit for an approved location. Allow for the quarter-mile buffer around campgrounds, day-use areas and boat landings. The county form limits each site to three camping units.",
  "userFacingCaution": "Use the county permit to confirm the actual location, access and any local restrictions. Do not navigate to the reference coordinate.",
  "popupNote": "Free with a site-specific county permit. Up to 14 days per permit. No camping within a quarter mile of developed campgrounds, day-use areas or boat landings.",
  "locationPrecision": "Representative Price County Forest rule guide; not a boundary, entrance or campsite.",
  "verificationStatus": "verified-county-permit-nonrouting",
  "lastChecked": "2026-12-20",
  "dataCorrectionVersion": "v23.1.442"
});
})();
