(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.574",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "id": "vt-northfield-cheney-field",
    "name": "Northfield Town Forest — Cheney Field Permitted Group Camping",
    "lat": 44.1431,
    "lng": -72.65016,
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "owner": "Town of Northfield / Norwich University Shaw Outdoor Center coordination",
    "subtype": "permitted organized group camping",
    "cost": "Unknown",
    "costDisplay": "Confirm group permit arrangements and fees.",
    "description": "Official group-use rules identify Cheney Field for overnight organized group camping subject to permission, portable toilets and access restrictions. Not general public camping.",
    "website": "https://home.norwich.edu/on/campus-life/fitness-recreation/shaw-outdoor-center/reservations-group-use-policies",
    "sourceUrl": "https://home.norwich.edu/on/campus-life/fitness-recreation/shaw-outdoor-center/reservations-group-use-policies",
    "coordinateSourceUrl": "https://mapcarta.com/W381076250",
    "officialRulesUrl": "https://www.northfield-vt.gov/town-forest",
    "sources": [
      "https://home.norwich.edu/on/campus-life/fitness-recreation/shaw-outdoor-center/reservations-group-use-policies",
      "https://www.northfield-vt.gov/town-forest",
      "https://mapcarta.com/W381076250",
      "https://centralvtplanning.org/wp-content/uploads/2021/02/21-02-23-TAC-Meeting-Packet.pdf#page=25"
    ],
    "access": "Approved groups only; no motor vehicle access unless separately authorized.",
    "legalityStatus": "Explicit overnight group permission procedure, not general camping.",
    "userFacingCaution": "Confirm prior group authorization and portable toilets; no drop-in or road routing.",
    "locationPrecision": "Mapped field centroid, no exact campsite."
  },
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.574",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "id": "vt-pransky-farm-event-camp",
    "name": "Pransky Farm — Recurring Event Camping",
    "lat": 44.4,
    "lng": -72.3,
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Event operator",
    "subtype": "event-only authorized camping",
    "cost": "Paid",
    "costDisplay": "Camping included with qualifying event ticket; check upcoming dates.",
    "description": "Recurring music events have advertised field/wooded tent camping, limited RV options and no hookups. No confirmed 2027 event date at time of review. No general public overnight use.",
    "website": "https://onelovermont.com/festival-info",
    "sourceUrl": "https://onelovermont.com/festival-info",
    "coordinateSourceUrl": "https://edits.nationalmap.gov/apps/gaz-domestic/public/summary/1462061",
    "officialRulesUrl": "https://www.summit-school.org/old-time-on-the-onion-1",
    "sources": [
      "https://onelovermont.com/festival-info",
      "https://onelovermont.com/about-one-love",
      "https://www.summit-school.org/old-time-on-the-onion-1",
      "https://community.sevendaysvt.com/vermont/LocationEvents?oid=38809138&type=past"
    ],
    "access": "Event attendees only, confirm future event date with operator.",
    "legalityStatus": "Operator explicitly permits camping during designated events; no future date established.",
    "userFacingCaution": "Cabot area marker only; no routing or ordinary camping.",
    "locationPrecision": "General Cabot town reference, not venue or campsite coordinates."
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
