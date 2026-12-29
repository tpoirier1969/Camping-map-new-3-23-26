(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-beaver-brook-wall-tents",
    "name": "Beaver Brook Outfitters — wall tent camping",
    "lat": 43.7170486,
    "lng": -74.0105285,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Warren",
    "nearestTown": "North Creek",
    "owner": "Beaver Brook Outfitters",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved walk-in furnished canvas camping",
    "cost": "Paid or conditional",
    "costDisplay": "Reserved camping; check rates",
    "description": "Three furnished seasonal wall tents behind the Hudson River base, steep short walk only; no driving to tents. Bathhouse; group exclusive rental can include additional tent space. Memorial Day through Columbus Day weekends. 3921 Route 28.",
    "website": "https://www.beaverbrook.net/about-us/walltents/",
    "sourceUrl": "https://www.beaverbrook.net/about-us/walltents/",
    "coordinateSourceUrl": "https://steller.co/p/beaver-brook-outfitters-3HtZG2hkPavXzrnEtKygRjw",
    "officialRulesUrl": "https://www.beaverbrook.net/about-us/walltents/",
    "sources": [
      "https://www.beaverbrook.net/about-us/walltents/",
      "https://steller.co/p/beaver-brook-outfitters-3HtZG2hkPavXzrnEtKygRjw",
      "https://johnsburgny.gov/resources/",
      "https://www.beaverbrook.net/about-us/contact-us/"
    ],
    "access": "Reserve with operator; confirm availability and obtain exact campsite directions.",
    "legalityStatus": "Operator explicitly offers overnight camping subject to reservation conditions; no unrestricted camping.",
    "userFacingCaution": "Nonrouting facility reference only; not a campsite pad. Contact operator for campsite access details before travel.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.998",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published business/facility point, not individual campsite or verified entrance."
  },
  {
    "id": "ny-crosspatch-ranch",
    "name": "Crosspatch Ranch — primitive camping",
    "lat": 42.236628,
    "lng": -78.763384,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Cattaraugus",
    "nearestTown": "Little Valley",
    "owner": "The Crosspatch Ranch",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved private primitive tent and campervan camping",
    "cost": "Paid or conditional",
    "costDisplay": "Reserved camping; check rates",
    "description": "Operator lists primitive camping and campervan parking with camping reservations; rural working horse ranch, 5281 Baker Road, Salamanca postal address. Linked booking page redirects and Pitchup does not accept bookings, confirm directly before visiting; current rates and pad availability not verified.",
    "website": "https://www.thecrosspatchranch.com/stay",
    "sourceUrl": "https://www.thecrosspatchranch.com/stay",
    "coordinateSourceUrl": "https://enchantedmountains.com/place/crosspatch-horse-ranch",
    "officialRulesUrl": "https://www.thecrosspatchranch.com/stay",
    "sources": [
      "https://www.thecrosspatchranch.com/stay",
      "https://enchantedmountains.com/place/crosspatch-horse-ranch",
      "https://www.pitchup.com/en-us/campsites/usa/northeast/new_york/salamanca/the-crosspatch/",
      "https://www.thecrosspatchranch.com/"
    ],
    "access": "Reserve with operator; confirm availability and obtain exact campsite directions.",
    "legalityStatus": "Operator explicitly offers overnight camping subject to reservation conditions; no unrestricted camping.",
    "userFacingCaution": "Nonrouting facility reference only; not a campsite pad. Contact operator for campsite access details before travel.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.998",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published business/facility point, not individual campsite or verified entrance."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
