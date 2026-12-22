(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-northernshire-retribe-camping",
    "name": "NorthernShire / ReTribe — Group Rental Camping",
    "lat": 44.51,
    "lng": -72.87,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Private booking operator",
    "subtype": "conditional group venue camping",
    "cost": "Unknown",
    "costDisplay": "Check group rental price and camping approval.",
    "description": "Camping permitted by prior event or group venue rental agreement; no unarranged overnight public camping.",
    "website": "https://www.retribe.org/venue-rental",
    "sourceUrl": "https://www.retribe.org/venue-rental",
    "coordinateSourceUrl": "https://anrnode.anr.state.vt.us/DWW/JSP/WaterSystemDetail.jsp?tinwsys_is_number=1034&tinwsys_st_code=VT&wsnumber=VT0008333",
    "officialRulesUrl": "https://www.retribe.org/venue-rental",
    "sources": [
      "https://www.retribe.org/venue-rental",
      "https://anrnode.anr.state.vt.us/DWW/JSP/WaterSystemDetail.jsp?tinwsys_is_number=1034&tinwsys_st_code=VT&wsnumber=VT0008333"
    ],
    "access": "Book and confirm venue camping permission; use operator directions.",
    "legalityStatus": "Venue operator advertises group camping with rental.",
    "userFacingCaution": "Group rental guests only. No general public overnight access.",
    "locationPrecision": "Public listing location rounded to two decimal degrees; no exact campsite.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.566",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  },
  {
    "id": "vt-ira-trailhead-club-camping",
    "name": "Ira Trailhead / Ted's Mountain — Club Trail Camping",
    "lat": 43.5574031,
    "lng": -73.0612874,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "rustic",
    "categoryLabel": "Rustic campgrounds",
    "owner": "West Rutland ATV Sportsman's Club / private landowner",
    "subtype": "conditional free rustic trail-user camping",
    "cost": "Free",
    "costDisplay": "Complimentary camping for authorized trail users; applicable ATV registration and VASA decal required.",
    "description": "Club map states complimentary camping at Ira trailhead and trailside on Ted's Mountain by landowner permission. Carry in/out, respect neighbors; no promise of general public RV or overnight parking permission.",
    "website": "https://www.wrasc.org/atv-trail-map",
    "sourceUrl": "https://www.wrasc.org/atv-trail-map",
    "coordinateSourceUrl": "https://www.google.com/maps/dir/43.5574031,-73.0612874/",
    "officialRulesUrl": "https://www.wrasc.org/atv-trail-map",
    "sources": [
      "https://www.wrasc.org/atv-trail-map",
      "https://www.google.com/maps/dir/43.5574031,-73.0612874/",
      "https://www.trailfinder.info/trails/trail/ira-trails-west-rutland-atv-sportsman-s-club-wrasc"
    ],
    "access": "Verify club trail season, eligibility, camping and approach before visiting. Marker is trailhead reference, not exact pad or driving route.",
    "legalityStatus": "Landowner permission explicitly reported by trail operator for trail-user camping.",
    "userFacingCaution": "Conditional trail-user camping, not unrestricted public boondocking. Confirm permitted vehicle and trail status.",
    "locationPrecision": "Trail operator's public trailhead direction reference, not campsite pad.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.566",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
