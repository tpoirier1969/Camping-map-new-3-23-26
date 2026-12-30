(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-stormy-ridge-frightmare-farm",
    "name": "Stormy Ridge Frightmare Farm — rustic camping",
    "lat": 42.40802924,
    "lng": -77.9284969,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Allegany",
    "nearestTown": "Birdsall/Canaseraga",
    "owner": "Camp operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved rustic tent/RV camping",
    "cost": "Paid or conditional",
    "costDisplay": "Confirm reservation, eligibility and current fee",
    "description": "Seasonal rustic camping separate from event, standard pitches max six, tents or RVs, outhouse, carry potable water, generators prohibited 11pm–7am, leashed pets. 2026 season May20–Oct31; confirm next opening.",
    "website": "https://www.stormyridgefrightmarefarm.productions/camping-at-stormy-ridge",
    "sourceUrl": "https://www.stormyridgefrightmarefarm.productions/camping-at-stormy-ridge",
    "coordinateSourceUrl": "https://www.stormyridgefrightmarefarm.productions/camping-at-stormy-ridge",
    "officialRulesUrl": "https://www.stormyridgefrightmarefarm.productions/frequently-asked-questions",
    "sources": [
      "https://www.stormyridgefrightmarefarm.productions/camping-at-stormy-ridge",
      "https://www.stormyridgefrightmarefarm.productions/camping-at-stormy-ridge/book-now",
      "https://www.stormyridgefrightmarefarm.productions/frequently-asked-questions"
    ],
    "access": "Reserve with operator for seasonal campsite; no free overnight claim.",
    "legalityStatus": "Operator advertises overnight camping subject to booking or eligibility.",
    "userFacingCaution": "Nonrouting facility/locality reference, not exact pad or driveway.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published 3594 Old Worden Road, Census address-range reference, not exact pad.",
    "lastChecked": "2026-12-30",
    "dataCorrectionVersion": "v23.1.1060"
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
