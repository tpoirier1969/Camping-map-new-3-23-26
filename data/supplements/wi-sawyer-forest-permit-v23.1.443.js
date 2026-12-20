(function(){
 'use strict';
 const item=window.CAMPING_STATE_DATA?.WI?.find(x=>x.id==="wi-sawyer-county-forest-camping-permit-rule-area-v23116");
 if (!item) return;
 Object.assign(item, {
  "nonRoutingReference": true,
  "exactCampsiteLocation": false,
  "website": "https://www.sawyercounty.gov/186/Forestry",
  "sourceUrl": "https://www.sawyercounty.gov/DocumentCenter/View/138/Camping-Permit-PDF",
  "officialRulesUrl": "https://www.sawyercounty.gov/DocumentCenter/View/138/Camping-Permit-PDF",
  "sources": [
    "https://www.sawyercounty.gov/DocumentCenter/View/138/Camping-Permit-PDF",
    "https://www.sawyercounty.gov/186/Forestry",
    "https://www.sawyercounty.gov/DocumentCenter/View/20966/SCF-Chapter-900#page=6"
  ],
  "costDisplay": "Paid dispersed camping: $7 per night, per camping unit, on the county permit.",
  "description": "Permit-based dispersed camping across eligible Sawyer County Forest parcels. A permit is required for each camping unit and is valid only at its approved site. The county accepts tents, trailers and truck campers under the same site-specific rules. The maximum stay is 10 consecutive days, with daily occupancy required.",
  "access": "Submit the legal description and a map of your chosen location with your permit. Use only open roads; no cross-country driving. County forest motor routes have a spring closure April 1–May 15 per the recreation plan; check current postings and confirm your approach.",
  "userFacingCaution": "Keep at least 100 feet from state, county and township roads, and a quarter mile from day-use areas, boat landings and designated recreation trails. The marker cannot be used for directions.",
  "popupNote": "$7 per night per unit with a county-approved, location-specific permit. Ten consecutive days maximum. This is a guide, not a campsite or a navigation destination.",
  "verificationStatus": "verified-county-permit-nonrouting",
  "lastChecked": "2026-12-20",
  "dataCorrectionVersion": "v23.1.443"
});
})();
