(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-flat-rock-northwest",
    "name": "Flat Rock State Forest — northwestern Rock Road/Burdo Road primitive tract",
    "lat": 44.867,
    "lng": -73.6618,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Clinton",
    "nearestTown": "Altona",
    "owner": "NYS DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "At-large primitive area",
    "cost": "Free",
    "costDisplay": "Free; extended/group permit",
    "description": "Distinct northwestern public forest tract along Rock/Burdo Road; DEC permits at-large primitive camping on the property. Approximate forest-area reference derived from official map; exact entrance not confirmed. Observe 150-foot setbacks; permit required for more than three nights or groups of ten or more.",
    "website": "https://dec.ny.gov/places/flat-rock-state-forest",
    "sourceUrl": "https://dec.ny.gov/places/flat-rock-state-forest",
    "coordinateSourceUrl": "https://dec.ny.gov/sites/default/files/mapflatrock.pdf",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/flat-rock-state-forest",
      "https://dec.ny.gov/sites/default/files/mapflatrock.pdf",
      "https://dec.ny.gov/things-to-do/camping/primitive",
      "https://exploreadkcoast.wordpress.com/2013/08/27/the-august-project-8-27-13-the-altona-flat-rock-preserve/"
    ],
    "access": "Walk-in; exact entrance unconfirmed; stay on posted public state land. Never navigate to this approximate forest reference.",
    "legalityStatus": "Current DEC property guidance documents primitive camping.",
    "userFacingCaution": "Nonrouting access reference only, not a designated pad or vehicle campsite.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Public access reference, not exact campsite",
    "lastChecked": "2026-12-31",
    "dataCorrectionVersion": "v23.1.1083"
  },
  {
    "id": "ny-salmon-river-osceola-primitive-farm",
    "name": "Salmon River 165-acre farm — Osceola primitive camping",
    "lat": 43.50007,
    "lng": -75.72213,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Lewis",
    "nearestTown": "Osceola",
    "owner": "Private operator",
    "layer": "private",
    "categoryLabel": "Private",
    "subtype": "Rustic tent camping",
    "cost": "Paid",
    "costDisplay": "Paid; check operator availability and pricing",
    "description": "Primitive camping on a private 165-acre property beside Salmon River, with spaced tent sites and separate RV booking on the same farm. No hookups confirmed. Book through operator; exact arrival directions furnished after booking.",
    "website": "https://www.vrbo.com/en-ca/cottage-rental/p3932940vb",
    "sourceUrl": "https://www.vrbo.com/en-ca/cottage-rental/p3932940vb",
    "coordinateSourceUrl": "https://topoquest.com/place/new-york/populated-place/osceola/959510",
    "sources": [
      "https://www.vrbo.com/en-ca/cottage-rental/p3932940vb",
      "https://www.expedia.com/Camden-Hotels-Private-Tent-Camping-Along-The-Salmon-River-On-165-Acre-Farm.h103770400.Hotel-Information",
      "https://topoquest.com/place/new-york/populated-place/osceola/959510"
    ],
    "access": "Advance reservation; Osceola locality shown only. Follow operator directions.",
    "legalityStatus": "Current operator offers primitive overnight camping by reservation.",
    "userFacingCaution": "Locality reference only, not exact campsite or driving route.",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Approximate locality, not exact campsite",
    "lastChecked": "2026-12-31",
    "dataCorrectionVersion": "v23.1.1083"
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
