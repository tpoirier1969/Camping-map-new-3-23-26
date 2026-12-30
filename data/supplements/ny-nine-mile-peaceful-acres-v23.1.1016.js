(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-nine-mile-island-youth-camp",
    "name": "Nine Mile Island Youth Camp",
    "lat": 43.070851,
    "lng": -78.739659,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Erie",
    "nearestTown": "Amherst",
    "owner": "Town of Pendleton",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Organized group camping",
    "cost": "Unknown",
    "costDisplay": "Confirm current fee and permission",
    "description": "Canalway guide lists camping, restrooms and nature trails on 31-acre south-bank property, Orbit Road access. Town approved Scout use agreement in January 2025; advance approval required. Not general individual camping.",
    "website": "https://eriecanalway.org/application/files/1715/5535/4065/2_WTGuide_Erie_BuffalotoRochester_p28-80.pdf#page=24",
    "sourceUrl": "https://eriecanalway.org/application/files/1715/5535/4065/2_WTGuide_Erie_BuffalotoRochester_p28-80.pdf#page=24",
    "coordinateSourceUrl": "https://eriecanalway.org/application/files/1715/5535/4065/2_WTGuide_Erie_BuffalotoRochester_p28-80.pdf#page=24",
    "officialRulesUrl": "https://pendletonny.gov/wp-content/uploads/2025/02/MINUTES-TB-Work-Session-1.27.25-FINAL.pdf#page=3",
    "sources": [
      "https://eriecanalway.org/application/files/1715/5535/4065/2_WTGuide_Erie_BuffalotoRochester_p28-80.pdf#page=24",
      "https://pendletonny.gov/wp-content/uploads/2025/02/MINUTES-TB-Work-Session-1.27.25-FINAL.pdf#page=3",
      "https://pendletonny.us/wp-content/uploads/2023/06/MINUTES-TB-Regular-Meeting-6.12.23-FINAL.pdf#page=6",
      "https://pendletonny.gov/wp-content/uploads/2026/11/MINUTES-TB-Regular-Meeting-10.13.26-FINAL.pdf#page=3"
    ],
    "access": "Authorized organized groups only; confirm town permission and site.",
    "legalityStatus": "Documented overnight camping subject to advance approval or reservation.",
    "userFacingCaution": "Nonrouting facility reference. Confirm permission and actual access; not general public boondocking.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published facility coordinate, not an individual campsite",
    "lastChecked": "2026-12-30",
    "dataCorrectionVersion": "v23.1.1016"
  },
  {
    "id": "ny-peaceful-acres-horses",
    "name": "Peaceful Acres Horses",
    "lat": 42.86755601077692,
    "lng": -74.08485116161631,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Schenectady",
    "nearestTown": "Pattersonville",
    "owner": "Peaceful Acres Horses sanctuary",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved farm yurt and Harvest Hosts RV camping",
    "cost": "Paid",
    "costDisplay": "Confirm current fee and permission",
    "description": "Sanctuary offers furnished overnight glamping yurt and prepared parking for Harvest Hosts RV guests. Book or obtain host permission first; no public dispersed camping. Facility coordinate from public Parks & Trails NY camping inventory.",
    "website": "https://peacefulacreshorses.com/book-a-stay-for-a-cause/",
    "sourceUrl": "https://peacefulacreshorses.com/book-a-stay-for-a-cause/",
    "coordinateSourceUrl": "https://services8.arcgis.com/n04kfJI3iJERUht5/arcgis/rest/services/Campgrounds_(Public_View)/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=json",
    "officialRulesUrl": "https://peacefulacreshorses.com/book-a-stay-for-a-cause/",
    "sources": [
      "https://peacefulacreshorses.com/book-a-stay-for-a-cause/",
      "https://services8.arcgis.com/n04kfJI3iJERUht5/arcgis/rest/services/Campgrounds_(Public_View)/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=json",
      "https://cycle.ptny.org/cycle-the-erie-canal/camping"
    ],
    "access": "Advance yurt reservation or Harvest Hosts member approval; verify rate and availability.",
    "legalityStatus": "Documented overnight camping subject to advance approval or reservation.",
    "userFacingCaution": "Nonrouting facility reference. Confirm permission and actual access; not general public boondocking.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published facility coordinate, not an individual campsite",
    "lastChecked": "2026-12-30",
    "dataCorrectionVersion": "v23.1.1016"
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
