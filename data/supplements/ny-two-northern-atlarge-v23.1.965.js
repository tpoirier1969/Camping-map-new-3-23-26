(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-oswegatchie-conservation-easement-atlarge",
    "name": "Oswegatchie Conservation Easement — primitive at-large camping area",
    "lat": 44.046436,
    "lng": -75.210181,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Lewis",
    "nearestTown": "Croghan",
    "owner": "Private conservation easement managed by NYSDEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check access and permit requirements",
    "description": "DEC Special Rules for the Oswegatchie CE expressly allow camping away from roads, trails, springs, and water (150 feet minimum) or at separately designated campsites. No public camping on private rights-of-way leading into easement; some river/shore sections are off-limits except paddling or portage. Posted timber harvest and roadwork closures apply. Permit required for stays of four nights or more at one location or groups of ten or more. Avoid private lease camps. Check seasonal roads and posted access.",
    "website": "https://dec.ny.gov/places/watsons-east-triangle-complex",
    "sourceUrl": "https://dec.ny.gov/places/watsons-east-triangle-complex",
    "coordinateSourceUrl": "https://dec.ny.gov/places/watsons-east-triangle-complex",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/watsons-east-triangle-complex",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Access reference only; no designated parking at Bald Mountain Road entrance. Hike to legal site; no off-road motor vehicle use.",
    "legalityStatus": "DEC governing recreation rules allow dispersed camping; check current posted restrictions.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-28",
    "dataCorrectionVersion": "v23.1.965",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC official Bald Mountain Road entrance to middle of easement; not a campsite or parking space."
  },
  {
    "id": "ny-pepperbox-wilderness-atlarge",
    "name": "Pepperbox Wilderness — primitive at-large camping area",
    "lat": 43.943008,
    "lng": -75.159407,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Herkimer / Lewis",
    "nearestTown": "Croghan",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check access and permit requirements",
    "description": "DEC adopted 1985 UMP describes dispersed campers, numerous informal locations, campsite dispersal and regulation of overnight camping (PDF pages 38, 43, 46 and 70); current DEC page identifies the same UMP as governing, with 2015 amendment for a designated Gregg Lake site. The general DEC 150-foot setback applies away from designated sites; permit required for more than three nights (check group and local wilderness restrictions). Private inholdings and motorized access restrictions apply. Do not trespass or camp at the access reference.",
    "website": "https://dec.ny.gov/places/five-ponds-and-pepperbox-wildernesses",
    "sourceUrl": "https://extapps.dec.ny.gov/docs/lands_forests_pdf/pbwump.pdf#page=43",
    "coordinateSourceUrl": "https://dec.ny.gov/places/watsons-east-triangle-complex",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/five-ponds-and-pepperbox-wildernesses",
      "https://extapps.dec.ny.gov/docs/lands_forests_pdf/pbwump.pdf#page=43",
      "https://dec.ny.gov/places/watsons-east-triangle-complex",
      "https://dec.ny.gov/things-to-do/camping/primitive",
      "https://extapps.dec.ny.gov/docs/lands_forests_pdf/pbwump.pdf#page=46",
      "https://extapps.dec.ny.gov/docs/lands_forests_pdf/pbwump.pdf#page=70"
    ],
    "access": "Access reference only; hike or paddle to a lawful location. Roads to access are seasonal; check current DEC conditions.",
    "legalityStatus": "DEC governing recreation rules allow dispersed camping; check current posted restrictions.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-28",
    "dataCorrectionVersion": "v23.1.965",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC official South Sand Pond Parking Area on neighboring Pepperbox Wilderness; not a campsite."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
