(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-silver-lake-buckhorn-outlet",
    "name": "Silver Lake Wilderness — Buckhorn Lake Outlet campsite",
    "lat": 43.4288857,
    "lng": -74.4960501,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Hamilton",
    "nearestTown": "Piseco",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "NPT primitive tent campsite reference",
    "cost": "Free",
    "costDisplay": "Free, first come first served; check DEC rules",
    "description": "DEC's adopted Silver Lake Wilderness UMP inventory explicitly lists one designated Buckhorn Lake Outlet primitive campsite (p.29). Current NPT trail organization reports tent sites west of the trail at the crossing (mile 38.77). Approximately 1.3 miles hiking from the Piseco trailhead to the outlet falls, per local tourism. Verify signed site and current conditions; the reference coordinate is the falls/outlet, not the tent pad. Separate from broad walk-in area reference.",
    "website": "https://dec.ny.gov/places/silver-lake-wilderness",
    "sourceUrl": "https://extapps.dec.ny.gov/docs/lands_forests_pdf/slwaump.pdf",
    "coordinateSourceUrl": "https://www.visitsacandaga.com/falls-on-outlet-from-buckhorn-lake/",
    "officialRulesUrl": "https://dec.ny.gov/places/silver-lake-wilderness",
    "sources": [
      "https://extapps.dec.ny.gov/docs/lands_forests_pdf/slwaump.pdf",
      "https://nptrail.org/trip-planning/section-descriptions-and-mileages/",
      "https://www.visitsacandaga.com/falls-on-outlet-from-buckhorn-lake/",
      "https://dec.ny.gov/places/silver-lake-wilderness"
    ],
    "access": "Hike in from NPT; check trail conditions and water crossing.",
    "legalityStatus": "Listed designated tent site in DEC adopted UMP and corroborated by current trail guide; obey current posted designation.",
    "userFacingCaution": "Nonrouting outlet/falls reference only; not exact tent pad, road or vehicle camp.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.980",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published tourism outlet falls GPS reference only."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
