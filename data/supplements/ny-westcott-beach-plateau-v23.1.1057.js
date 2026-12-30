(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-westcott-beach-plateau-camping",
    "name": "Westcott Beach State Park — Plateau Camping Area",
    "lat": 43.891824,
    "lng": -76.1162981,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Jefferson",
    "nearestTown": "Henderson",
    "owner": "New York State Parks",
    "layer": "modern",
    "categoryLabel": "Modern campgrounds",
    "subtype": "Separate state park reservable campground area",
    "cost": "Paid or conditional",
    "costDisplay": "Confirm reservation, eligibility and current fee",
    "description": "Plateau campground across highway from lower beach campground, separately accessible from Ridge Road; paid tent/RV sites, selected electrical. Official 2027 season May14–Oct10, lower sites through Sep5 and post-Labor Day lower beach/boat launch construction closure. Confirm current access.",
    "website": "https://newyorkstateparks.reserveamerica.com/campgroundDetails.do?contractCode=NY&parkId=468",
    "sourceUrl": "https://newyorkstateparks.reserveamerica.com/campgroundDetails.do?contractCode=NY&parkId=468",
    "coordinateSourceUrl": "https://rvinglife.com/listing/westcott-beach-plateau-camping-henderson-new-york",
    "officialRulesUrl": "https://newyorkstateparks.reserveamerica.com/campgroundDetails.do?contractCode=NY&parkId=468",
    "sources": [
      "https://newyorkstateparks.reserveamerica.com/campgroundDetails.do?contractCode=NY&parkId=468",
      "https://rvinglife.com/listing/westcott-beach-plateau-camping-henderson-new-york",
      "https://cnyhiking.com/NYSP-WestcottBeach.htm",
      "https://maps.campendium.com/us/henderson-ny/camping-rv/westcott-beach-state-park-campground"
    ],
    "access": "Advance reservation and designated campground approach; separate Plateau area from lower campground, no dispersed camping claim.",
    "legalityStatus": "Managing agency offers overnight camping with reservation and fees.",
    "userFacingCaution": "Nonrouting facility/locality reference, not exact pad or driveway.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Mapped campground area reference; not surveyed pad or turn-by-turn route.",
    "lastChecked": "2026-12-30",
    "dataCorrectionVersion": "v23.1.1057"
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
