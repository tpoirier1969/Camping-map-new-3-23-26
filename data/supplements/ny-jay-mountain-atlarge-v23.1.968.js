(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-jay-mountain-wilderness-atlarge",
    "name": "Jay Mountain Wilderness — primitive at-large camping area",
    "lat": 44.3181,
    "lng": -73.721,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Essex",
    "nearestTown": "Jay",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check access and permit requirements",
    "description": "DEC adopted 2010 UMP (p. 91) prohibits at-large camping above 3,000 feet; current DEC property page describes rough camping in this wilderness and confirms the 2010 UMP governs, amended in 2014 for mineral sampling. Below 3,000 feet follow the general 150-foot setback from roads, trails, springs and water and avoid fragile or posted closed areas and private land. No designated campsite or lean-to is provided.",
    "website": "https://dec.ny.gov/places/jay-mountain-wilderness",
    "sourceUrl": "https://extapps.dec.ny.gov/docs/lands_forests_pdf/jmwump.pdf#page=107",
    "coordinateSourceUrl": "https://dec.ny.gov/places/jay-mountain-wilderness",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/jay-mountain-wilderness",
      "https://extapps.dec.ny.gov/docs/lands_forests_pdf/jmwump.pdf#page=107",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Access reference only; hike or paddle to a lawful location. Check seasonal access, posted closures and permits.",
    "legalityStatus": "DEC governing recreation rules allow dispersed camping; check current posted restrictions.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.968",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC Jay Mountain Trailhead parking area; not a campsite."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
