(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "markerType": "system",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.533",
    "cost": "Paid",
    "id": "vt-dome-meadows",
    "name": "Dome@Meadows",
    "lat": 43.897211,
    "lng": -72.485134,
    "owner": "Private campground operator",
    "subtype": "reservable riverside private tent and RV camping",
    "costDisplay": "Paid; booking lists approximately $54–65, verify per site.",
    "description": "Operating 4-acre hay farm with two campsites, glamping dome and river access. Owner publishes campground business address and advertises tent and RV camping. Check exact vehicle fit and facilities when booking.",
    "website": "https://www.domemeadows.com/",
    "sourceUrl": "https://www.domemeadows.com/",
    "coordinateSourceUrl": "https://thedyrt.com/camping/vermont/dome-meadows",
    "officialRulesUrl": "https://www.domemeadows.com/",
    "sources": [
      "https://www.domemeadows.com/",
      "https://thedyrt.com/camping/vermont/dome-meadows"
    ],
    "access": "Reserve through operator; follow booking directions.",
    "legalityStatus": "Operator advertises camping with published campground address",
    "userFacingCaution": "Paid private camping. No unannounced arrival.",
    "locationPrecision": "Campground property reference, not specific campsite."
  },
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "markerType": "system",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.533",
    "cost": "Paid",
    "id": "vt-henderson-hideaway",
    "name": "Henderson's Hideaway Campground — South Royalton",
    "lat": 43.82051006,
    "lng": -72.5212404,
    "owner": "Henderson's Hideaway campground",
    "subtype": "paid primitive private camping; event access confirmed",
    "costDisplay": "Paid; confirm current rates and non-event availability.",
    "description": "Riverside private campground, current 2027 Pilgrimage organizer confirms tent and compact overland trailer camping September 29–October 3. Older camper reviews report general tent and RV stays; current routine availability outside event is not independently confirmed.",
    "website": "https://the-pilgrimage.com/faq/",
    "sourceUrl": "https://the-pilgrimage.com/product/the-pilgrimage-27/",
    "coordinateSourceUrl": "https://thedyrt.com/camping/vermont/henderson-s-hideaway",
    "officialRulesUrl": "https://the-pilgrimage.com/faq/",
    "sources": [
      "https://the-pilgrimage.com/product/the-pilgrimage-27/",
      "https://the-pilgrimage.com/faq/",
      "https://thedyrt.com/camping/vermont/henderson-s-hideaway",
      "https://mycampingspot.com/camping-near-me/henderson-s-hide-a-way-campground/"
    ],
    "access": "Book event or verify access directly with campground outside event; no unannounced arrival.",
    "legalityStatus": "Current public overlanding-event campground explicitly offered by organizer; ordinary seasonal access must be confirmed.",
    "userFacingCaution": "Not free boondocking. 2027 event does not permit large RVs; confirm current rules. Do not confuse with South Dakota campground of same name.",
    "locationPrecision": "Published campground-area reference."
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
