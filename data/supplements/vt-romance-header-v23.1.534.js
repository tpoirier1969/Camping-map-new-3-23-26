(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-gmnf-romance-header-fr224",
    "name": "Romance Header FR224 Camping Area",
    "lat": 43.870812,
    "lng": -73.00898,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "owner": "US Forest Service — Green Mountain National Forest",
    "subtype": "primitive forest camping area, vehicle access unverified",
    "cost": "Free",
    "costDisplay": "Free primitive national forest camping where permitted; check current orders.",
    "description": "Forest Service general forest camping guide identifies a meadow near the end of FR224 in Goshen, reached via Flora White Road. The secondary directory map is a corridor reference, not a verified campsite.",
    "website": "https://www.fs.usda.gov/Internet/FSE_MEDIA/stelprdb5318739.pdf",
    "sourceUrl": "https://www.fs.usda.gov/Internet/FSE_MEDIA/stelprdb5318739.pdf",
    "coordinateSourceUrl": "https://www.allstays.com/Campgrounds-details/31871.htm",
    "officialRulesUrl": "https://www.fs.usda.gov/r09/gmfl/alerts/special-orders-and-closures-green-mountain-national-forest",
    "sources": [
      "https://www.fs.usda.gov/Internet/FSE_MEDIA/stelprdb5318739.pdf",
      "https://www.allstays.com/Campgrounds-details/31871.htm",
      "https://www.fs.usda.gov/media/247919",
      "https://www.fs.usda.gov/r09/gmfl/alerts/special-orders-and-closures-green-mountain-national-forest"
    ],
    "access": "Check current MVUM and posted closures; plan on pedestrian access only unless legal vehicle approach is independently established.",
    "legalityStatus": "Forest Service named camping area; current approach and exact campsite not verified",
    "userFacingCaution": "No driving directions or claim of RV access; follow posted closures and land boundaries. Not an exact pad.",
    "locationPrecision": "AllStays published map reference, approximately the FR224 meadow area; not exact",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.534",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
