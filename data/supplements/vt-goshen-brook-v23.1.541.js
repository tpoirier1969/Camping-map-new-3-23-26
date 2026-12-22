(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-gmnf-goshen-brook-fr67",
    "name": "Brooks Road (Goshen Brook FR67) Primitive Camping Area",
    "lat": 43.9024983,
    "lng": -72.9839688,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "owner": "US Forest Service — Green Mountain National Forest",
    "subtype": "free primitive forest camping area; exact site and vehicle access unverified",
    "cost": "Free",
    "costDisplay": "Free primitive camping where permitted; check current orders.",
    "description": "Forest Service general forest camping guide identifies campsites along Brooks Road and near an open area beyond the turnaround at the end of FR67 off Route 125 in Ripton. Official motor vehicle road geometry identifies the approximate southern terminus, not a verified campsite. Road season listed May 1–December 15.",
    "website": "https://www.fs.usda.gov/Internet/FSE_MEDIA/stelprdb5318739.pdf#page=1",
    "sourceUrl": "https://www.fs.usda.gov/Internet/FSE_MEDIA/stelprdb5318739.pdf#page=1",
    "coordinateSourceUrl": "https://apps.fs.usda.gov/ArcX/rest/services/EDW/EDW_MVUM_02/MapServer/1/query?where=upper%28name%29%20like%20%27%25GOSHEN%25BROOK%25%27&outFields=id%2Cname%2Cpassengervehicle_datesopen%2Cmotorhome_datesopen%2Cseasonal%2Cadminorg&f=json&outSR=4326&returnGeometry=true",
    "officialRulesUrl": "https://www.fs.usda.gov/r09/gmfl/alerts/special-orders-and-closures-green-mountain-national-forest",
    "sources": [
      "https://www.fs.usda.gov/Internet/FSE_MEDIA/stelprdb5318739.pdf#page=1",
      "https://apps.fs.usda.gov/ArcX/rest/services/EDW/EDW_MVUM_02/MapServer/1/query?where=upper%28name%29%20like%20%27%25GOSHEN%25BROOK%25%27&outFields=id%2Cname%2Cpassengervehicle_datesopen%2Cmotorhome_datesopen%2Cseasonal%2Cadminorg&f=json&outSR=4326&returnGeometry=true",
      "https://www.allstays.com/Campgrounds-details/31916.htm",
      "https://andyarthur.org/p/19590",
      "https://www.fs.usda.gov/r09/gmfl/alerts/special-orders-and-closures-green-mountain-national-forest"
    ],
    "access": "Road season May 1–December 15 per MVUM layer. Do not drive beyond the turnaround. Walk on legal public access and obey closures; current condition and exact campsite not verified.",
    "legalityStatus": "Federal guide specifically identifies dispersed camping area; exact pad and current vehicle access not verified",
    "userFacingCaution": "Nonrouting forest camping area reference, not a drive-in boondocking pin or guarantee of access. Winter vehicle season closed. Follow posted closures.",
    "locationPrecision": "Official FR67 road-end geometry, approximate reference only.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.541",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
