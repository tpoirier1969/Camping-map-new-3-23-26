(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const corridor=vt.find(r=>r.id==='vt-gmnf-west-hill-fr50');if(corridor&&!corridor.description.includes('FR207')){corridor.description+=' Independent camper reports describe overnight stays on the FR207 meadow spur near this corridor, but particular access, exact pads and current legality are not verified.';corridor.sources=[...new Set([...(corridor.sources||[]),'https://thedyrt.com/camping/vermont/green-mountain-national-forest-fr207'])];corridor.lastChecked='2026-12-22';}
const rows=[
  {
    "id": "vt-warren-sugarbush-soaring-camping",
    "name": "Warren–Sugarbush Airport — Visiting Soaring Pilot Camping",
    "lat": 44.12,
    "lng": -72.83,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Private booking operator",
    "subtype": "conditional free program participant camping",
    "cost": "Free",
    "costDisplay": "Free for eligible visiting soaring-program pilots; other access not established.",
    "description": "Operator offers free camping with bathrooms/showers for visiting soaring-program pilots, usually late September–October. Not ordinary public camping; active airport.",
    "website": "https://sugarbushsoaring.com/learn-to-fly/soaring/mountain-wave",
    "sourceUrl": "https://sugarbushsoaring.com/learn-to-fly/soaring/mountain-wave",
    "coordinateSourceUrl": "https://www.airnav.com/airport/0B7",
    "officialRulesUrl": "https://sugarbushsoaring.com/learn-to-fly/soaring/mountain-wave",
    "sources": [
      "https://sugarbushsoaring.com/learn-to-fly/soaring/mountain-wave",
      "https://www.airnav.com/airport/0B7"
    ],
    "access": "Arrange flying program and confirm camping permission with operator. Never enter active airfield without approval.",
    "legalityStatus": "Program operator expressly permits camping for visiting program pilots only.",
    "userFacingCaution": "Not a general boondocking option; active airport, nonrouting airport-area reference.",
    "locationPrecision": "Public listing location rounded to two decimal degrees; no exact campsite.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.570",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  },
  {
    "id": "vt-wrights-mountain-shelter",
    "name": "Wright’s Mountain Summit Shelter",
    "lat": 44.04368,
    "lng": -72.17037,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "owner": "Town of Bradford / Upper Valley Land Trust",
    "subtype": "free first-come hike-in shelter",
    "cost": "Free",
    "costDisplay": "Free rustic hike-in shelter, check current trail status.",
    "description": "Conservation trail map explicitly authorizes camping at the summit shelter; independent bikepacking route confirms shelter/tent camping. Free hike-in rustic shelter, no summit water. Summit reference only, not exact sleeping pad.",
    "website": "https://www.trailfinder.info/trails/trail/wright-s-mountain-trails",
    "sourceUrl": "https://uvlt.org/docs/traildescriptions/Wrights%20Mountain%20Trails.pdf#page=1",
    "coordinateSourceUrl": "https://mapcarta.com/22832060",
    "officialRulesUrl": "https://uvlt.org/docs/traildescriptions/Wrights%20Mountain%20Trails.pdf#page=1",
    "sources": [
      "https://uvlt.org/docs/traildescriptions/Wrights%20Mountain%20Trails.pdf#page=1",
      "https://www.trailfinder.info/trails/trail/wright-s-mountain-trails",
      "https://mapcarta.com/22832060",
      "https://bikepacking.com/routes/montshire-maze/"
    ],
    "access": "Walk in using posted trail rules. Not overnight vehicle camping; no summit water.",
    "legalityStatus": "Conservation trail map expressly allows camping at summit shelter.",
    "userFacingCaution": "Nonrouting summit reference only; respect site limits and preserve access.",
    "locationPrecision": "Published summit point, not exact shelter or tent pad.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.570",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
