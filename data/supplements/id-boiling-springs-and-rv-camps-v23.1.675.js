(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-elk-ridge-rv-jerome",
    "name": "Elk Ridge RV Park + Outpost — Jerome",
    "lat": 42.694898,
    "lng": -114.441625,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Private operator",
    "subtype": "Named camping area or facility",
    "cost": "Paid / reservation",
    "costDisplay": "Check current terms, permit, season and closures.",
    "description": "Public RV park at 413 E 200 S, full-hookups, open year-round; no site campfires. Separate business from Snake River Elks. Check reservation and current terms.",
    "website": "https://www.elkridgerv.com/",
    "sourceUrl": "https://www.elkridgerv.com/",
    "coordinateSourceUrl": "https://thedyrt.com/camping/idaho/elk-ridge-rv-park",
    "officialRulesUrl": "https://www.campspot.com/park/elk-ridge-rv-jerome-id",
    "currentConditionsUrl": "https://www.elkridgerv.com/",
    "sources": [
      "https://www.elkridgerv.com/",
      "https://thedyrt.com/camping/idaho/elk-ridge-rv-park",
      "https://www.campspot.com/park/elk-ridge-rv-jerome-id"
    ],
    "access": "Nonrouting area or campground reference. Verify current legal access and approach separately.",
    "legalityStatus": "Agency or operator source confirms camping in this area; no exact individual pad or road permission inferred.",
    "userFacingCaution": "Nonrouting camping area or facility reference only; no exact individual campsite location.",
    "lastChecked": "2026-12-23",
    "dataCorrectionVersion": "v23.1.675",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Named camping area or facility reference; individual pad not verified."
  },
  {
    "id": "id-next-kendrick-city-rv",
    "name": "Kendrick City RV Park — municipal campground",
    "lat": 46.6139,
    "lng": -116.6544,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "modern",
    "categoryLabel": "Modern campgrounds",
    "owner": "City of Kendrick",
    "subtype": "Named camping area or facility",
    "cost": "Paid / check availability",
    "costDisplay": "Check current terms, permit, season and closures.",
    "description": "Municipal back-in gravel/sand RV camping with 30/50 amp service; city lists year-round booking. Community reference only, confirm location and reservation with city; no tent permission inferred.",
    "website": "https://www.cityofkendrick.com/kendrick-rv-park/",
    "sourceUrl": "https://www.cityofkendrick.com/kendrick-rv-park/",
    "coordinateSourceUrl": "https://www.parkotter.com/campground/cityparks-kendrick-id-rv-park",
    "officialRulesUrl": "https://www.cityofkendrick.com/kendrick-rv-park/",
    "currentConditionsUrl": "https://www.cityofkendrick.com/kendrick-rv-park/",
    "sources": [
      "https://www.cityofkendrick.com/kendrick-rv-park/",
      "https://www.parkotter.com/campground/cityparks-kendrick-id-rv-park",
      "https://campgrounds.rvlife.com/regions/idaho/kendrick/kendrick-rv-park-260671"
    ],
    "access": "Nonrouting area or campground reference. Verify current legal access and approach separately.",
    "legalityStatus": "Agency or operator source confirms camping in this area; no exact individual pad or road permission inferred.",
    "userFacingCaution": "Nonrouting camping area or facility reference only; no exact individual campsite location.",
    "lastChecked": "2026-12-23",
    "dataCorrectionVersion": "v23.1.675",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Approximate city reference; municipality supplies actual RV park location."
  }
];
const refinements={"id-next-middle-fork-wet-foot": {"name": "Middle Fork Payette / Boiling Springs (Wet Foot) — primitive equestrian camping area", "description": "Forest trailhead write-up and Backcountry Horsemen camping map identify separate horse overflow across river from paid campground. Actual group camping and current trail work. Nonrouting area only, not an individual pad or guaranteed vehicle access; confirm forest roads, current orders and weed-free hay requirements.", "sources": ["https://parkotter.com/trails/fs0402/middle-fork-payette-river-2", "https://sbbchidaho.org/Directions/Boiling%20Springs%20Directions%202020.pdf#page=4", "https://www.fs.usda.gov/r04/boise/alerts", "https://idahotrailsassociation.org/event/2026-boiling-springs/", "https://sbbchidaho.org/events/2024BoilingSpringsTH-TR033.html", "https://behomeidaho.com/blog/crouch-gv-middle-fork-payette-camping"], "currentConditionsUrl": "https://idahotrailsassociation.org/event/2026-boiling-springs/", "officialRulesUrl": "https://www.fs.usda.gov/r04/boise/alerts", "nonRoutingReference": true, "exactCampsiteLocation": false}, "id-next-brownlee-corridor": {"description": "Cecil D. Andrus Wildlife Management Area permits primitive camping at Brownlee Creek mouth and along Forest Service Road 085 in allowed pullouts only. No camping or overnight parking behind gates. WMA limit 10 days in 30; vehicle seasonal access May–December and wet-road restrictions. No off-road driving; confirm current signs. Broad corridor reference only.", "website": "https://idfg.idaho.gov/visit/wma/cecil-d-andrus", "officialRulesUrl": "https://idfg.idaho.gov/visit/wma/cecil-d-andrus", "currentConditionsUrl": "https://idfg.idaho.gov/visit/wma/cecil-d-andrus", "sources": ["https://idfg.idaho.gov/visit/wma/cecil-d-andrus", "https://idfg.idaho.gov/sites/default/files/wma-map-r3-cecil-d-andrus.pdf"], "nonRoutingReference": true, "exactCampsiteLocation": false}};for(const [id,patch] of Object.entries(refinements)){const r=state.find(x=>x.id===id);if(r){const sources=[...new Set([...(r.sources||[]),...(patch.sources||[])])];Object.assign(r,patch,{sources});}}
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
