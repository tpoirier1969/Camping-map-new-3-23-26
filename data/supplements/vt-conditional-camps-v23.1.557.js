(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-gmha-event-camping",
    "name": "Green Mountain Horse Association — Member Event Camping",
    "lat": 43.556821,
    "lng": -72.536792,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Green Mountain Horse Association",
    "subtype": "conditional member event campground",
    "cost": "Free",
    "costDisplay": "Free only for qualifying registered members at permitted events.",
    "description": "At selected town-permitted driving/trail events, GMHA members may reserve free camping with event entry. Self-contained camping units only; tents, generators, parking-lot camping, grills/fires not allowed. Specific upcoming eligible events not verified.",
    "website": "https://gmhainc.org/policies/",
    "sourceUrl": "https://gmhainc.org/policies/",
    "coordinateSourceUrl": "https://aerc.org/calendar/?calID=10600",
    "officialRulesUrl": "https://gmhainc.org/policies/",
    "sources": [
      "https://gmhainc.org/policies/",
      "https://aerc.org/calendar/?calID=10600",
      "https://gmhainc.org/plan-your-visit/"
    ],
    "access": "No general public overnight access. Confirm membership, event permission and reservation with organizer; approximate named public venue only.",
    "legalityStatus": "Operator explicitly advertises overnight camping under stated membership/event or guest reservation conditions.",
    "userFacingCaution": "Nonrouting approximate facility marker; not general boondocking or individual site.",
    "locationPrecision": "Public event or operator property reference only.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.557",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  },
  {
    "id": "vt-headwaters-farm-forest",
    "name": "Headwaters Farm and Forest — Basecamp",
    "lat": 44.0649157,
    "lng": -72.646185,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Headwaters Farm and Forest",
    "subtype": "conditional private guest tent camping",
    "cost": "Unknown",
    "costDisplay": "Ask operator about rate and eligibility.",
    "description": "Operator invites temporary stewards to bring tents and camp on its conservation property by reservation. Fees and exact booking availability not confirmed.",
    "website": "https://www.headwatersvt.com/amenities",
    "sourceUrl": "https://www.headwatersvt.com/amenities",
    "coordinateSourceUrl": "https://www.headwatersvt.com/visit",
    "officialRulesUrl": "https://www.headwatersvt.com/amenities",
    "sources": [
      "https://www.headwatersvt.com/amenities",
      "https://www.headwatersvt.com/visit"
    ],
    "access": "Contact operator and arrange reservation/eligibility before travel; public facility address approximate, no vehicle camping claim.",
    "legalityStatus": "Operator explicitly advertises overnight camping under stated membership/event or guest reservation conditions.",
    "userFacingCaution": "Nonrouting approximate facility marker; not general boondocking or individual site.",
    "locationPrecision": "Public event or operator property reference only.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.557",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
