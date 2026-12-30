(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-tioughnioga-permit-area",
    "name": "Tioughnioga WMA — seasonal permit camping area",
    "lat": 42.8331985,
    "lng": -75.7931976,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Madison",
    "nearestTown": "New Woodstock",
    "owner": "NYSDEC",
    "layer": "rustic",
    "categoryLabel": "Rustic campgrounds",
    "subtype": "Seasonal permit-only WMA camping area",
    "cost": "Permit / verify fee",
    "costDisplay": "Written permit required; confirm fees.",
    "description": "Approved DEC access plan permits camping from September 15 to March 31 only at two designated parking areas. First-come permits through Cortland Wildlife office; apply at least 30 days before desired dates. Under 6 NYCRR §51.3 camping requires Regional Manager written permission. Exact designated camping parking areas unconfirmed; map marker is a general WMA access reference only.",
    "website": "https://dec.ny.gov/places/tioughnioga-wildlife-management-area",
    "sourceUrl": "https://extapps.dec.ny.gov/docs/wildlife_pdf/apuptioughnioga.pdf#page=17",
    "coordinateSourceUrl": "https://dec.ny.gov/places/tioughnioga-wildlife-management-area",
    "officialRulesUrl": "https://extapps.dec.ny.gov/docs/wildlife_pdf/p51expressterms.pdf#page=3",
    "sources": [
      "https://dec.ny.gov/places/tioughnioga-wildlife-management-area",
      "https://extapps.dec.ny.gov/docs/wildlife_pdf/apuptioughnioga.pdf#page=17",
      "https://extapps.dec.ny.gov/docs/wildlife_pdf/p51expressterms.pdf#page=3",
      "https://extapps.dec.ny.gov/docs/regions_pdf/tioughbr.pdf#page=2"
    ],
    "access": "Written permit and assigned designated parking area only. Check current season, vehicle access and closures before travel.",
    "legalityStatus": "Seasonal permit-only camping under DEC approved site-specific plan; no unrestricted camping.",
    "userFacingCaution": "Nonrouting Dugway Road access reference, NOT confirmed campsite or authorized overnight parking; ask DEC for exact assignment.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.1007",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Official DEC WMA access coordinate, designated camping area unverified."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
