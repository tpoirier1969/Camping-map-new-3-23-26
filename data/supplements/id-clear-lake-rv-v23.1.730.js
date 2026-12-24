(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-clear-lake-country-club-rv",
    "name": "Clear Lake Country Club \u2014 RV park",
    "lat": 42.6683192,
    "lng": -114.7756715,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "owner": "Clear Lake Country Club",
    "subtype": "RV campground with full hookups",
    "cost": "Confirm rate",
    "costDisplay": "Confirm current rate and availability",
    "description": "Operator advertises a full-service RV park with hookups; Visit Southern Idaho confirms overnight stays. Club members receive reservation priority and discounts. Contact operator for guest availability and rates before arrival.",
    "website": "https://www.clearlakecc.org/",
    "sourceUrl": "https://www.clearlakecc.org/",
    "coordinateSourceUrl": "https://www.clearlakecc.org/contact",
    "officialRulesUrl": "https://www.clearlakecc.org/contact",
    "sources": [
      "https://www.clearlakecc.org/",
      "https://www.clearlakecc.org/contact",
      "https://visitsouthidaho.com/adventure/clear-lake-country-club/",
      "https://www.clearlakecc.org/memberships"
    ],
    "access": "Follow operator instructions; the point is the published club address, not a particular RV pad.",
    "legalityStatus": "Operator and regional tourism organization document RV overnight accommodation on managed property.",
    "userFacingCaution": "Not free boondocking; confirm reservation, guest access, season and cost.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.730",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Operator website address map coordinates, not individual RV pad."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
