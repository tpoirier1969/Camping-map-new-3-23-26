(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-gmnf-danby-mount-tabor-fr10",
    "name": "Danby–Mount Tabor FR10 Dispersed Camping Area",
    "lat": 43.291748,
    "lng": -72.878584,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "owner": "US Forest Service — Green Mountain National Forest",
    "subtype": "free dispersed corridor guide; vehicle approach not verified",
    "cost": "Free",
    "costDisplay": "Free primitive forest camping in eligible areas; check current conditions.",
    "description": "Forest Service lists several dispersed campsites along Forest Road 10 between Danby and Landgrove. Community mapping also describes a site near the end of FR279A, which is not a verified vehicle camping pin.",
    "website": "https://www.fs.usda.gov/Internet/FSE_MEDIA/stelprdb5318739.pdf",
    "sourceUrl": "https://www.fs.usda.gov/Internet/FSE_MEDIA/stelprdb5318739.pdf",
    "coordinateSourceUrl": "https://www.allstays.com/Campgrounds-details/37307.htm",
    "officialRulesUrl": "https://www.fs.usda.gov/r09/gmfl/alerts/special-orders-and-closures-green-mountain-national-forest",
    "sources": [
      "https://www.fs.usda.gov/Internet/FSE_MEDIA/stelprdb5318739.pdf",
      "https://www.allstays.com/Campgrounds-details/37307.htm",
      "https://andyarthur.org/p/137700",
      "https://trailsnh.com/hike/n/1882249822/Camp-Site-279A-1-VT",
      "https://www.fs.usda.gov/media/247919",
      "https://www.fs.usda.gov/r09/gmfl/alerts/special-orders-and-closures-green-mountain-national-forest"
    ],
    "access": "Use public lands, established legal sites and current MVUM; road and spur access not confirmed. Walk in where vehicle travel is not permitted.",
    "legalityStatus": "USFS explicitly identifies dispersed camping corridor; exact pad and current access unverified",
    "userFacingCaution": "Area camping reference only; no navigation to an exact site or assurance of vehicle access. Seasonal closure and land boundaries must be checked.",
    "locationPrecision": "Published secondary directory corridor marker, explicitly approximate",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.535",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
