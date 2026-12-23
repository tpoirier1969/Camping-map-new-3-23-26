(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-st-joe-eagle-gold-creek",
    "name": "St. Joe River Eagle–Gold Creek — dispersed tent camping area",
    "lat": 47.194455,
    "lng": -115.505419,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "owner": "US Forest Service",
    "subtype": "Dispersed area reference",
    "cost": "Free / seasonal restrictions",
    "costDisplay": "Check current terms, permit, season and closures.",
    "description": "Forest wild and scenic management plan documents four dispersed tent camps between Eagle and Gold creeks. A 2024 overnight report describes seasonal no-camping period through mid-July; verify current dates and signs. Broad riverside tent area only, no exact pad or vehicle route.",
    "website": "https://www.fs.usda.gov/sites/nfs/files/r01/idahopanhandle/publication/St.%20Joe%20Wild%20and%20Scenic%20River%20Management%20Plan.pdf#page=29",
    "sourceUrl": "https://www.fs.usda.gov/sites/nfs/files/r01/idahopanhandle/publication/St.%20Joe%20Wild%20and%20Scenic%20River%20Management%20Plan.pdf#page=29",
    "coordinateSourceUrl": "https://thedyrt.com/camping/idaho/dispersed-site-on-st-joe-river-rd",
    "officialRulesUrl": "https://www.fs.usda.gov/r01/idahopanhandle/alerts",
    "currentConditionsUrl": "https://www.fs.usda.gov/r01/idahopanhandle/alerts",
    "sources": [
      "https://www.fs.usda.gov/sites/nfs/files/r01/idahopanhandle/publication/St.%20Joe%20Wild%20and%20Scenic%20River%20Management%20Plan.pdf#page=29",
      "https://thedyrt.com/camping/idaho/dispersed-site-on-st-joe-river-rd",
      "https://www.fs.usda.gov/r01/idahopanhandle/alerts",
      "https://www.fs.usda.gov/sites/nfs/files/legacy-media/idahopanhandle/St.%20Joe%20Ranger%20District%20MVUM%20Front.pdf"
    ],
    "access": "Nonrouting area or campground reference. Verify current legal access and approach separately.",
    "legalityStatus": "Agency or operator source confirms camping in this area; no exact individual pad or road permission inferred.",
    "userFacingCaution": "Nonrouting camping area or facility reference only; no exact individual campsite location.",
    "lastChecked": "2026-12-23",
    "dataCorrectionVersion": "v23.1.685",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Approximate area reference, no established individual pad."
  },
  {
    "id": "id-next-3x-livestock-horse-travelers",
    "name": "3X Livestock — horse-traveler overnight area",
    "lat": 42.56,
    "lng": -114.46,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Private operator",
    "subtype": "Named camping area or facility",
    "cost": "Paid / appointment",
    "costDisplay": "Check current terms, permit, season and closures.",
    "description": "Horse motel for traveling equestrians; directory reports power hookups for living-quarters trailers. Overnight rig permission and fee by appointment, not general camping. Approximate Twin Falls only, no private property route.",
    "website": "https://www.3xlivestock.com/services",
    "sourceUrl": "https://www.3xlivestock.com/services",
    "coordinateSourceUrl": "https://www.horsemotel.com/A1MobilePages/A3MobileIdahoThreeX.html",
    "officialRulesUrl": "https://www.3xlivestock.com/services",
    "currentConditionsUrl": "https://www.3xlivestock.com/services",
    "sources": [
      "https://www.3xlivestock.com/services",
      "https://www.horsemotel.com/A1MobilePages/A3MobileIdahoThreeX.html",
      "https://www.3xlivestock.com/ammenities"
    ],
    "access": "Nonrouting area or campground reference. Verify current legal access and approach separately.",
    "legalityStatus": "Agency or operator source confirms camping in this area; no exact individual pad or road permission inferred.",
    "userFacingCaution": "Nonrouting camping area or facility reference only; no exact individual campsite location.",
    "lastChecked": "2026-12-23",
    "dataCorrectionVersion": "v23.1.685",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Approximate community reference only."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
