(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-dam-ridge-cemetery-ridge-rule-area",
    "name": "Dam Ridge / Cemetery Ridge — dispersed forest camping area",
    "lat": 47.4021474,
    "lng": -115.9773824,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "US Forest Service — Idaho Panhandle National Forests",
    "layer": "rustic",
    "categoryLabel": "Rustic camping area",
    "subtype": "Dispersed rule-area reference",
    "cost": "Unknown",
    "costDisplay": "Verify current rules and access",
    "description": "Local hiking guide documents camps along the Dam Ridge / Cemetery Ridge road corridor. National Forest ownership independently verified at this ridge reference. Forest-wide camping order limits occupancy to 14 days in 30 and requires relocation at least 5 road miles; follow current notices and stay limits. Some road sections are seasonal. No specific camping pad or motor access established.",
    "website": "https://www.naughtyhiker.com/mastodon-mountain-loop/",
    "sourceUrl": "https://www.naughtyhiker.com/mastodon-mountain-loop/",
    "coordinateSourceUrl": "https://www.anyplaceamerica.com/directory/id/shoshone-county-16079/ridges/dam-ridge-398585/",
    "officialRulesUrl": "https://www.fs.usda.gov/sites/nfs/files/r01/idahopanhandle/publication/alerts/01-04-00-25-002%20Occupancy%20and%20Use%20Order%20for%20Camping%20%28FSsig%29.pdf#page=2",
    "sources": [
      "https://www.naughtyhiker.com/mastodon-mountain-loop/",
      "https://www.anyplaceamerica.com/directory/id/shoshone-county-16079/ridges/dam-ridge-398585/",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_BasicOwnership_01/MapServer/0/query?geometry=-115.9773824%2C47.4021474&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=*&returnGeometry=false&f=json",
      "https://www.fs.usda.gov/sites/nfs/files/r01/idahopanhandle/publication/alerts/01-04-00-25-002%20Occupancy%20and%20Use%20Order%20for%20Camping%20%28FSsig%29.pdf#page=2",
      "https://www.naughtyhiker.com/east-fork-big-creek-loop/",
      "https://turnoutoverlanding.com/road-status/r01-idaho-panhandle?q=229"
    ],
    "access": "Public ridge locality; no route, pad or parking permission. Confirm land manager restrictions, access season and current closures.",
    "legalityStatus": "Forestwide dispersed camping rules and public ownership verified; subject to specific closure and local limits.",
    "userFacingCaution": "Nonrouting broad area reference, not an individual camping pad.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.765",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "GNIS ridge reference on USDA Forest Service land, not a campsite."
  },
  {
    "id": "id-next-seagull-bay-yacht-club",
    "name": "Seagull Bay Yacht Club — nonmember camping",
    "lat": 42.8236,
    "lng": -112.8098,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Seagull Bay Yacht Club",
    "layer": "private",
    "categoryLabel": "Private campground",
    "subtype": "Commercial/nonmember club campground",
    "cost": "Paid",
    "costDisplay": "Confirm current nonmember fees and booking",
    "description": "Club expressly lists nonmember dry and hookup camping. May 2026 local news reports open to weekend campers despite low reservoir water; BLM fee plan confirms comparable basic/full hookup site availability. Confirm current reservoir-related access, reservations and availability.",
    "website": "https://seagullbayyc.com/fees",
    "sourceUrl": "https://seagullbayyc.com/fees",
    "coordinateSourceUrl": "https://www.howsyourriver.com/access_sites/seagull-bay",
    "officialRulesUrl": "https://seagullbayyc.com/fees",
    "sources": [
      "https://seagullbayyc.com/fees",
      "https://www.howsyourriver.com/access_sites/seagull-bay",
      "https://test.blm.gov/sites/default/files/docs/2026-04/Pocatello%20Field%20Office%20Business%20Plan.pdf#page=26",
      "https://localnews8.com/news/2026/05/20/water-woes-boating-season-cut-short-at-seagull-bay/"
    ],
    "access": "Approximate marina reference, not individual campsite; current operator/reservoir restrictions apply.",
    "legalityStatus": "Private club explicitly offers nonmember camping.",
    "userFacingCaution": "Nonrouting marina vicinity only.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.765",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "IDPR boat-ramp facility reference, not a surveyed camping pad."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
