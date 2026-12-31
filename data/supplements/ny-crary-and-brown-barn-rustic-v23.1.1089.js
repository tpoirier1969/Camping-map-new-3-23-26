(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-crary-mills-parmenter-east",
    "name": "Crary Mills State Forest — eastern Parmenter Road primitive parcel",
    "lat": 44.599336,
    "lng": -75.026093,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "St Lawrence",
    "nearestTown": "Potsdam",
    "owner": "NYS DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "At-large primitive area",
    "cost": "Free",
    "costDisplay": "Free; permit for extended stays/groups",
    "description": "Separate eastern public forest tract with official Parmenter Road access, distinct from western Leary Road tract. Legal at-large camping subject to posted rules, 150-foot setbacks, permits for >3 nights or groups of 10 or more.",
    "website": "https://dec.ny.gov/places/crary-mills-state-forest",
    "sourceUrl": "https://dec.ny.gov/places/crary-mills-state-forest",
    "coordinateSourceUrl": "https://dec.ny.gov/sites/default/files/sl40.pdf",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/crary-mills-state-forest",
      "https://dec.ny.gov/sites/default/files/sl40.pdf",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Walk-in, no vehicle campsite claim. Remain on posted public land.",
    "legalityStatus": "DEC explicitly permits at-large primitive camping and identifies tract access.",
    "userFacingCaution": "Nonrouting public road access reference, not exact pad.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Road access reference only",
    "lastChecked": "2026-12-31",
    "dataCorrectionVersion": "v23.1.1089"
  },
  {
    "id": "ny-brown-barn-farms-new-hampton",
    "name": "Brown Barn Farms — New Hampton rustic camping",
    "lat": 41.3740625,
    "lng": -74.3975625,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Orange",
    "nearestTown": "New Hampton",
    "owner": "Private farm/operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Dry rustic tent/RV sites",
    "cost": "Paid",
    "costDisplay": "Paid; reserve with host",
    "description": "Private farm at 286 Maple Avenue offers two tent and two RV camping spots, no water, hookups or showers; portable toilets, some fire pits, 4WD advised, generally Fri–Sun. Guest overnight reviews and active bookings. Follow host instructions.",
    "website": "https://www.hipcamp.com/en-US/land/new-york-brown-barn-farms-88lhj8oq",
    "sourceUrl": "https://www.hipcamp.com/en-US/land/new-york-brown-barn-farms-88lhj8oq",
    "coordinateSourceUrl": "https://www.google.com/maps?hl=en&iwloc=A&q=Orange+County+Distillery+at+Brown+Barn+Farms+286+Maple+Avenue+New+Hampton+NY",
    "sources": [
      "https://www.hipcamp.com/en-US/land/new-york-brown-barn-farms-88lhj8oq",
      "https://www.orangecountydistillery.com/brownbarnfarms",
      "https://www.google.com/maps?hl=en&iwloc=A&q=Orange+County+Distillery+at+Brown+Barn+Farms+286+Maple+Avenue+New+Hampton+NY"
    ],
    "access": "Paid advance reservation; public business entrance reference, not campground pads.",
    "legalityStatus": "Current operator offers reserved tent/RV sites and reviewed overnight stays.",
    "userFacingCaution": "Nonrouting business reference, not exact campsite.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Host business reference only",
    "lastChecked": "2026-12-31",
    "dataCorrectionVersion": "v23.1.1089"
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
