(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-green-mountain-monastery",
    "name": "Green Mountain Monastery — Thomas Berry Sanctuary Tent Camping",
    "lat": 44.60794384,
    "lng": -72.25102872,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Green Mountain Monastery",
    "subtype": "donation-based designated tent camping by prior arrangement",
    "cost": "Paid",
    "costDisplay": "Suggested camping-only donation $25–50; additional optional meal/shower arrangement. Confirm with operator.",
    "description": "Monastery welcomes tent campers on designated grounds by prior arrangement. Bring your own tent; no RV camping inferred.",
    "website": "https://www.greenmountainmonastery.org/camping-on-the-land.php",
    "sourceUrl": "https://www.greenmountainmonastery.org/camping-on-the-land.php",
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=420%20Hillcrest%20Rd%2C%20Greensboro%2C%20VT%2005841&benchmark=Public_AR_Current&format=json",
    "officialRulesUrl": "https://www.greenmountainmonastery.org/camping-on-the-land.php",
    "sources": [
      "https://www.greenmountainmonastery.org/camping-on-the-land.php",
      "https://greenmountainmonastery.org/contact-us.php",
      "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=420%20Hillcrest%20Rd%2C%20Greensboro%2C%20VT%2005841&benchmark=Public_AR_Current&format=json"
    ],
    "access": "Contact operator before visiting. 420 Hillcrest Rd, Greensboro; approximate road address reference only, no campsite or vehicle route.",
    "legalityStatus": "Operator explicitly offers tent camping, with suggested donation and prior contact.",
    "userFacingCaution": "Nonrouting interpolated address point, not an exact campsite. Check current visitor and camping requirements.",
    "locationPrecision": "U.S. Census geocoder matched public institutional street address; interpolated road location.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.552",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  },
  {
    "id": "vt-old-stone-house-museum",
    "name": "Old Stone House Museum & Historic Village Camping",
    "lat": 44.83585565,
    "lng": -72.16594975,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Old Stone House Museum & Historic Village",
    "subtype": "paid designated car and walk-in tent camping",
    "cost": "Paid",
    "costDisplay": "Current rates and availability via reservation.",
    "description": "Museum offers designated car camping and walk/drop-off tent camping on its campus. No campfires. Separate membership-only Harvest Hosts offer is not unrestricted RV camping.",
    "website": "https://oldstonehousemuseum.org/stay-with-us/",
    "sourceUrl": "https://oldstonehousemuseum.org/stay-with-us/",
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=109%20Old%20Stone%20House%20Road%2C%20Brownington%2C%20VT%2005860&benchmark=Public_AR_Current&format=json",
    "officialRulesUrl": "https://oldstonehousemuseum.org/stay-with-us/",
    "sources": [
      "https://oldstonehousemuseum.org/stay-with-us/",
      "https://oldstonehousemuseum.org/plan-your-visit/",
      "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=109%20Old%20Stone%20House%20Road%2C%20Brownington%2C%20VT%2005860&benchmark=Public_AR_Current&format=json",
      "https://www.hipcamp.com/en-US/land/vermont-old-stone-house-museum-vt-lz9hdymp"
    ],
    "access": "Reserve with operator; public visitor address 109 Old Stone House Road, Brownington. Approximate facility reference only, no exact site vehicle directions.",
    "legalityStatus": "Operator expressly advertises reservable overnight camping.",
    "userFacingCaution": "Nonrouting interpolated public facility address; not a precise tent pitch. No campfires; follow current rules.",
    "locationPrecision": "U.S. Census geocoder matched public museum street address; interpolated road point.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.552",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
