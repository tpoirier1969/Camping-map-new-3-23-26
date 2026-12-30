(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-depot-hill-mua-primitive-area",
    "name": "Depot Hill Multiple Use Area — primitive camping",
    "lat": 41.572703,
    "lng": -73.680815,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Dutchess",
    "nearestTown": "Beekman",
    "owner": "NYS DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "At-large primitive camping area",
    "cost": "Free",
    "costDisplay": "Free; permit for extended/group stay",
    "description": "Town natural resource inventory explicitly lists camping as an allowed use on this DEC land. Observe statewide primitive camping rules and posted restrictions; no individual pad verified.",
    "website": "https://dec.ny.gov/places/depot-hill-multiple-use-area",
    "sourceUrl": "https://townofbeekman.gov/wp-content/uploads/2024/05/Natural-Resource-Inventory-Program.pdf#page=98",
    "coordinateSourceUrl": "https://dec.ny.gov/places/depot-hill-multiple-use-area",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://townofbeekman.gov/wp-content/uploads/2024/05/Natural-Resource-Inventory-Program.pdf#page=98",
      "https://dec.ny.gov/places/depot-hill-multiple-use-area",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Walk-in primitive camping; road parking is not a campsite.",
    "legalityStatus": "Municipal natural resource inventory confirms camping allowed; DEC primitive rules apply.",
    "userFacingCaution": "North parking reference only, not a camping pad or overnight vehicle parking authorization.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC north parking reference only; not a campsite",
    "lastChecked": "2026-12-30",
    "dataCorrectionVersion": "v23.1.1017"
  },
  {
    "id": "ny-red-fox-meadow-stone-mountain",
    "name": "Red Fox Meadow Campsite — Stone Mountain Farm",
    "lat": 41.82271,
    "lng": -74.0859,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Ulster",
    "nearestTown": "Rosendale / New Paltz",
    "owner": "Stone Mountain Farm",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved rustic meadow camping",
    "cost": "Paid",
    "costDisplay": "$35 per site/night normal rate; confirm current fee",
    "description": "Farm lists camping in its meadow, with fire pits and outhouse; waiver required. Host coordination required for vehicles; reserve before arrival.",
    "website": "https://www.stonemountainfarmny.com/membership",
    "sourceUrl": "https://static1.squarespace.com/static/5e8d2df5aa49bc4109f92366/t/5eb4cc8e91421a37a216a390/1588907154108/stone_mtn_camping_rules.pdf#page=1",
    "coordinateSourceUrl": "https://mapcarta.com/N2968925480",
    "officialRulesUrl": "https://static1.squarespace.com/static/5e8d2df5aa49bc4109f92366/t/5eb4cc8e91421a37a216a390/1588907154108/stone_mtn_camping_rules.pdf#page=1",
    "sources": [
      "https://www.stonemountainfarmny.com/membership",
      "https://static1.squarespace.com/static/5e8d2df5aa49bc4109f92366/t/5eb4cc8e91421a37a216a390/1588907154108/stone_mtn_camping_rules.pdf#page=1",
      "https://www.railtrailcaferosendale.com/location",
      "https://mapcarta.com/N2968925480",
      "https://www.camping.com/en/listing/campsite/hipcamp/red-fox-meadow-campsite-v1qhvzmj"
    ],
    "access": "Reserved private camping, confirm vehicle access and campsite with host.",
    "legalityStatus": "Operator advertises paid camping and publishes camping rules.",
    "userFacingCaution": "Rail Trail Cafe on the same farm is a nonrouting locality reference; not the meadow campsite.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Same-property facility reference; not individual pad",
    "lastChecked": "2026-12-30",
    "dataCorrectionVersion": "v23.1.1017"
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
