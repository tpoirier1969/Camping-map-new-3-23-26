(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-michigan-hill-delaware-walkin-area",
    "name": "Michigan Hill State Forest (Delaware County) — primitive walk-in camping area",
    "lat": 42.1232164,
    "lng": -75.376459,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Delaware",
    "nearestTown": "Deposit",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check access and permit requirements",
    "description": "DEC explicitly permits primitive camping on this state forest with a 150-foot setback from roads, trails and water; a Forest Ranger permit is required for stays longer than three nights or groups of ten or more. Winter access is limited; Michigan Hollow Road is seasonally maintained April 1–November 1. Separate from the namesake in Tioga County.",
    "website": "https://dec.ny.gov/places/michigan-hill-state-forest-delaware-county",
    "sourceUrl": "https://dec.ny.gov/places/michigan-hill-state-forest-delaware-county",
    "coordinateSourceUrl": "https://dec.ny.gov/places/michigan-hill-state-forest-delaware-county",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/michigan-hill-state-forest-delaware-county",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Access reference only; hike to a lawful location. Check seasonal access, posted closures and permits.",
    "legalityStatus": "Official DEC property page explicitly permits primitive camping, subject to current rules.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.969",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC Michigan Hollow Road reference; not a campsite."
  },
  {
    "id": "ny-bear-swamp-cayuga-walkin-area",
    "name": "Bear Swamp State Forest (Cayuga County) — primitive walk-in camping area",
    "lat": 42.763126,
    "lng": -76.306093,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Cayuga",
    "nearestTown": "Sempronius",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check access and permit requirements",
    "description": "DEC explicitly permits primitive camping on this state forest with a 150-foot setback from roads, trails and water; a Forest Ranger permit is required for stays longer than three nights or groups of ten or more. The north parking lot is at the end of Curtin Road, about 1.5 miles from Route 41A. Separate from the namesake in Otsego County.",
    "website": "https://dec.ny.gov/places/bear-swamp-state-forest",
    "sourceUrl": "https://dec.ny.gov/places/bear-swamp-state-forest",
    "coordinateSourceUrl": "https://dec.ny.gov/places/bear-swamp-state-forest",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/bear-swamp-state-forest",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Access reference only; hike to a lawful location. Check seasonal access, posted closures and permits.",
    "legalityStatus": "Official DEC property page explicitly permits primitive camping, subject to current rules.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.969",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC north parking lot at Curtin Road; not a campsite."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
