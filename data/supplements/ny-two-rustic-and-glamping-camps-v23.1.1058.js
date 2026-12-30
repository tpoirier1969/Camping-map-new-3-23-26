(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-battenkill-glamping-resort",
    "name": "Battenkill Glamping Resort (formerly The Preserve)",
    "lat": 43.06963,
    "lng": -73.332794,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Washington",
    "nearestTown": "Cambridge",
    "owner": "Camp operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved furnished tent camping",
    "cost": "Paid or conditional",
    "costDisplay": "Confirm reservation, eligibility and current fee",
    "description": "Seasonal furnished tent cabins, domes and off-grid trailer rentals; no bring-your-own tent or RV claim. Distinct from Battenkill Riversports and River’s Edge.",
    "website": "https://battenkillresort.com/map/",
    "sourceUrl": "https://battenkillresort.com/map/",
    "coordinateSourceUrl": "https://maps.campendium.com/us/ny/camping-rv/the-preserve-battenkill-river-glamping-resort-ny--0",
    "officialRulesUrl": "https://battenkillresort.com/contact/",
    "sources": [
      "https://battenkillresort.com/map/",
      "https://maps.campendium.com/us/ny/camping-rv/the-preserve-battenkill-river-glamping-resort-ny--0",
      "https://www.hipcamp.com/en-US/land/new-york-battenkill-glamping-resort-2ejhyo0p",
      "https://battenkillresort.com/contact/"
    ],
    "access": "Advance operator reservation; park and walk or golf cart as directed.",
    "legalityStatus": "Operator advertises overnight camping subject to booking or eligibility.",
    "userFacingCaution": "Nonrouting facility/locality reference, not exact pad or driveway.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published facility point 935 State Route 313; not exact tent or driveway.",
    "lastChecked": "2026-12-30",
    "dataCorrectionVersion": "v23.1.1058"
  },
  {
    "id": "ny-finger-lakes-camp-out-rock-stream",
    "name": "Finger Lakes Camp Out",
    "lat": 42.443244,
    "lng": -76.950421,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Schuyler",
    "nearestTown": "Rock Stream/Reading",
    "owner": "Camp operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved rustic tent/RV camping",
    "cost": "Paid or conditional",
    "costDisplay": "Confirm reservation, eligibility and current fee",
    "description": "Host-listed rustic 27-acre camping, four sites under Reading planning board approval PB25-25 June 18 2025. Tents and campers up to 25 ft, fire rings, tables, portable toilet; bring potable water. Confirm availability.",
    "website": "https://thedyrt.com/camping/new-york/finger-lakes-camp-out",
    "sourceUrl": "https://thedyrt.com/camping/new-york/finger-lakes-camp-out",
    "coordinateSourceUrl": "https://thedyrt.com/camping/new-york/finger-lakes-camp-out",
    "officialRulesUrl": "https://townofreadingny.org/wp-content/uploads/bsk-pdf-manager/2025/07/Planning-Board-minutes-6-18-25.pdf#page=2",
    "sources": [
      "https://thedyrt.com/camping/new-york/finger-lakes-camp-out",
      "https://townofreadingny.org/wp-content/uploads/bsk-pdf-manager/2025/07/Planning-Board-minutes-6-18-25.pdf#page=2"
    ],
    "access": "Advance host reservation, no unrestricted camping. Permit allows two tents or hard-shell unit and tent, six occupants, two cars max; carry out.",
    "legalityStatus": "Operator advertises overnight camping subject to booking or eligibility.",
    "userFacingCaution": "Nonrouting facility/locality reference, not exact pad or driveway.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published campground listing map point, nonrouting and not surveyed pad.",
    "lastChecked": "2026-12-30",
    "dataCorrectionVersion": "v23.1.1058"
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
