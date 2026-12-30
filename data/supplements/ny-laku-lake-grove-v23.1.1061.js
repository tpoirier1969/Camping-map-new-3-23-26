(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-laku-rv-campground-crown-point",
    "name": "Laku RV Campground",
    "lat": 43.99702724,
    "lng": -73.44963718,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Essex",
    "nearestTown": "Crown Point",
    "owner": "Camp operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved RV campground",
    "cost": "Paid or conditional",
    "costDisplay": "Confirm reservation, eligibility and current fee",
    "description": "Full-hookup RV park advertises 2027 seasonal slots and short-term week/two-week RV stays. Property sale listing October 2026 confirms camping bookings; confirm current operator and availability.",
    "website": "https://www.lakurvcampground.com/",
    "sourceUrl": "https://www.lakurvcampground.com/",
    "coordinateSourceUrl": "https://www.lakurvcampground.com/",
    "officialRulesUrl": "https://www.lakurvcampground.com/amenities",
    "sources": [
      "https://www.lakurvcampground.com/",
      "https://www.lakurvcampground.com/amenities",
      "https://lakegeorgenyrealestate.com/properties/42-bridge-road-crown-point-ny-us-12928-20261026151800441823000000"
    ],
    "access": "Paid advance RV reservation; minimum stay policies may apply; no tent or boondocking claim.",
    "legalityStatus": "Operator advertises overnight camping subject to booking or eligibility.",
    "userFacingCaution": "Nonrouting facility/locality reference, not exact pad or driveway.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published 42 Bridge Rd Census address-range reference, not campground entrance or pad.",
    "lastChecked": "2026-12-30",
    "dataCorrectionVersion": "v23.1.1061"
  },
  {
    "id": "ny-lake-grove-park-alpine",
    "name": "Lake Grove Park",
    "lat": 42.35925757,
    "lng": -76.72958358,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Schuyler",
    "nearestTown": "Alpine/Catharine",
    "owner": "Camp operator",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved RV campground",
    "cost": "Paid or conditional",
    "costDisplay": "Confirm reservation, eligibility and current fee",
    "description": "Private RV park, operator FAQ explicitly accepts weekend/week transient stays as well as seasonal sites. Current 2026 activities. Confirm equipment age rules, current fees and availability.",
    "website": "https://lakegrovepark.com/faq/",
    "sourceUrl": "https://lakegrovepark.com/faq/",
    "coordinateSourceUrl": "https://lakegrovepark.com/lakegrovepark/wp-content/uploads/Lease-LGP-rev-7.pdf",
    "officialRulesUrl": "https://lakegrovepark.com/faq/",
    "sources": [
      "https://lakegrovepark.com/faq/",
      "https://lakegrovepark.com/",
      "https://lakegrovepark.com/lakegrovepark/wp-content/uploads/Lease-LGP-rev-7.pdf"
    ],
    "access": "Advance operator reservation; equipment conditions and availability, confirm directly.",
    "legalityStatus": "Operator advertises overnight camping subject to booking or eligibility.",
    "userFacingCaution": "Nonrouting facility/locality reference, not exact pad or driveway.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published 2619 County Route 6 Census address-range park reference, not exact pad.",
    "lastChecked": "2026-12-30",
    "dataCorrectionVersion": "v23.1.1061"
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
