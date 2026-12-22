(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "ownerLevel": "Private",
    "cost": "Paid",
    "markerType": "system",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published campground facility reference, not individual pad.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.524",
    "id": "vt-private-base-camp-jay",
    "name": "Base Camp RV Park and Campground",
    "lat": 44.94586,
    "lng": -72.44067,
    "nearestTown": "Jay",
    "owner": "Base Camp RV Park",
    "subtype": "privately operated campsite and RV park",
    "costDisplay": "Paid reservations; confirm rates and amenities directly.",
    "description": "Campground at 1181 VT-242. July 2026 outdoor club itinerary provides separate campsite reservations and current operator phone; mapped caravan facility matches address. No confirmed specific hookup details.",
    "website": "https://www.basecampjay.com",
    "sourceUrl": "https://www.gayoutdoors.org/page.cfm?id=6176&sectionid=103&status=&typeofsite=events-detail",
    "coordinateSourceUrl": "https://mapcarta.com/W1022438883",
    "sources": [
      "https://www.gayoutdoors.org/page.cfm?id=6176&sectionid=103&status=&typeofsite=events-detail",
      "https://mapcarta.com/W1022438883",
      "https://www.camptrailhq.com/campsites/base-camp-rv-park-and-campground/"
    ],
    "access": "1181 VT-242, Jay. Check reservations by telephone and season; do not assume availability.",
    "legalityStatus": "Commercial camping confirmed by current-year trip guide and campground map",
    "userFacingCaution": "Official website unavailable at check; call operator before relying on facilities or season."
  },
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "ownerLevel": "Private",
    "cost": "Paid",
    "markerType": "system",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Published campground facility reference, not individual pad.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.524",
    "id": "vt-private-howells-arlington",
    "name": "Howell’s Camping Area",
    "lat": 43.07007,
    "lng": -73.163616,
    "nearestTown": "Arlington",
    "owner": "Howell’s Camping Area",
    "subtype": "privately operated seasonal RV/tent campground",
    "costDisplay": "Paid; confirm current rates directly.",
    "description": "Town hazard mitigation plan dated 2025 and uploaded April 2026 identifies Howell’s 20 campsites on No Name Road. 2024 camping directory reports RV/tent sites, hookups, showers and restrooms. Current operating details not independently confirmed.",
    "website": "https://www.howellscampingarea.com",
    "sourceUrl": "https://anrweb.vt.gov/PubDocs/DEC/FoF/Production/PDFs/LocalHazardMitigationPlan_Arlington_Uploaded_2026_04_02_at_4_41_08PM.pdf#page=13",
    "coordinateSourceUrl": "https://maps.campendium.com/us/arlington-vt/camping-rv/howells-camping-area",
    "sources": [
      "https://anrweb.vt.gov/PubDocs/DEC/FoF/Production/PDFs/LocalHazardMitigationPlan_Arlington_Uploaded_2026_04_02_at_4_41_08PM.pdf#page=13",
      "https://d21q6se01pvc3d.cloudfront.net/c/howells-camping-area-arlington-vt/",
      "https://maps.campendium.com/us/arlington-vt/camping-rv/howells-camping-area",
      "https://www.campgroundviews.com/campground/howells-camping-area"
    ],
    "access": "212 No Name Road, Arlington. Verify site, openings and access before departure.",
    "legalityStatus": "Commercial camping facility named by municipal plan; current season details unverified",
    "userFacingCaution": "Operator website unavailable at check; call before travel. Historical prices not quoted."
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
