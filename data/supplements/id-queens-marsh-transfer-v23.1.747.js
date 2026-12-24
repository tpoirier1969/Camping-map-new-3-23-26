(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-queens-river-transfer-camp",
    "name": "Queens River Transfer Camp — equestrian primitive camping",
    "lat": 43.842858,
    "lng": -115.184654,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Boise National Forest",
    "layer": "rustic",
    "categoryLabel": "Rustic campgrounds",
    "subtype": "Stock transfer camp / informal camping",
    "cost": "Check rules",
    "costDisplay": "Verify latest camping rules and fee",
    "description": "Back Country Horsemen route guide explicitly identifies informal camping just beyond parking at the transfer camp, distinct from Queens River Campground. Current USFS trailhead lists corrals, hitch rail, fire ring, table and restroom. Verify seasonal access and road closures; no individual pad, trailer or fee guarantee.",
    "website": "https://www.fs.usda.gov/r04/boise/recreation/queens-river-trailhead",
    "sourceUrl": "https://www.fs.usda.gov/r04/boise/recreation/queens-river-trailhead",
    "coordinateSourceUrl": "https://www.fs.usda.gov/r04/boise/recreation/queens-river-trailhead",
    "officialRulesUrl": "https://www.fs.usda.gov/r04/boise/alerts",
    "sources": [
      "https://www.fs.usda.gov/r04/boise/recreation/queens-river-trailhead",
      "https://sbbchidaho.org/PDF/QueenRiver.pdf#page=3",
      "https://www.fs.usda.gov/media/247778#page=15",
      "https://idahotrailsassociation.org/event/2026-little-queens-river/",
      "https://www.fs.usda.gov/r04/boise/alerts"
    ],
    "access": "Public forest camping area; verify road/trail and local restrictions; no routing to this reference.",
    "legalityStatus": "Documented public forest camping use, subject to current local orders.",
    "userFacingCaution": "Nonrouting stock/trailhead area reference, not an individual pad; no assumption of vehicle or horse-trailer suitability.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.747",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Mapped transfer camp / trailhead area, not exact tent site."
  },
  {
    "id": "id-next-marsh-creek-transfer-camp",
    "name": "Marsh Creek Transfer Camp — primitive tent area",
    "lat": 44.41103,
    "lng": -115.18383,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Salmon-Challis National Forest",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Walk-in primitive camping at stock transfer area",
    "cost": "Free reported",
    "costDisplay": "Verify latest camping rules and fee",
    "description": "2025 firsthand overnight report describes established free tent sites with picnic tables near transfer camp. Idaho Trails Association documents 2026 camping near trailhead; USFS names site in recreation master plan. Distinct from Lola Creek Campground. No road or vehicle campsite assertion; no water assumed.",
    "website": "https://turnoutoverlanding.com/trailheads/r04-salmon-challis/marsh-creek-transfer-camp-trailhead",
    "sourceUrl": "https://turnoutoverlanding.com/trailheads/r04-salmon-challis/marsh-creek-transfer-camp-trailhead",
    "coordinateSourceUrl": "https://turnoutoverlanding.com/trailheads/r04-salmon-challis/marsh-creek-transfer-camp-trailhead",
    "officialRulesUrl": "https://www.fs.usda.gov/r04/salmon-challis/alerts",
    "sources": [
      "https://turnoutoverlanding.com/trailheads/r04-salmon-challis/marsh-creek-transfer-camp-trailhead",
      "https://ramblinrecon.com/2025/08/01/day-85-finishing-the-middle-fork/",
      "https://idahotrailsassociation.org/event/2026-marsh-creek/",
      "https://www.westernslopenofee.org/wp-content/uploads/2015/10/RSFMP_Salmon_Challis.pdf#page=12",
      "https://www.fs.usda.gov/r04/salmon-challis/alerts"
    ],
    "access": "Public forest camping area; verify road/trail and local restrictions; no routing to this reference.",
    "legalityStatus": "Documented public forest camping use, subject to current local orders.",
    "userFacingCaution": "Nonrouting stock/trailhead area reference, not an individual pad; no assumption of vehicle or horse-trailer suitability.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.747",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Mapped transfer camp / trailhead area, not exact tent site."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
