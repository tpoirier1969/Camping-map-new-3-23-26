(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-smoke-rise-brandon",
    "name": "Smoke Rise Campground",
    "lat": 43.828866,
    "lng": -73.104324,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "owner": "Private campground",
    "subtype": "paid campground, tent/RV according to listing",
    "cost": "Paid",
    "costDisplay": "Paid; confirm rates and current booking availability.",
    "description": "Private campground north of Brandon; owner advertises reservations and campground facilities. Not the similarly-named New York property.",
    "website": "https://www.smokerisecg.com/",
    "sourceUrl": "https://www.smokerisecg.com/",
    "coordinateSourceUrl": "https://maps.campendium.com/us/brandon-vt/camping-rv/smoke-rise-campground",
    "sources": [
      "https://www.smokerisecg.com/",
      "https://anrnode.anr.state.vt.us/DWW/JSP/WaterSystemDetail.jsp?tinwsys_is_number=988&tinwsys_st_code=VT&wsnumber=VT0008164",
      "https://maps.campendium.com/us/brandon-vt/camping-rv/smoke-rise-campground"
    ],
    "access": "2145 Grove Street (US 7), Brandon; use operator reservation information.",
    "legalityStatus": "Advertised campground and active Vermont public water-system record",
    "userFacingCaution": "Paid private campground, not public boondocking. Check dates, reservations and vehicle requirements before travel.",
    "locationPrecision": "Published campground area reference, not exact pad or verified entrance",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.538",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  },
  {
    "id": "vt-onion-river-plainfield",
    "name": "Onion River Campground",
    "lat": 44.293911,
    "lng": -72.397267,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "owner": "Private campground",
    "subtype": "paid campground, tent/RV according to listing",
    "cost": "Paid",
    "costDisplay": "Paid; confirm rates and current booking availability.",
    "description": "Operator advertises tent and RV camping by the Winooski River, including 2026 seasonal rates. Check operator for dates and flood or road conditions.",
    "website": "https://www.onionrivercampground.com/",
    "sourceUrl": "https://www.onionrivercampground.com/",
    "coordinateSourceUrl": "https://maps.campendium.com/us/plainfield-vt/camping-rv/onion-river-campground",
    "sources": [
      "https://www.onionrivercampground.com/",
      "https://anrnode.anr.state.vt.us/DWW/JSP/WaterSystemDetail.jsp?tinwsys_is_number=972&tinwsys_st_code=VT&wsnumber=VT0008136",
      "https://maps.campendium.com/us/plainfield-vt/camping-rv/onion-river-campground"
    ],
    "access": "61 Onion River Road, Plainfield; book through operator.",
    "legalityStatus": "Advertised campground and active Vermont public water-system record",
    "userFacingCaution": "Paid private campground, not public boondocking. Check dates, reservations and vehicle requirements before travel.",
    "locationPrecision": "Published campground area reference, not exact pad or verified entrance",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.538",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  },
  {
    "id": "vt-meadowcrest-marshfield",
    "name": "Meadowcrest Campground",
    "lat": 44.322584,
    "lng": -72.381376,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "owner": "Private campground",
    "subtype": "paid campground, tent/RV according to listing",
    "cost": "Paid",
    "costDisplay": "Paid; confirm rates and current booking availability.",
    "description": "Private campground in Marshfield; operator publishes 2026 camping information and rates. Camper listing indicates RV and tent areas, season generally May–October.",
    "website": "https://meadowcrestcampground.com/",
    "sourceUrl": "https://meadowcrestcampground.com/",
    "coordinateSourceUrl": "https://thedyrt.com/camping/vermont/meadowcrest-campground",
    "sources": [
      "https://meadowcrestcampground.com/",
      "https://anrnode.anr.state.vt.us/DWW/JSP/WaterSystemDetail.jsp?tinwsys_is_number=2764&tinwsys_st_code=VT&wsnumber=VT0021297",
      "https://thedyrt.com/camping/vermont/meadowcrest-campground"
    ],
    "access": "Use operator reservation information, Route 2 in Marshfield; confirm current entrance and dates.",
    "legalityStatus": "Advertised campground and active Vermont public water-system record",
    "userFacingCaution": "Paid private campground, not public boondocking. Check dates, reservations and vehicle requirements before travel.",
    "locationPrecision": "Published campground area reference, not exact pad or verified entrance",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.538",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
