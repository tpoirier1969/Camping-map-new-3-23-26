(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-giant-mountain-wilderness-atlarge",
    "name": "Giant Mountain Wilderness — primitive at-large camping area",
    "lat": 44.2119,
    "lng": -73.6788,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Essex",
    "nearestTown": "Elizabethtown",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check access and permit requirements",
    "description": "The current DEC recreation page links the 2004 UMP as the governing plan; its camping management section expressly permits at-large camping under 6 NYCRR 190.3(b), prohibits at-large camping above 3,500 feet and all camping above 4,000 feet. Respect posted closures, private inholdings and designated-only restrictions if present. Remain at least 150 feet from roads, trails, springs and water unless using a designated site; permit required for more than three nights or ten or more people.",
    "website": "https://dec.ny.gov/places/giant-mountain-wilderness",
    "sourceUrl": "https://extapps.dec.ny.gov/docs/lands_forests_pdf/giant1.pdf#page=67",
    "coordinateSourceUrl": "https://dec.ny.gov/places/giant-mountain-wilderness",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/giant-mountain-wilderness",
      "https://extapps.dec.ny.gov/docs/lands_forests_pdf/giant1.pdf#page=67",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Area access reference only; hike or paddle to legal site. Check seasonal access and posted restrictions.",
    "legalityStatus": "DEC governing management plan expressly permits at-large camping; check current postings and restrictions.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-28",
    "dataCorrectionVersion": "v23.1.963",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC official access reference: North Trail to Giant Trailhead parking; not a campsite."
  },
  {
    "id": "ny-grass-river-wild-forest-atlarge",
    "name": "Grass River Wild Forest — primitive at-large camping area",
    "lat": 44.2789,
    "lng": -74.9283,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "St. Lawrence",
    "nearestTown": "DeGrasse",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check access and permit requirements",
    "description": "DEC 2019 unit management plan explicitly allows undesignated camping at least 150 feet from road, trail or water; DEC 2024 work plan confirms this rule. Covers the public Wild Forest only, not adjacent private easements or designated pads. Check seasonal road access and any closures. Remain at least 150 feet from roads, trails, springs and water unless using a designated site; permit required for more than three nights or ten or more people.",
    "website": "https://dec.ny.gov/places/grass-river-complex",
    "sourceUrl": "https://extapps.dec.ny.gov/docs/lands_forests_pdf/gwfwump.pdf#page=152",
    "coordinateSourceUrl": "https://dec.ny.gov/places/grass-river-complex",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/grass-river-complex",
      "https://extapps.dec.ny.gov/docs/lands_forests_pdf/gwfwump.pdf#page=152",
      "https://dec.ny.gov/things-to-do/camping/primitive",
      "https://dec.ny.gov/sites/default/files/2024-02/wp323basfordrainbowfallsparkingarea.pdf#page=37"
    ],
    "access": "Area access reference only; hike or paddle to legal site. Check seasonal access and posted restrictions.",
    "legalityStatus": "DEC governing management plan expressly permits at-large camping; check current postings and restrictions.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-28",
    "dataCorrectionVersion": "v23.1.963",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC official access reference: Tooley Pond Mountain Trailhead parking; not a campsite."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
