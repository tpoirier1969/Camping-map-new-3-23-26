(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-nfct-richford-ledges",
    "name": "Richford Ledges Paddlers Camping (Registration Required)",
    "lat": 44.9940754,
    "lng": -72.6722668,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "owner": "Private landowner; Northern Forest Canoe Trail published permission",
    "subtype": "paddler-only private camping by permission",
    "cost": "Not listed",
    "costDisplay": "Registration required; fee not stated by trail operator.",
    "description": "Northern Forest Canoe Trail trail update dated August 2024 confirms private-property camping for paddlers at the upstream end of the Richford ledges portage. The official map link centers on the approximate area, not a precise campsite.",
    "website": "https://www.northernforestcanoetrail.org/plan-a-trip/trail-updates-map-corrections/",
    "sourceUrl": "https://www.northernforestcanoetrail.org/plan-a-trip/trail-updates-map-corrections/",
    "coordinateSourceUrl": "https://www.google.com/maps/place/Richford,%2BVT%2B05476/@44.9940754,-72.6722668,172m/data=!3m1!1e3!4m6!3m5!1s0x4cb6046b07c0a0f5:0xb29d888f64aaa822!8m2!3d44.9969955!4d-72.6713018!16zL20vMDEwam04?entry=ttu",
    "officialRulesUrl": "https://www.northernforestcanoetrail.org/plan-a-trip/trail-updates-map-corrections/",
    "sources": [
      "https://www.northernforestcanoetrail.org/plan-a-trip/trail-updates-map-corrections/",
      "https://www.google.com/maps/place/Richford,%2BVT%2B05476/@44.9940754,-72.6722668,172m/data=!3m1!1e3!4m6!3m5!1s0x4cb6046b07c0a0f5:0xb29d888f64aaa822!8m2!3d44.9969955!4d-72.6713018!16zL20vMDEwam04?entry=ttu",
      "https://vermontriverconservancy.org/sites/leatherneck-landing"
    ],
    "access": "Paddler access only; follow trail instructions and the landowner’s site rules and sign the registration form. No vehicle camping or road directions.",
    "legalityStatus": "NFCT confirms landowner allows overnight stays for paddlers; site rules and registration apply.",
    "userFacingCaution": "Approximate portage-area reference, not a campsite pin or authorization to enter private land except as stated by NFCT. Rapids downstream; use portage.",
    "locationPrecision": "Map viewport center from official NFCT linked location; exact campsite unverified.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.543",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
