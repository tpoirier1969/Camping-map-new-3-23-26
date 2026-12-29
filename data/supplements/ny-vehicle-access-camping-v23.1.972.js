(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const row={
  "id": "ny-bully-hill-vehicle-camping-area",
  "name": "Bully Hill State Forest — vehicle-access dispersed camping area",
  "lat": 42.342207,
  "lng": -77.820364,
  "stateCode": "NY",
  "stateName": "New York",
  "county": "Allegany",
  "nearestTown": "Almond",
  "owner": "New York State DEC",
  "layer": "boondocking",
  "categoryLabel": "Boondocking",
  "subtype": "Official vehicle-access primitive camping area",
  "cost": "Free",
  "costDisplay": "Free; permit for extended stays/large groups",
  "description": "DEC explicitly permits camping at graveled log landings with vehicle access. Bush Road, Mike Dixon Road, Bully Hill Road and Stearns Road have multiple pull-offs, but not every pull-off is a campsite. A June 2022 Campendium reviewer reports a free minivan overnight near Karr Road. No hookup or trailer suitability guarantee. Forest roads not generally plowed in winter.",
  "website": "https://dec.ny.gov/places/bully-hill-state-forest",
  "sourceUrl": "https://dec.ny.gov/places/bully-hill-state-forest",
  "coordinateSourceUrl": "https://dec.ny.gov/places/bully-hill-state-forest",
  "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
  "sources": [
    "https://dec.ny.gov/places/bully-hill-state-forest",
    "https://dec.ny.gov/things-to-do/camping/primitive",
    "https://maps.campendium.com/us/almond-ny/nature/bully-hill-dispersed-camping"
  ],
  "access": "Public forest roads via I-86 exit 33 and Karr Valley Road. Check conditions and established legal log landings; scout before towing.",
  "legalityStatus": "DEC specifically allows campers to set up at graveled log landings.",
  "userFacingCaution": "Area access reference only; do not camp at the marker unless it is a legal camping landing.",
  "lastChecked": "2026-12-29",
  "dataCorrectionVersion": "v23.1.972",
  "markerType": "rule_area",
  "nonRoutingReference": true,
  "exactCampsiteLocation": false,
  "locationPrecision": "DEC Bush Road access reference, not a specific campsite."
};
if(!state.some(r=>r.id===row.id))state.push(row);
const updates=[
  [
    "ny-phillips-creek-state-forest-walkin-area",
    "Phillips Creek State Forest — free vehicle-access primitive camping area",
    "DEC allows camping at the Route 244 parking area and graveled vehicle-access log landings. Self-contained camping trailers only; no water, sewer or electric hookups. Camp area is first come, first served; horse trails Jun 1–Sep 30. Other at-large camping must comply with 150-foot setback; permit for longer than 3 nights or groups of 10+. Route 244 trailhead is year-round access; check winter conditions.",
    "DEC Route 244 horse-stall facility and picnic pavilion, official camping area reference."
  ],
  [
    "ny-turnpike-state-forest-walkin-area",
    "Turnpike State Forest — free vehicle-access primitive camping area",
    "DEC allows camping at both Stewart Forest Road parking areas and graveled log landings. Stewart Forest Road camps accessible by vehicle in summer only; fire rings, covered tables, horse stalls, summer toilet/water pump. Self-contained camping trailers only; no hookups. Other at-large camping subject to 150-foot setbacks. Permit for over 3 nights or 10+ people.",
    "DEC Stewart Forest Road West parking area, officially authorized camping area reference."
  ],
  [
    "ny-jersey-hill-state-forest-walkin-area",
    "Jersey Hill State Forest — vehicle-access dispersed camping area",
    "DEC permits camping at the former fire tower site and graveled vehicle-access log landings. Other at-large sites must meet 150-foot setbacks. Forest roads generally not plowed; former tower road branches off Davison Road. Permit for over 3 nights or groups of 10+.",
    "DEC forest locality reference; not a specific landing."
  ],
  [
    "ny-palmers-pond-state-forest-walkin-area",
    "Palmer’s Pond State Forest — vehicle-access dispersed camping area",
    "DEC permits camping at parking areas and graveled vehicle-access log landings; at-large primitive camping subject to setbacks. Nearby Stewart Forest Road and Route 244 horse facilities also serve this trail system, but are distinct from this forest. Verify legal access, seasonal closures and self-contained camping rules. Permit over 3 nights or 10+.",
    "DEC Miller Road East trailhead area access reference; not a specific camp."
  ]
];
for(const [id,name,description,locationPrecision] of updates){const r=state.find(v=>v.id===id);if(r)Object.assign(r,{name,description,layer:'boondocking',categoryLabel:'Boondocking',subtype:'Official vehicle-access primitive camping area',markerType:'rule_area',nonRoutingReference:true,exactCampsiteLocation:false,locationPrecision,access:'Official vehicle-access camping locations available within area. Check road conditions and restrictions.',legalityStatus:'Current DEC unit page explicitly permits vehicle-access camping at identified areas/landings; all posted rules apply.',userFacingCaution:'Area reference; use only authorized areas and landings, not unrestricted roadside parking.',lastChecked:'2026-12-29',dataCorrectionVersion:'v23.1.972'});}
})();
