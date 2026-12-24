(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-soldier-lakes-basin",
    "name": "Soldier Lakes Basin — Frank Church backpack camping area",
    "lat": 44.5292029,
    "lng": -115.1988667,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Salmon-Challis National Forest",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Hike-in public backcountry camping area",
    "cost": "Free",
    "costDisplay": "Free dispersed camping / check rules",
    "description": "Independent overnight trip report and 2023 account of several established campsite spots at Soldier Lakes. Official USFS Soldier Basin trail #013 condition document describes campsite selection for stock; 2026 trail work confirms wilderness trail context. No road access, no exact campsite. Verify current rules and availability before travel.",
    "website": "https://swansondigital.com/2023/04/13/joesephus_lake_campground/",
    "sourceUrl": "https://swansondigital.com/2023/04/13/joesephus_lake_campground/",
    "coordinateSourceUrl": "https://geo.mytopo.com/feature/idaho/custer/lake/390823/soldier-lakes/",
    "officialRulesUrl": "https://www.fs.usda.gov/media/112538#page=2",
    "sources": [
      "https://swansondigital.com/2023/04/13/joesephus_lake_campground/",
      "https://www.fs.usda.gov/media/112538#page=2",
      "https://www.reddit.com/r/WildernessBackpacking/comments/1vaxzxz",
      "https://idahotrailsassociation.org/event/2026-soldier-lakes-basin/",
      "https://www.fs.usda.gov/Internet/FSE_DOCUMENTS/stelprdb5362726.pdf#page=1",
      "https://www.fs.usda.gov/r04/salmon-challis/alerts"
    ],
    "access": "Hike-in only",
    "legalityStatus": "Documented public wilderness camping area; verify current conditions and local orders.",
    "userFacingCaution": "Not an exact campsite; verify public forest access and trail orders.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.742",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Mapped lake basin, not an individual campsite"
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
