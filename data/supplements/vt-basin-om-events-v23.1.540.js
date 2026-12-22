(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "cost": "Paid",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.540",
    "id": "vt-basin-bluegrass-festival-camping",
    "name": "Basin Bluegrass Festival — Wyman’s Fields",
    "lat": 43.81795,
    "lng": -73.046,
    "owner": "Basin Bluegrass Festival / event landowner",
    "subtype": "ticketed event camping only",
    "costDisplay": "Camping included with weekend ticket; confirm 2027 ticket and saved-site fees.",
    "description": "Official July 8–11, 2027 festival permits camping Thursday through Sunday with a weekend ticket. Earlier arrival and reserved-site rules differ. No ordinary campground availability established.",
    "website": "https://basinbluegrassfestival.com/festival-infomation/",
    "sourceUrl": "https://basinbluegrassfestival.com/festival-infomation/",
    "coordinateSourceUrl": "https://rosap.ntl.bts.gov/view/dot/65801/dot_65801_DS1.pdf#page=119",
    "sources": [
      "https://basinbluegrassfestival.com/",
      "https://basinbluegrassfestival.com/festival-infomation/",
      "https://basinbluegrassfestival.com/contact/",
      "https://rosap.ntl.bts.gov/view/dot/65801/dot_65801_DS1.pdf#page=119",
      "https://www.addisonindependent.com/2006/07/02/bluegrass-at-basin/"
    ],
    "access": "Official directions use Basin Road toward Wyman Road, Brandon. Follow posted festival directions and ticketing rules; do not navigate to the reference marker.",
    "legalityStatus": "Organizer expressly permits ticketed camping; current event dates published.",
    "userFacingCaution": "Event ticket required; no general public boondocking. Location is approximate Basin Road reference, not a verified entrance or site.",
    "locationPrecision": "Federal transportation inventory road reference in event vicinity; no exact campsite."
  },
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "cost": "Paid",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.540",
    "id": "vt-om-retreat-west-mountain-inn",
    "name": "West Mountain Inn — OM Retreat Camping",
    "lat": 43.0739,
    "lng": -73.16864,
    "owner": "West Mountain Inn / OM Retreat",
    "subtype": "paid retreat-only camping and limited car camping",
    "costDisplay": "Paid retreat attendance and separate camping package when available; dates and rates TBA.",
    "description": "The OM Retreat advertises limited forest experience car camping and tent camping at West Mountain Inn, with 2027 dates to be announced. No year-round camping permission inferred.",
    "website": "https://www.theomfestival.org/vermont-faq",
    "sourceUrl": "https://www.theomfestival.org/vermont-faq",
    "coordinateSourceUrl": "https://mapcarta.com/W1210160840",
    "sources": [
      "https://www.theomfestival.org/",
      "https://www.theomfestival.org/vermont-faq",
      "https://westmountaininn.com/contacts/",
      "https://mapcarta.com/W1210160840"
    ],
    "access": "144 West Mountain Inn Road, Arlington. Confirm retreat dates and camping package in advance.",
    "legalityStatus": "Organizer confirms camping for ticketed guests only; future dates conditional.",
    "userFacingCaution": "Not an ordinary campground or free boondocking spot. Retreat registration and camping booking required.",
    "locationPrecision": "Public venue/business reference; camping location not exact."
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
