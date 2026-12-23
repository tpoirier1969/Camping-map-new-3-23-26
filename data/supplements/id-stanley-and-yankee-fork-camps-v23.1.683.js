(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-dutchman-flat-designated",
    "name": "Dutchman Flat designated dispersed campground",
    "lat": 44.2657,
    "lng": -114.72039,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "boondocking",
    "categoryLabel": "Boondocking / dispersed",
    "owner": "US Forest Service",
    "subtype": "Dispersed area reference",
    "cost": "Free / check rules",
    "costDisplay": "Check current terms, permit, season and closures.",
    "description": "Named designated dispersed campground, distinct from nearby Elk Creek campground; FS-derived season May1-Nov30, observe official current occupancy and food storage restrictions. Broad established campground reference, no exact pad.",
    "website": "https://turnoutoverlanding.com/camping/r04-sawtooth",
    "sourceUrl": "https://turnoutoverlanding.com/camping/r04-sawtooth",
    "coordinateSourceUrl": "https://maps.campendium.com/us/stanley-id/camping-rv/dutchman-flat-designated-dispersed-camping",
    "officialRulesUrl": "https://www.fs.usda.gov/r04/sawtooth/alerts",
    "currentConditionsUrl": "https://www.fs.usda.gov/r04/sawtooth/alerts",
    "sources": [
      "https://turnoutoverlanding.com/camping/r04-sawtooth",
      "https://maps.campendium.com/us/stanley-id/camping-rv/dutchman-flat-designated-dispersed-camping",
      "https://www.fs.usda.gov/r04/sawtooth/alerts",
      "https://www.govinfo.gov/content/pkg/FR-1963-02-12/pdf/FR-1963-02-12.pdf#page=16"
    ],
    "access": "Nonrouting area or campground reference. Verify current legal access and approach separately.",
    "legalityStatus": "Agency or operator source confirms camping in this area; no exact individual pad or road permission inferred.",
    "userFacingCaution": "Nonrouting camping area or facility reference only; no exact individual campsite location.",
    "lastChecked": "2026-12-23",
    "dataCorrectionVersion": "v23.1.683",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Approximate area reference, no established individual pad."
  },
  {
    "id": "id-next-puzzler-gulch-yankee-fork",
    "name": "Puzzler Gulch / Yankee Fork — dispersed camping area",
    "lat": 44.383146,
    "lng": -114.70895,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "boondocking",
    "categoryLabel": "Boondocking / dispersed",
    "owner": "US Forest Service",
    "subtype": "Dispersed area reference",
    "cost": "Free / 14-day limit",
    "costDisplay": "Check current terms, permit, season and closures.",
    "description": "Documented overnight campers in 2021 and 2025 and federal EA confirms dispersed camping in corridor. Public forest area, 14-day stay limit order 04-13-23-009; check road conditions and designated restrictions. Nonrouting area guide, no exact pad or vehicle access asserted.",
    "website": "https://repository.library.noaa.gov/view/noaa/27138/noaa_27138_DS1.pdf#page=46",
    "sourceUrl": "https://repository.library.noaa.gov/view/noaa/27138/noaa_27138_DS1.pdf#page=46",
    "coordinateSourceUrl": "https://maps.campendium.com/us/stanley-id/nature/puzzler-gulch-dispersed-camping",
    "officialRulesUrl": "https://www.fs.usda.gov/r04/salmon-challis/alerts",
    "currentConditionsUrl": "https://www.fs.usda.gov/r04/salmon-challis/alerts",
    "sources": [
      "https://repository.library.noaa.gov/view/noaa/27138/noaa_27138_DS1.pdf#page=46",
      "https://maps.campendium.com/us/stanley-id/nature/puzzler-gulch-dispersed-camping",
      "https://www.fs.usda.gov/r04/salmon-challis/alerts",
      "https://www.youtube.com/watch?v=cS7VWxxOzW8"
    ],
    "access": "Nonrouting area or campground reference. Verify current legal access and approach separately.",
    "legalityStatus": "Agency or operator source confirms camping in this area; no exact individual pad or road permission inferred.",
    "userFacingCaution": "Nonrouting camping area or facility reference only; no exact individual campsite location.",
    "lastChecked": "2026-12-23",
    "dataCorrectionVersion": "v23.1.683",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Approximate area reference, no established individual pad."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
