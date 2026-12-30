(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-ginegaw-group-camp",
    "name": "Ginegaw Park — organized group permit camping",
    "lat": 43.137537,
    "lng": -77.28578,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Wayne",
    "nearestTown": "Walworth",
    "owner": "Town of Walworth",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Organized group permit camping",
    "cost": "Unknown",
    "costDisplay": "Check group rental fees and permit conditions",
    "description": "Town code permits camping activities by authorized organizations with board approval; March 21, 2024 minutes authorize a named Scout campout. Check current group eligibility and fees; no individual camping.",
    "website": "https://townofwalworthny.gov/ginegaw-park/",
    "sourceUrl": "https://townofwalworthny.gov/ginegaw-park/",
    "coordinateSourceUrl": "https://www.waynehistorians.org/Places/site.php?site=737",
    "officialRulesUrl": "https://ecode360.com/11140544",
    "sources": [
      "https://townofwalworthny.gov/ginegaw-park/",
      "https://ecode360.com/11140544",
      "https://townofwalworthny.gov/wp-content/uploads/2024/04/21-MARCH-2024-REGULAR-MEETING.pdf#page=1",
      "https://www.waynehistorians.org/Places/site.php?site=737"
    ],
    "access": "Organized groups only by prior municipal approval; no individual or vehicle camping claim.",
    "legalityStatus": "Town explicitly authorized named overnight group campouts; obtain approval before travel.",
    "userFacingCaution": "Park/campus reference only; not an individual campsite or navigation destination. Camping is conditional on group authorization.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Public park/campus reference; not surveyed campsite",
    "lastChecked": "2026-12-30",
    "dataCorrectionVersion": "v23.1.1011"
  },
  {
    "id": "ny-mountain-lake-park-group-camp",
    "name": "Mountain Lake Park — organized group permit camping",
    "lat": 41.212159,
    "lng": -74.376882,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Orange",
    "nearestTown": "Warwick",
    "owner": "Town of Warwick",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Organized group permit camping",
    "cost": "Unknown",
    "costDisplay": "Check group rental fees and permit conditions",
    "description": "Former Kutz Camp; Town resolutions document recurring authorized Scout campouts, including Nov 20–22, 2026. Organized groups seek Recreation Office approval; rental fees and insurance may apply (Scout fee waivers case by case).",
    "website": "https://townofwarwickny.gov/parks-and-recreation/parks/mountain-lake-park/",
    "sourceUrl": "https://townofwarwickny.gov/parks-and-recreation/parks/mountain-lake-park/",
    "coordinateSourceUrl": "https://hudsonvalley.kidsoutandabout.com/venue/mountain-lake-park-campus",
    "officialRulesUrl": "https://mtlakepark.com/things-to-do/",
    "sources": [
      "https://townofwarwickny.gov/parks-and-recreation/parks/mountain-lake-park/",
      "https://townofwarwickny.gov/wp-content/uploads/2026/12/Adopted-TB-Minutes-11-19-26.pdf#page=11",
      "https://townofwarwickny.gov/wp-content/uploads/2026/10/Adopted-TB-Minutes-10-22-26.pdf#page=10",
      "https://townofwarwickny.gov/wp-content/uploads/2024/02/combinepdf-13.pdf#page=8",
      "https://mtlakepark.com/things-to-do/",
      "https://mtlakepark.com/visit/faq/",
      "https://hudsonvalley.kidsoutandabout.com/venue/mountain-lake-park-campus"
    ],
    "access": "Organized groups only by prior municipal approval; no individual or vehicle camping claim.",
    "legalityStatus": "Town explicitly authorized named overnight group campouts; obtain approval before travel.",
    "userFacingCaution": "Park/campus reference only; not an individual campsite or navigation destination. Camping is conditional on group authorization.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Public park/campus reference; not surveyed campsite",
    "lastChecked": "2026-12-30",
    "dataCorrectionVersion": "v23.1.1011"
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
