(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const wma=vt.find(r=>r.id==='vt-wma-582');if(wma&&!wma.description.includes('Flagg Pond')){wma.description+=' Primitive camping is prohibited on the Flagg Pond parcel.';wma.userFacingCaution+=' Flagg Pond parcel excluded.';wma.sources=[...new Set([...(wma.sources||[]),"https://www.eregulations.com/vermont/fishing/general-regulations-definitions"] )];wma.lastChecked='2026-12-22';}
const rows=[
  {
    "id": "vt-shadow-pond",
    "name": "Shadow Pond",
    "lat": 44.27,
    "lng": -72.77,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Private booking operator",
    "subtype": "paid advance-reservation private camping",
    "cost": "Paid",
    "costDisplay": "Current rate and availability through booking operator.",
    "description": "One reserved rustic tent or tiny rig campsite, no hookups; vehicle restrictions confirm with host.",
    "website": "https://www.hipcamp.com/en-US/land/vermont-shadow-pond-on-28-peaceful-acres-y0zhm921",
    "sourceUrl": "https://www.hipcamp.com/en-US/land/vermont-shadow-pond-on-28-peaceful-acres-y0zhm921",
    "coordinateSourceUrl": "https://thedyrt.com/camping/vermont/shadow-pond",
    "officialRulesUrl": "https://www.hipcamp.com/en-US/land/vermont-shadow-pond-on-28-peaceful-acres-y0zhm921",
    "sources": [
      "https://www.hipcamp.com/en-US/land/vermont-shadow-pond-on-28-peaceful-acres-y0zhm921",
      "https://thedyrt.com/camping/vermont/shadow-pond"
    ],
    "access": "Reserve first and obtain directions from host. Broad approximate locality from publicly displayed listing; not a private address or exact site.",
    "legalityStatus": "Host publicly advertises camping via reservation.",
    "userFacingCaution": "Approximate nonrouting marker only; do not enter without reservation and host directions.",
    "locationPrecision": "Public listing location rounded to two decimal degrees; no exact campsite.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.565",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  },
  {
    "id": "vt-osmore-pond-remote",
    "name": "Osmore Pond — Remote Camping Area",
    "lat": 44.308494,
    "lng": -72.278599,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "owner": "Vermont State Parks",
    "subtype": "reservation remote tent/lean-to area",
    "cost": "Paid",
    "costDisplay": "State park remote camping fees and reservations, confirm current rates.",
    "description": "Separate remote lean-tos and tent platforms on Osmore Pond; accessed by motorless watercraft or hike. Reserve through New Discovery State Park.",
    "website": "https://www.vtstateparks.com/parks/new-discovery",
    "sourceUrl": "https://www.vtstateparks.com/parks/new-discovery",
    "coordinateSourceUrl": "https://www.lakecount.com/lakes/osmore-pond/",
    "officialRulesUrl": "https://www.vtstateparks.com/parks/new-discovery",
    "sources": [
      "https://www.vtstateparks.com/parks/new-discovery",
      "https://www.lakecount.com/lakes/osmore-pond/",
      "https://www.vtstateparks.com/pdfs/grotonremote.pdf",
      "https://www.vtstateparks.com/camping"
    ],
    "access": "Hike or paddle only; follow official park map and booking. Do not navigate a vehicle to this marker.",
    "legalityStatus": "Host publicly advertises camping via reservation.",
    "userFacingCaution": "Remote camping only. Area marker, not a pad or road navigation destination.",
    "locationPrecision": "Approximate pond-area reference, not an individual campsite.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.565",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  },
  {
    "id": "vt-kettle-pond-remote",
    "name": "Kettle Pond — Remote Camping Area",
    "lat": 44.2955127,
    "lng": -72.3179196,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "owner": "Vermont State Parks",
    "subtype": "reservation remote tent/lean-to area",
    "cost": "Paid",
    "costDisplay": "State park remote camping fees and reservations, confirm current rates.",
    "description": "Remote lean-to and tent sites separate from group campground at east end; hike/paddle access. Confirm current site availability and count with park.",
    "website": "https://www.vtstateparks.com/parks/kettle-pond",
    "sourceUrl": "https://www.vtstateparks.com/parks/kettle-pond",
    "coordinateSourceUrl": "https://www.anyplaceamerica.com/directory/vt/washington-county-50023/lakes/kettle-pond-1458078/",
    "officialRulesUrl": "https://www.vtstateparks.com/parks/kettle-pond",
    "sources": [
      "https://www.vtstateparks.com/parks/kettle-pond",
      "https://www.anyplaceamerica.com/directory/vt/washington-county-50023/lakes/kettle-pond-1458078/",
      "https://www.vtstateparks.com/pdfs/grotonremote.pdf",
      "https://www.vtstateparks.com/camping"
    ],
    "access": "Hike or paddle only; follow official park map and booking. Do not navigate a vehicle to this marker.",
    "legalityStatus": "Host publicly advertises camping via reservation.",
    "userFacingCaution": "Remote camping only. Area marker, not a pad or road navigation destination.",
    "locationPrecision": "Approximate pond-area reference, not an individual campsite.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.565",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
