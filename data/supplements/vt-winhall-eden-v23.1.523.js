(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "modern",
    "categoryLabel": "Modern campgrounds",
    "cost": "Paid",
    "markerType": "system",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Campground facility reference, not an individual pad. Use operator directions.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.523",
    "id": "vt-usace-winhall-brook",
    "name": "Winhall Brook Camping Area",
    "lat": 43.162965,
    "lng": -72.810414,
    "nearestTown": "South Londonderry",
    "owner": "US Army Corps of Engineers",
    "ownerLevel": "Federal",
    "subtype": "developed federal campground",
    "costDisplay": "Paid; current campsite rate via Recreation.gov.",
    "description": "111 sites: 74 non-electric, 14 non-electric lean-to, 23 with 50A and water. Three restrooms with flush toilets, showers and drinking water; two dump stations.",
    "website": "https://www.recreation.gov/camping/campgrounds/233676",
    "sourceUrl": "https://www.recreation.gov/camping/campgrounds/233676",
    "coordinateSourceUrl": "https://rvcampatlas.com/directory/vermont/winhall-brook-camping-area/",
    "sources": [
      "https://www.recreation.gov/camping/campgrounds/233676",
      "https://www.nae.usace.army.mil/Missions/Recreation/Ball-Mountain-Lake/",
      "https://rvcampatlas.com/directory/vermont/winhall-brook-camping-area/"
    ],
    "legalityStatus": "Established public reservable campground",
    "access": "919 Winhall Station Rd. Official directions and reservation system on campground page.",
    "userFacingCaution": "Floodwater closures possible; south loop bridge is one lane with 16-ton limit. Bathhouse maintenance possible. Not free dispersed camping."
  },
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "modern",
    "categoryLabel": "Modern campgrounds",
    "cost": "Paid",
    "markerType": "system",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Campground facility reference, not an individual pad. Use operator directions.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.523",
    "id": "vt-town-lake-eden-recreation",
    "name": "Lake Eden Recreation Area Campground",
    "lat": 44.720884,
    "lng": -72.509416,
    "nearestTown": "Eden",
    "owner": "Town of Eden",
    "ownerLevel": "Municipal",
    "subtype": "town-owned tent and RV campground",
    "costDisplay": "2027 daily $30 no power, $75 with electricity (4 people); additional fees as published.",
    "description": "Town-operated RV and tent camping, full-service hookups at RV sites, bathhouse; independent campground listing reports showers. Daily/weekly camping Memorial Day weekend to Oct 1; some sites allocated by seasonal lottery.",
    "website": "https://www.edenvt.org/recreation/lake-eden-recreation-area/",
    "sourceUrl": "https://www.edenvt.org/recreation/lake-eden-recreation-area/",
    "coordinateSourceUrl": "https://maps.campendium.com/us/eden-vt/nature/lake-eden-recreation-area",
    "sources": [
      "https://www.edenvt.org/recreation/lake-eden-recreation-area/",
      "https://www.edenvt.org/wp-content/uploads/2026/10/LERA-Rates-2027.pdf",
      "https://www.edenvt.org/wp-content/uploads/2026/10/2027-Revised-Rules.pdf",
      "https://maps.campendium.com/us/eden-vt/nature/lake-eden-recreation-area",
      "https://www.edenvt.org/wp-content/uploads/2013/07/Lake-Eden-Map.pdf"
    ],
    "legalityStatus": "Established municipal campground, public reservations",
    "access": "5054 VT Route 100. Reservations open Jan 1; contact operator and pay deposit. 14-night transient max.",
    "userFacingCaution": "Seasonal and transient sites distinct; designated camping only. Dogs must comply with rabies and beach restrictions. Confirm amenities and dates."
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
