(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-waneta-lake-willowemoc-detached",
    "name": "Waneta Lake — detached Willowemoc Wild Forest primitive area",
    "lat": 41.967478,
    "lng": -74.829728,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Sullivan",
    "nearestTown": "Rockland",
    "owner": "NYS DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "At-large primitive camping area",
    "cost": "Free",
    "costDisplay": "Free; permit for extended/group stay",
    "description": "Detached state-owned Willowemoc Wild Forest parcel; DEC allows at-large primitive camping throughout unit, county roll identifies separate 221-acre state parcel. Upper parking reference only; never overnight in parking lot. Stay 150 feet from roads, trails and water; permit for >3 nights or group of ten or more.",
    "website": "https://dec.ny.gov/places/willowemoc-wild-forest",
    "sourceUrl": "https://dec.ny.gov/places/willowemoc-wild-forest",
    "coordinateSourceUrl": "https://dec.ny.gov/places/willowemoc-wild-forest",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/willowemoc-wild-forest",
      "https://www.sullivanny.gov/sites/default/files/departments/RealProperty/TentativeRolls/2025/Rockland%202025%20Tentative%20Roll.pdf#page=840",
      "https://extapps.dec.ny.gov/docs/lands_forests_pdf/cpslmp.pdf#page=53",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Walk-in only; no vehicle camping. Follow postings and closures.",
    "legalityStatus": "Current DEC property page documents area-wide primitive camping and distinct access.",
    "userFacingCaution": "Public access reference only, not a campsite or exact drive-in route.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Area/access reference, not a campsite",
    "lastChecked": "2026-12-31",
    "dataCorrectionVersion": "v23.1.1079"
  },
  {
    "id": "ny-cold-spring-brook-hill-dale",
    "name": "Cold Spring Brook State Forest — Hill and Dale isolated western parcel",
    "lat": 44.217366,
    "lng": -75.270141,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "St. Lawrence",
    "nearestTown": "Pitcairn",
    "owner": "NYS DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "At-large primitive camping area",
    "cost": "Free",
    "costDisplay": "Free; permit for extended/group stay",
    "description": "Distinct detached western public parcel, accessible by 0.4-mile Hill and Dale Trail from Kansas Road. DEC explicitly permits at-large primitive camping. Separate from main forest access. Stay 150 feet from roads, trails and water; permit for >3 nights or group of ten or more.",
    "website": "https://dec.ny.gov/places/cold-spring-brook-state-forest",
    "sourceUrl": "https://dec.ny.gov/places/cold-spring-brook-state-forest",
    "coordinateSourceUrl": "https://dec.ny.gov/media/8571",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/cold-spring-brook-state-forest",
      "https://dec.ny.gov/media/8571",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Walk-in only; no vehicle camping. Follow postings and closures.",
    "legalityStatus": "Current DEC property page documents area-wide primitive camping and distinct access.",
    "userFacingCaution": "Public access reference only, not a campsite or exact drive-in route.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Area/access reference, not a campsite",
    "lastChecked": "2026-12-31",
    "dataCorrectionVersion": "v23.1.1079"
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
