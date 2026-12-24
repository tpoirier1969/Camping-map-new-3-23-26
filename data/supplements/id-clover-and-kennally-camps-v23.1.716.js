(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-camping-on-the-farm-clover",
    "name": "Camping on the Farm — Clover/Filer reservation area",
    "lat": 42.51,
    "lng": -114.69,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Private camping operator",
    "subtype": "Bookable private tent/RV camp",
    "cost": "Paid / reservation",
    "costDisplay": "Paid / reservation",
    "description": "Small working-farm campsite southwest of Filer near the community of Clover. Host advertises RV power and water, toilet and sink, tent camping, and multiple guests report overnight stays. Advance booking only; no walk-in private-property access.",
    "website": "https://www.hipcamp.com/en-US/land/idaho-camping-on-the-farm-qeoh0lkp",
    "sourceUrl": "https://www.hipcamp.com/en-US/land/idaho-camping-on-the-farm-qeoh0lkp",
    "coordinateSourceUrl": "https://edits.nationalmap.gov/apps/gaz-domestic/public/search/names/396309",
    "officialRulesUrl": "https://www.hipcamp.com/en-US/land/idaho-camping-on-the-farm-qeoh0lkp",
    "currentConditionsUrl": "https://www.hipcamp.com/en-US/land/idaho-camping-on-the-farm-qeoh0lkp",
    "sources": [
      "https://www.hipcamp.com/en-US/land/idaho-camping-on-the-farm-qeoh0lkp",
      "https://edits.nationalmap.gov/apps/gaz-domestic/public/search/names/396309"
    ],
    "access": "Book in advance; no walk-in access. Use host instructions, never this locality pin.",
    "legalityStatus": "Host advertises public-facing bookable overnight camping, with multiple guest reports.",
    "userFacingCaution": "Approximate community reference only; not host property or entrance.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.716",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Rounded public locality reference, not actual campsite, property, or entrance."
  },
  {
    "id": "id-next-kennally-creek-stock-area",
    "name": "Kennally Creek / upper Paddy Flat Road — primitive equestrian camping area",
    "lat": 44.78142775,
    "lng": -115.87432881,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "boondocking",
    "categoryLabel": "Boondocking / Dispersed",
    "owner": "US Forest Service — Payette National Forest",
    "subtype": "Primitive equestrian camping area",
    "cost": "Check current rules and fees",
    "costDisplay": "Check current rules and fees",
    "description": "The local Back Country Horsemen guide identifies a separate stock camping area just outside Kennally Creek developed campground, with horse-trailer parking, stock-water access and highline spots; its schedule lists a September 2027 camping event here. USFS identifies dispersed recreation in management area 8, and official MVUM shows public designated Paddy Flat FR50388 approach. Avoid mine openings, follow closure signs, and verify seasonal road conditions and fees. The marker is a road-end vicinity only, not an individual horse camp, campsite, parking space or entrance.",
    "website": "https://sbbchidaho.org/PDF/Kennally_Creek_Trail.pdf#page=2",
    "sourceUrl": "https://sbbchidaho.org/PDF/Kennally_Creek_Trail.pdf#page=2",
    "coordinateSourceUrl": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1",
    "officialRulesUrl": "https://www.fs.usda.gov/media/111691#page=2",
    "currentConditionsUrl": "https://apps.fs.usda.gov/fsgisx02/rest/services/r04/R04_Alerts_And_Closures_01/MapServer/0",
    "sources": [
      "https://sbbchidaho.org/PDF/Kennally_Creek_Trail.pdf#page=2",
      "https://sbbchidaho.org/html/activities2.html",
      "https://www.fs.usda.gov/media/111691#page=2",
      "https://www.recreation.gov/camping/campgrounds/10176163",
      "https://www.recreation.gov/camping/campgrounds/250043",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0",
      "https://apps.fs.usda.gov/fsgisx02/rest/services/r04/R04_Alerts_And_Closures_01/MapServer/0"
    ],
    "access": "Nonrouting area guide, not a verified individual overnight pad; check current forest orders, conditions, permitted route and stock-site rules.",
    "legalityStatus": "Public USFS area permits dispersed recreation; horsemen group documents a separate stock camping area. No three independent overnight reports or exact vehicle-accessible site claimed.",
    "userFacingCaution": "Area vicinity only; verify current access, applicable mine-area closures, stock and camping rules before staying.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.716",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Public road-end area context from official MVUM, not actual campsite or trailhead entrance."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
