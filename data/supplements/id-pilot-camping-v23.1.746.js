(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-boundary-county-65s",
    "name": "Boundary County Airport — fly-in pilot camping",
    "lat": 48.72597222,
    "lng": -116.29516666,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Boundary County / Northern Air",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Fly-in camping (aviation visitors only)",
    "cost": "Check operator",
    "costDisplay": "Confirm pilot eligibility, fuel purchase or camping fee",
    "description": "Northern Air reports a pilot camping area, restrooms and showers. Obtain operator confirmation before arrival; offered to aviation visitors only, not road-access RV or public overnight parking.",
    "website": "https://www.phillips66.com/aviation/fbo/k65s-northern-air/",
    "sourceUrl": "https://www.phillips66.com/aviation/fbo/k65s-northern-air/",
    "coordinateSourceUrl": "https://www.phillips66.com/aviation/fbo/k65s-northern-air/",
    "officialRulesUrl": "https://www.phillips66.com/aviation/fbo/k65s-northern-air/",
    "sources": [
      "https://www.phillips66.com/aviation/fbo/k65s-northern-air/",
      "https://bellancaaircraft.com/best-of-the-west/"
    ],
    "access": "Fly-in pilot camping only by operator arrangement; no public drive-in access.",
    "legalityStatus": "Operator-advertised pilot camping, conditional on permission and eligibility.",
    "userFacingCaution": "Airport reference only. Do not navigate a vehicle to this point. Camp only in a designated area authorized by the operator.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.746",
    "markerType": "locality_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Named airport facility, not campsite coordinates or a route."
  },
  {
    "id": "id-next-mountain-home-airport-u76",
    "name": "Mountain Home Municipal Airport — fly-in pilot camping",
    "lat": 43.1316094444,
    "lng": -115.7305666667,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "City of Mountain Home / Altitude Aviation",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Fly-in camping (aviation visitors only)",
    "cost": "Check operator",
    "costDisplay": "Confirm pilot eligibility, fuel purchase or camping fee",
    "description": "City explicitly lists airport camping as a service for fuel purchasers. Confirm permission and arrangements with the aviation operator. No public drive-in camping or operational surface access.",
    "website": "https://www.mountain-home.us/179/Airport",
    "sourceUrl": "https://www.mountain-home.us/179/Airport",
    "coordinateSourceUrl": "https://www.phillips66.com/aviation/fbo/ku76-altitude-aviation/",
    "officialRulesUrl": "https://www.mountain-home.us/179/Airport",
    "sources": [
      "https://www.mountain-home.us/179/Airport",
      "https://www.phillips66.com/aviation/fbo/ku76-altitude-aviation/",
      "https://airnav.com/airport/U76/ALTITUDE",
      "https://aeronav.faa.gov/Upload_313-d/supplements/CS_NW_20261029.pdf#page=73"
    ],
    "access": "Fly-in pilot camping only by operator arrangement; no public drive-in access.",
    "legalityStatus": "Operator-advertised pilot camping, conditional on permission and eligibility.",
    "userFacingCaution": "Airport reference only. Do not navigate a vehicle to this point. Camp only in a designated area authorized by the operator.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.746",
    "markerType": "locality_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Named airport facility, not campsite coordinates or a route."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
