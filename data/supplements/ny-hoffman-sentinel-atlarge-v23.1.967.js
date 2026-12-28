(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-hoffman-notch-wilderness-atlarge",
    "name": "Hoffman Notch Wilderness — primitive at-large camping area",
    "lat": 43.9543,
    "lng": -73.8367,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Essex",
    "nearestTown": "North Hudson",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check access and permit requirements",
    "description": "DEC 2012 adopted UMP response to comment 40 expressly permits camping up to three days without a permit at designated sites or any location at least 150 feet from a water body, road or trail. Stay outside private land and posted restricted areas; overnight group limit and permit requirements apply.",
    "website": "https://dec.ny.gov/places/hoffman-notch-wilderness",
    "sourceUrl": "https://extapps.dec.ny.gov/docs/lands_forests_pdf/hoffmanump.pdf#page=172",
    "coordinateSourceUrl": "https://dec.ny.gov/places/hoffman-notch-wilderness",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/hoffman-notch-wilderness",
      "https://extapps.dec.ny.gov/docs/lands_forests_pdf/hoffmanump.pdf#page=172",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Access reference only; hike or paddle to a lawful location. Check seasonal access, posted closures and permits.",
    "legalityStatus": "DEC governing recreation rules allow dispersed camping; check current posted restrictions.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-28",
    "dataCorrectionVersion": "v23.1.967",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC Hoffman Notch Trailhead North Parking Area; not a campsite."
  },
  {
    "id": "ny-sentinel-range-wilderness-atlarge",
    "name": "Sentinel Range Wilderness — primitive at-large camping area",
    "lat": 44.3125,
    "lng": -73.7973,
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
    "description": "DEC adopted 2020 UMP specifies at-large camping prohibition above 3,500 feet and closure of fragile sites, with general 150-foot setback from roads, trails, springs and water applicable outside designated sites. Use public wilderness land below that elevation, away from posted closed sites and private land; check current restrictions.",
    "website": "https://dec.ny.gov/places/sentinel-range-wilderness",
    "sourceUrl": "https://extapps.dec.ny.gov/docs/lands_forests_pdf/sentinelump.pdf#page=119",
    "coordinateSourceUrl": "https://dec.ny.gov/places/sentinel-range-wilderness",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/sentinel-range-wilderness",
      "https://extapps.dec.ny.gov/docs/lands_forests_pdf/sentinelump.pdf#page=119",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Access reference only; hike or paddle to a lawful location. Check seasonal access, posted closures and permits.",
    "legalityStatus": "DEC governing recreation rules allow dispersed camping; check current posted restrictions.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-28",
    "dataCorrectionVersion": "v23.1.967",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC Bartlett Road Parking Area; not a campsite."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
