(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.531",
    "id": "vt-pinnacle-meadow-primitive",
    "name": "Pinnacle Meadow Primitive Camping Area",
    "lat": 44.43463,
    "lng": -72.64462,
    "owner": "Vermont State Forest; conserved by Stowe Land Trust",
    "subtype": "free primitive hike-in area",
    "cost": "Free",
    "costDisplay": "Free primitive camping; state rules apply.",
    "description": "134-acre conserved parcel adjoining C.C. Putnam State Forest. Stowe Land Trust specifically permits primitive camping. Meadow reference is not a campsite; find an eligible location away from trail and road.",
    "website": "https://www.stowelandtrust.org/work/land-protection/conserved/pinnacle-meadow",
    "sourceUrl": "https://www.stowelandtrust.org/work/land-protection/conserved/pinnacle-meadow",
    "coordinateSourceUrl": "https://mapcarta.com/W910685533",
    "officialRulesUrl": "https://fpr.vermont.gov/recreation/activities/camping/primitive-camping",
    "sources": [
      "https://www.stowelandtrust.org/work/land-protection/conserved/pinnacle-meadow",
      "https://mapcarta.com/W910685533",
      "https://fpr.vermont.gov/recreation/activities/camping/primitive-camping"
    ],
    "access": "Walk in from Pinnacle Meadow trailhead; camp at least 1,000 ft from traveled roads and 200 ft from trails or property boundaries.",
    "legalityStatus": "Conservation organization expressly confirms primitive camping",
    "userFacingCaution": "No vehicle camping or campsite directions; use land boundaries and posted rules. Not an individual pad.",
    "locationPrecision": "Named meadow reference within conserved property; no exact campsite."
  },
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.531",
    "id": "vt-essex-indian-brook-platforms",
    "name": "Indian Brook Park Walk-In Tent Platforms",
    "lat": 44.53088,
    "lng": -73.09735,
    "owner": "Town of Essex",
    "subtype": "five paid walk-in tent/hammock sites",
    "cost": "Paid",
    "costDisplay": "Town lists $21 resident / $36 nonresident per site per night; confirm rates.",
    "description": "Five reservable tent platforms along the reservoir loop. Approximately Memorial Day–Labor Day, one tent per platform and up to five people per site. Maximum seven nights. Town permit required in advance.",
    "website": "https://essexvt.gov/266/Facility-Rental-Information-and-Fees",
    "sourceUrl": "https://essexvt.gov/266/Facility-Rental-Information-and-Fees",
    "coordinateSourceUrl": "https://mapcarta.com/22820284",
    "officialRulesUrl": "https://www.essexvt.gov/515/ORDINANCES",
    "sources": [
      "https://essexvt.gov/266/Facility-Rental-Information-and-Fees",
      "https://www.essexvt.gov/1662/Indian-Brook-Park",
      "https://dec.vermont.gov/sites/dec/files/wsm/lakes/LMP/Diagnostic-Feasibility%20Studies/Indian%20Brook%20Park%20and%20Camping%20Map.pdf",
      "https://mapcarta.com/22820284",
      "https://www.essexvt.gov/515/ORDINANCES"
    ],
    "access": "Park and walk to a reserved platform; no overnight vehicle camping. Follow permit and park instructions.",
    "legalityStatus": "Town municipal code 9.08.010(B), advance permit and current town rental program",
    "userFacingCaution": "Paid tent/hammock only; no RVs. Use designated platforms. Marker is reservoir-area reference only, not a campsite or directions target.",
    "locationPrecision": "Reservoir-area reference, not single platform; official map linked."
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
