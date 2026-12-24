(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-conkling-marina-rv",
    "name": "Conkling Marina & Resort — Worley RV sites",
    "lat": 47.40296021153722,
    "lng": -116.75731898650622,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Conkling Marina & Resort",
    "layer": "private",
    "categoryLabel": "Private campground",
    "subtype": "Commercial RV camping facility",
    "cost": "Paid",
    "costDisplay": "Confirm current fees and reservation",
    "description": "Operator offers RV camping and reservation; current 2026 operation corroborated. Seasonal spring/summer/fall; confirm current rates, booking, water and access.",
    "website": "https://www.conklingmarina.com/room/rv-sites/",
    "sourceUrl": "https://www.conklingmarina.com/room/rv-sites/",
    "coordinateSourceUrl": "https://thedyrt.com/camping/idaho/conkling-marina-and-resort",
    "officialRulesUrl": "https://www.conklingmarina.com/room/rv-sites/",
    "sources": [
      "https://www.conklingmarina.com/room/rv-sites/",
      "https://thedyrt.com/camping/idaho/conkling-marina-and-resort",
      "https://www.waterwayguide.com/marina/conkling-marina"
    ],
    "access": "Mapped facility reference only; confirm availability, local road access and operator rules first.",
    "legalityStatus": "Formal RV park currently listed as camping; no public drop-in permission implied.",
    "userFacingCaution": "Nonrouting facility reference; not individual RV pad.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.764",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published RV facility location, not surveyed pad."
  },
  {
    "id": "id-next-suntree-rv-post-falls",
    "name": "Suntree RV Park — Post Falls",
    "lat": 47.71085215,
    "lng": -116.99483282,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Suntree RV Park",
    "layer": "private",
    "categoryLabel": "Private campground",
    "subtype": "Commercial RV camping facility",
    "cost": "Paid",
    "costDisplay": "Confirm current fees and reservation",
    "description": "2026 City of Post Falls festival application lists this RV park as alternative camping. Direct short-stay booking and current availability must be confirmed; some long-term stays reported. No amenities or quality claim.",
    "website": "https://postfalls.gov/DocumentCenter/View/4435/2026PFFestivalApp#page=3",
    "sourceUrl": "https://postfalls.gov/DocumentCenter/View/4435/2026PFFestivalApp#page=3",
    "coordinateSourceUrl": "https://thedyrt.com/camping/idaho/suntree-rv-park",
    "officialRulesUrl": "https://postfalls.gov/DocumentCenter/View/4435/2026PFFestivalApp#page=3",
    "sources": [
      "https://postfalls.gov/DocumentCenter/View/4435/2026PFFestivalApp#page=3",
      "https://thedyrt.com/camping/idaho/suntree-rv-park",
      "https://maps.campendium.com/us/post-falls-id/camping-rv/suntree-rv-park"
    ],
    "access": "Mapped facility reference only; confirm availability, local road access and operator rules first.",
    "legalityStatus": "Formal RV park currently listed as camping; no public drop-in permission implied.",
    "userFacingCaution": "Nonrouting facility reference; not individual RV pad.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.764",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published RV facility location, not surveyed pad."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
