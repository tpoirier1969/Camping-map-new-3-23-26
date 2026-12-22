(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-thornhill-farm",
    "name": "Thornhill Farm Camping",
    "lat": 44.5972705,
    "lng": -72.2510819,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Thornhill Farm",
    "subtype": "reservation-based farm tent/RV camping",
    "cost": "Paid",
    "costDisplay": "Paid, current rate and availability via reservation; listings vary.",
    "description": "Working grain and elderberry farm near Greensboro Bend. Farm website links to its Hipcamp camping listing. The Dyrt identifies tent campsites within the elderberry orchard and reports RV options; confirm size and hookups before booking. Recent camping.com listing offers farm RV/tent sites.",
    "website": "https://thornhillfarmvermont.com/",
    "sourceUrl": "https://thornhillfarmvermont.com/",
    "coordinateSourceUrl": "https://thedyrt.com/camping/vermont/thornhill-farm",
    "officialRulesUrl": "https://thornhillfarmvermont.com/",
    "sources": [
      "https://thornhillfarmvermont.com/",
      "https://thedyrt.com/camping/vermont/thornhill-farm",
      "https://www.camping.com/en/campgrounds/united-states/vermont/greensboro-bend",
      "https://www.vermontfresh.net/search-members/member-list/member/thornhill-farm"
    ],
    "access": "Private booking only; follow host-confirmed instructions, no public drive-in access implied.",
    "legalityStatus": "Operator advertises guest camping via booking platform; paid private property.",
    "userFacingCaution": "Approximate campground map reference. Confirm current availability, access, vehicle fit and services; do not drive directly to this marker without host instructions.",
    "locationPrecision": "Campground listing reference, actual site assignment not verified.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.544",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
