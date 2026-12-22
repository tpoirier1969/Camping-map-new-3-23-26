(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-gmnf-branch-pond-fr70",
    "name": "Branch Pond Road FR70 Dispersed Camping (Community Reported)",
    "lat": 43.06809946,
    "lng": -73.03243275,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "boondocking",
    "categoryLabel": "Boondocking / Dispersed",
    "owner": "US Forest Service — Green Mountain National Forest",
    "ownerLevel": "Federal",
    "subtype": "community-reported free dispersed camping corridor",
    "cost": "Free",
    "costDisplay": "Free dispersed camping where permitted.",
    "description": "Independent firsthand accounts document repeated car camping along the Branch Pond access road, separate from Kelley Stand Road. USFS surface ownership object 46018 and wilderness layer confirm the official FR70 corridor reference is federal land outside designated wilderness. Current MVUM vehicle season May 1–December 15; winter vehicle access closed. No individual pad, legal approach or clearance verified.",
    "website": "https://thedyrt.com/camping/vermont/branch-pond-on-national-forest-hwy",
    "sourceUrl": "https://thedyrt.com/camping/vermont/branch-pond-on-national-forest-hwy",
    "coordinateSourceUrl": "https://apps.fs.usda.gov/ArcX/rest/services/EDW/EDW_MVUM_02/MapServer/1/query?where=upper%28name%29%20like%20%27%25BRANCH%25POND%25%27&outFields=id%2Cname%2Cpassengervehicle_datesopen%2Cmotorhome_datesopen%2Cseasonal%2Cadminorg&f=json&outSR=4326&returnGeometry=true",
    "sourceForOwnership": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/46018",
    "motorVehicleSourceUrl": "https://apps.fs.usda.gov/ArcX/rest/services/EDW/EDW_MVUM_02/MapServer/1/query?where=upper%28name%29%20like%20%27%25BRANCH%25POND%25%27&outFields=id%2Cname%2Cpassengervehicle_datesopen%2Cmotorhome_datesopen%2Cseasonal%2Cadminorg&f=json&outSR=4326&returnGeometry=true",
    "sources": [
      "https://thedyrt.com/camping/vermont/branch-pond-on-national-forest-hwy",
      "https://www.reddit.com/r/vermont/comments/p6tfik/experience_camping_at_branch_pond_in_gmnf/",
      "https://www.reddit.com/r/vermont/comments/1ai54kt/branch_pond_camping_in_february/",
      "https://andyarthur.org/e/branch-pond",
      "https://andyarthur.org/p/179787",
      "https://www.fs.usda.gov/Internet/FSE_MEDIA/stelprdb5318739.pdf#page=1",
      "https://apps.fs.usda.gov/ArcX/rest/services/EDW/EDW_MVUM_02/MapServer/1/query?where=upper%28name%29%20like%20%27%25BRANCH%25POND%25%27&outFields=id%2Cname%2Cpassengervehicle_datesopen%2Cmotorhome_datesopen%2Cseasonal%2Cadminorg&f=json&outSR=4326&returnGeometry=true",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/46018",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_Wilderness_01/MapServer/0",
      "https://www.fs.usda.gov/r09/gmfl/alerts/special-orders-and-closures-green-mountain-national-forest"
    ],
    "access": "Seasonal designated motor route May 1–December 15 per MVUM, closed for winter. Use only legal existing sites; scout conditions and vehicle fit, avoid trailhead parking and wilderness motorized restrictions.",
    "legalityStatus": "Community Reported, federal ownership and seasonal MVUM road verified at reference.",
    "verificationStatus": "community-reported-corridor",
    "communityReportCount": 3,
    "communityReports": "HSWD, August 2021, repeated car and hammock camping; FishingStrange, February 2024, repeated 4WD camping in corridor; Andy Arthur, Friday night fire and camp photo journal 2016–2018. The Dyrt October 2025 named campsite review provides additional corroboration.",
    "confidence": "Medium",
    "confidenceReason": "Three independent firsthand overnight reports; public ownership and MVUM season verified at approximate official road midpoint. No exact pad.",
    "userFacingCaution": "Nonrouting corridor reference. Winter vehicle access closed; no motor vehicles beyond gates or in wilderness. Verify posted closure orders, campsite setbacks and legal approach.",
    "markerType": "system",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Official MVUM road midpoint, not exact site.",
    "officialRulesUrl": "https://www.fs.usda.gov/r09/gmfl/alerts/special-orders-and-closures-green-mountain-national-forest",
    "currentConditionsUrl": "https://www.fs.usda.gov/r09/gmfl/alerts/special-orders-and-closures-green-mountain-national-forest",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.545"
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
