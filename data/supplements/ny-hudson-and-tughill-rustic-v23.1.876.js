(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-stave-mill-forest-area",
    "name": "Stave Mill State Forest — walk-in primitive camping area",
    "lat": 43.58774,
    "lng": -75.84806,
    "stateCode": "NY",
    "stateName": "New York",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive camping area",
    "cost": "Free",
    "costDisplay": "Free; verify current rules",
    "description": "3,127-acre forest, free at-large primitive camping; camp at least 150 feet from roads, trails or water. Permit for over three nights or groups of ten or more. Published Route 17 access reference only—not permission to sleep in parking area. Access reference is shared with the neighboring Battle Hill State Forest; this is a distinct state-managed forest. Consult the unit map before selecting a legal site.",
    "website": "https://dec.ny.gov/places/stave-mill-state-forest",
    "sourceUrl": "https://dec.ny.gov/places/stave-mill-state-forest",
    "coordinateSourceUrl": "https://dec.ny.gov/places/stave-mill-state-forest",
    "sources": [
      "https://dec.ny.gov/places/stave-mill-state-forest",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "officialRulesUrl": "https://dec.ny.gov/places/stave-mill-state-forest",
    "access": "Nonrouting reference only. Verify actual foot/boat approach, local rules and closures; no vehicle camping.",
    "legalityStatus": "Official land manager or designated water/trail directory expressly identifies permitted overnight camping, subject to rules.",
    "userFacingCaution": "Not a vehicle route, parking place or surveyed individual campsite pad.",
    "lastChecked": "2026-12-25",
    "dataCorrectionVersion": "v23.1.876",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published shelter, camping area or access reference; not a vehicle navigation pin."
  },
  {
    "id": "ny-ice-house-landing",
    "name": "Ice House Landing — Hudson River paddle camping",
    "lat": 42.1317,
    "lng": -73.9004,
    "stateCode": "NY",
    "stateName": "New York",
    "owner": "Town of Germantown",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Designated paddle-access camping",
    "cost": "Conditional",
    "costDisplay": "Check local rules and any fee",
    "description": "Greenway directory identifies camping at this one-acre riverfront site. Access by water only; no vehicle access across active railway. Confirm current site availability and local conditions before traveling.",
    "website": "https://hudsonrivergreenwaywatertrail.org/findaccesssites.php",
    "sourceUrl": "https://hudsonrivergreenwaywatertrail.org/findaccesssites.php",
    "coordinateSourceUrl": "https://hudsonrivergreenwaywatertrail.org/findaccesssites.php",
    "sources": [
      "https://hudsonrivergreenwaywatertrail.org/findaccesssites.php",
      "https://germantownny.gov/wp-content/uploads/2026/04/2026-02-10-tbminutes.pdf"
    ],
    "officialRulesUrl": "https://hudsonrivergreenwaywatertrail.org/findaccesssites.php",
    "access": "Nonrouting reference only. Verify actual foot/boat approach, local rules and closures; no vehicle camping.",
    "legalityStatus": "Official land manager or designated water/trail directory expressly identifies permitted overnight camping, subject to rules.",
    "userFacingCaution": "Not a vehicle route, parking place or surveyed individual campsite pad.",
    "lastChecked": "2026-12-25",
    "dataCorrectionVersion": "v23.1.876",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published shelter, camping area or access reference; not a vehicle navigation pin."
  },
  {
    "id": "ny-harriman-stone-memorial",
    "name": "Harriman — Stone Memorial Shelter",
    "lat": 41.1701875,
    "lng": -74.1078125,
    "stateCode": "NY",
    "stateName": "New York",
    "owner": "New York State Parks",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official trail shelter",
    "cost": "Conditional",
    "costDisplay": "Check local rules and any fee",
    "description": "Official first-come trail shelter reached on foot from Ramapo equestrian center parking via Pine Meadow and Suffern-Bear Mountain trails. If shelter occupied, camp as directed by State Parks (300 feet away). Bring potable water; no vehicle camping.",
    "website": "https://www.parks.ny.gov/documents/parks/HarrimanCampingatTrailShelters.pdf",
    "sourceUrl": "https://www.parks.ny.gov/documents/parks/HarrimanCampingatTrailShelters.pdf",
    "coordinateSourceUrl": "https://us.trip.com/travel-guide/attraction/ramapo/stone-memorial-shelter-147519887/",
    "sources": [
      "https://www.parks.ny.gov/documents/parks/HarrimanCampingatTrailShelters.pdf",
      "https://us.trip.com/travel-guide/attraction/ramapo/stone-memorial-shelter-147519887/",
      "https://trailsdirectory.com/new-york/trail/pine-meadow-road-east/",
      "https://scenesfromthetrail.com/2023/05/25/stone-memorial-loop-via-sherwood-path-harriman-state-park/"
    ],
    "officialRulesUrl": "https://www.parks.ny.gov/documents/parks/HarrimanCampingatTrailShelters.pdf",
    "access": "Nonrouting reference only. Verify actual foot/boat approach, local rules and closures; no vehicle camping.",
    "legalityStatus": "Official land manager or designated water/trail directory expressly identifies permitted overnight camping, subject to rules.",
    "userFacingCaution": "Not a vehicle route, parking place or surveyed individual campsite pad.",
    "lastChecked": "2026-12-25",
    "dataCorrectionVersion": "v23.1.876",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published shelter, camping area or access reference; not a vehicle navigation pin."
  }
];
const ids=new Set(state.map(x=>x.id));for(const row of rows){if(!ids.has(row.id)){state.push(row);ids.add(row.id);}}
const e21=state.find(x=>x.id==='ny-canal-lock-28');if(e21){e21.description += ' Official Canal Corporation site closure for winter maintenance November 2026 through May 2027; do not enter until officially reopened.'; e21.userFacingCaution='Site closed through May 2027; check official reopening. Nonrouting reference.'; e21.sources=[...new Set([...e21.sources,'https://www.canals.ny.gov/Trails/Canalway-Trail-Alerts'])];e21.lastChecked='2026-12-25';e21.dataCorrectionVersion='v23.1.876';}
})();
