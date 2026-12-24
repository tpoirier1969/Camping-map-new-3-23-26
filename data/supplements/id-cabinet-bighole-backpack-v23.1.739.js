(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const old=state.find(r=>r.id==='id-blm-rec-1044');if(old)Object.assign(old,{"name": "Upper Lake Creek — decommissioned hike-in camping area", "layer": "boat-backpack", "categoryLabel": "Boat / Backpack", "subtype": "Hike-in camping area (decommissioned campground)", "cost": "Free", "costDisplay": "Free camping, hike-in only", "description": "BLM decommissioned campground, maintained vault toilet; approximately five-mile hike from Herd Lake Overlook. Hiking and horseback access only; no vehicles, mechanized or motorized access. Verify current closures.", "website": "https://www.blm.gov/visit/upper-lake-creek", "sourceUrl": "https://www.blm.gov/visit/upper-lake-creek", "officialRulesUrl": "https://www.blm.gov/visit/upper-lake-creek", "sources": ["https://www.blm.gov/visit/upper-lake-creek", "https://muleapi.blm.gov/visit/upper-lake-creek"], "access": "Hike or horseback only; no motorized or mechanized access.", "userFacingCaution": "Nonrouting camping area; not a drive-in campground.", "markerType": "rule_area", "nonRoutingReference": true, "exactCampsiteLocation": false, "locationPrecision": "Former campground area, not an individual pad.", "lastChecked": "2026-12-24", "dataCorrectionVersion": "v23.1.739"});
const rows=[
  {
    "id": "id-next-blacktail-moose-cabinet",
    "name": "Blacktail Lake / Moose Mountain — Cabinet Mountains backpack camping",
    "lat": 48.3429468,
    "lng": -116.1376995,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Idaho Panhandle National Forest",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Hike-in / bike-in backcountry camping area",
    "cost": "Free",
    "costDisplay": "Free dispersed camping / verify rules",
    "description": "Trail guide identifies camp areas at Blacktail; independent overnight loop and 2026 trail-work listing corroborate public camping. Grouped loop reference, not suitable pads at marshy Moose Lake. Verify current snow, wildfire, trail and access closures; use durable sites, pack out. No road access or fixed campsite implied.",
    "website": "https://hikearizona.com/decoder.php?ZTN=21858",
    "sourceUrl": "https://hikearizona.com/decoder.php?ZTN=21858",
    "coordinateSourceUrl": "https://www.anyplaceamerica.com/directory/id/bonner-county-16017/lakes/blacktail-lake-377830/",
    "officialRulesUrl": "https://www.fs.usda.gov/sites/nfs/files/r01/idahopanhandle/publication/Final%20EIS%20Appendices%202013.pdf#page=208",
    "sources": [
      "https://hikearizona.com/decoder.php?ZTN=21858",
      "https://www.naughtyhiker.com/three-lakes-loop-blacktail-lake-moose-lake-lake-estelle/",
      "https://idahotrailsassociation.org/event/2026-moose-lake/"
    ],
    "access": "Hike-in or permitted bike-in remote backcountry area; no routing or vehicle access implied.",
    "legalityStatus": "Public forest and documented camping; check local orders, access and seasonal conditions.",
    "userFacingCaution": "Nonrouting backcountry area guide, not an exact pad. Verify access and conditions before travel.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.739",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Mapped lake group or public trail reference, not an individual pad."
  },
  {
    "id": "id-next-gem-estelle-cabinet",
    "name": "Gem / Estelle Lakes — Cabinet Mountains backpack camping",
    "lat": 48.3783661,
    "lng": -116.1365895,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Idaho Panhandle National Forest",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Hike-in / bike-in backcountry camping area",
    "cost": "Free",
    "costDisplay": "Free dispersed camping / verify rules",
    "description": "Established Gem camps described by trip report and separate public lake approach by trail guide; these lakes are identified as camping destinations in forest planning documents. Verify current snow, wildfire, trail and access closures; use durable sites, pack out. No road access or fixed campsite implied.",
    "website": "https://www.naughtyhiker.com/lake-estelle-to-gem-lake-connector/",
    "sourceUrl": "https://www.naughtyhiker.com/lake-estelle-to-gem-lake-connector/",
    "coordinateSourceUrl": "https://www.anyplaceamerica.com/directory/id/bonner-county-16017/lakes/gem-lake-382231/",
    "officialRulesUrl": "https://www.fs.usda.gov/sites/nfs/files/r01/idahopanhandle/publication/Final%20EIS%20Appendices%202013.pdf#page=208",
    "sources": [
      "https://www.naughtyhiker.com/lake-estelle-to-gem-lake-connector/",
      "https://www.inlandnwroutes.com/lake-estelle.html"
    ],
    "access": "Hike-in or permitted bike-in remote backcountry area; no routing or vehicle access implied.",
    "legalityStatus": "Public forest and documented camping; check local orders, access and seasonal conditions.",
    "userFacingCaution": "Nonrouting backcountry area guide, not an exact pad. Verify access and conditions before travel.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.739",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Mapped lake group or public trail reference, not an individual pad."
  },
  {
    "id": "id-next-south-horseshoe-big-hole",
    "name": "South Horseshoe Canyon — Big Hole bike / backpack camping area",
    "lat": 43.7022,
    "lng": -111.30115,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Caribou-Targhee National Forest",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Hike-in / bike-in backcountry camping area",
    "cost": "Free",
    "costDisplay": "Free dispersed camping / verify rules",
    "description": "Firsthand documented overnight hammock camp about four miles up South Fork Horseshoe Canyon trail; official tourism confirms route; upper public trail context, separate from lower road corridor. Verify current snow, wildfire, trail and access closures; use durable sites, pack out. No road access or fixed campsite implied.",
    "website": "https://www.singletracks.com/mtb-tips/microadventure-bikepacking-how-to-tackle-a-simple-overnighter/",
    "sourceUrl": "https://www.singletracks.com/mtb-tips/microadventure-bikepacking-how-to-tackle-a-simple-overnighter/",
    "coordinateSourceUrl": "https://trailsdirectory.com/idaho/trail/south-horseshoe/",
    "officialRulesUrl": "https://www.fs.usda.gov/media/248399#page=16",
    "sources": [
      "https://www.singletracks.com/mtb-tips/microadventure-bikepacking-how-to-tackle-a-simple-overnighter/",
      "https://visitidaho.org/things-to-do/mountain-biking/south-fork-horseshoe-mahogany-trailhead/",
      "https://reckontrails.com/camping/caribou-targhee-national-forest.html"
    ],
    "access": "Hike-in or permitted bike-in remote backcountry area; no routing or vehicle access implied.",
    "legalityStatus": "Public forest and documented camping; check local orders, access and seasonal conditions.",
    "userFacingCaution": "Nonrouting backcountry area guide, not an exact pad. Verify access and conditions before travel.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.739",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Mapped lake group or public trail reference, not an individual pad."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
