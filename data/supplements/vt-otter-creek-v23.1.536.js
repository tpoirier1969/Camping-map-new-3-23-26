(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-otter-creek-campground-danby",
    "name": "Otter Creek Campground (Danby)",
    "lat": 43.377943,
    "lng": -72.999221,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "owner": "Private campground",
    "subtype": "paid tent and RV campground; confirm current booking",
    "cost": "Paid",
    "costDisplay": "Paid; pricing and availability not verified, confirm directly.",
    "description": "Campground at 1136 US Route 7 in Danby. Vermont drinking-water system lists the campground as active and includes October 2026 water monitoring. Campendium and CampgroundViews agree on address and approximate location; the Dyrt listing has an older camper review and a different map pin.",
    "website": "https://maps.campendium.com/us/danby-vt/camping-rv/otter-creek-campground",
    "sourceUrl": "https://anrnode.anr.state.vt.us/DWW/JSP/WaterSystemDetail.jsp?tinwsys_is_number=970&tinwsys_st_code=VT&wsnumber=VT0008131",
    "coordinateSourceUrl": "https://maps.campendium.com/us/danby-vt/camping-rv/otter-creek-campground",
    "sources": [
      "https://anrnode.anr.state.vt.us/DWW/JSP/WaterSystemDetail.jsp?tinwsys_is_number=970&tinwsys_st_code=VT&wsnumber=VT0008131",
      "https://anrnode.anr.state.vt.us/DWW/JSP/TcrSampleResults.jsp?begin_date=&counter=0&end_date=&tinwsys_is_number=970&tinwsys_st_code=VT",
      "https://maps.campendium.com/us/danby-vt/camping-rv/otter-creek-campground",
      "https://www.campgroundviews.com/campground/otter-creek-campground-1",
      "https://thedyrt.com/camping/vermont/otter-creek-campground-3"
    ],
    "access": "Advertised campground address on US-7; contact the campground at 802-293-5041 before visiting.",
    "legalityStatus": "Established commercial campground, active state drinking-water system with 2026 monitoring; ordinary availability unconfirmed",
    "userFacingCaution": "Paid private site, not public boondocking. Call ahead; precise entrance and current opening dates unverified.",
    "locationPrecision": "Business-address area corroborated by two directories; not an exact pad",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.536",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
