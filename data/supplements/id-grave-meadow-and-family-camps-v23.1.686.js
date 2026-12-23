(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-grave-meadow-selway",
    "name": "Grave Meadow — Selway-Bitterroot hike-in camping area",
    "lat": 45.963,
    "lng": -115.074,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "owner": "US Forest Service",
    "subtype": "Dispersed area reference",
    "cost": "Free / check wilderness rules",
    "costDisplay": "Check current terms, permit, season and closures.",
    "description": "A multi-day backpacker described usable camping and water at Grave Meadow along Trail517; locator is approximate historic meadow reference, not a standing facility. No route or water-quality promise; use durable camps away from wet meadow vegetation.",
    "website": "https://www.pnwsota.org/activation-reports/ae7ap/2025-10-01/highline-ridge-id-august-2020",
    "sourceUrl": "https://www.pnwsota.org/activation-reports/ae7ap/2025-10-01/highline-ridge-id-august-2020",
    "coordinateSourceUrl": "https://firelookout.org/lookouts/us/id/",
    "officialRulesUrl": "https://www.fs.usda.gov/r01/nezperce-clearwater/alerts",
    "currentConditionsUrl": "https://www.fs.usda.gov/r01/nezperce-clearwater/alerts",
    "sources": [
      "https://www.pnwsota.org/activation-reports/ae7ap/2025-10-01/highline-ridge-id-august-2020",
      "https://firelookout.org/lookouts/us/id/",
      "https://www.fs.usda.gov/r01/nezperce-clearwater/alerts",
      "https://www.idahoaclimbingguide.com/bookupdates/indian-peak-7728-mike-hays/"
    ],
    "access": "Nonrouting area or campground reference. Verify current legal access and approach separately.",
    "legalityStatus": "Agency or operator source confirms camping in this area; no exact individual pad or road permission inferred.",
    "userFacingCaution": "Nonrouting camping area or facility reference only; no exact individual campsite location.",
    "lastChecked": "2026-12-23",
    "dataCorrectionVersion": "v23.1.686",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Approximate area reference, no established individual pad."
  },
  {
    "id": "id-next-ross-point-family-camp",
    "name": "Ross Point Camp — family-program tent and RV camping",
    "lat": 47.71,
    "lng": -116.95,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Private camp operator",
    "subtype": "Named camping area or facility",
    "cost": "Paid / program registration only",
    "costDisplay": "Check current terms, permit, season and closures.",
    "description": "Family camp program explicitly offers RV/tent accommodation area. Camping only for registered program guests; not a transient drop-in campground. Coarse public Post Falls location, verify registration dates.",
    "website": "https://rosspoint.org/familycamp/",
    "sourceUrl": "https://rosspoint.org/familycamp/",
    "coordinateSourceUrl": "https://rosspoint.org/contact/",
    "officialRulesUrl": "https://rosspoint.org/familycamp/",
    "currentConditionsUrl": "https://rosspoint.org/familycamp/",
    "sources": [
      "https://rosspoint.org/familycamp/",
      "https://rosspoint.org/contact/"
    ],
    "access": "Nonrouting area or campground reference. Verify current legal access and approach separately.",
    "legalityStatus": "Agency or operator source confirms camping in this area; no exact individual pad or road permission inferred.",
    "userFacingCaution": "Nonrouting camping area or facility reference only; no exact individual campsite location.",
    "lastChecked": "2026-12-23",
    "dataCorrectionVersion": "v23.1.686",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Approximate community reference only."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
for(const row of state){if(row.id==="id-next-city-rocks-rv"){const note=" Same operator offers separately bookable nearby Juniper tent/van sites and yurts, across the road; check operator for details.";if(!row.description.includes(note.trim()))row.description+=note;row.sources=[...new Set([...(row.sources||[]),"https://cityofrocksretreat.com/","https://www.hipcamp.com/en-US/land/nevada-city-of-rocks-retreat-dw9hdj9m"])];}}
})();
