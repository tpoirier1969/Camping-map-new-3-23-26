(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "markerType": "system",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.532",
    "id": "vt-saint-anne-shrine-rv",
    "name": "Saint Anne's Shrine Reserved RV Camping",
    "lat": 44.899305,
    "lng": -73.347788,
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Saint Anne's Shrine",
    "subtype": "seasonal reservable RV camping with electricity",
    "cost": "Unknown",
    "costDisplay": "Camping fee not published; verify when reserving.",
    "description": "Shrine offers reserved RV sites during summer pilgrimage season with electric, picnic tables and fire rings. Self-contained onboard restrooms required, no water or firewood. No unannounced arrival.",
    "website": "https://www.saintannesshrine.org/services",
    "sourceUrl": "https://www.saintannesshrine.org/services",
    "coordinateSourceUrl": "https://maps.roadtrippers.com/us/isle-la-motte-vt/attractions/st-annes-shrine",
    "officialRulesUrl": "https://www.saintannesshrine.org/services",
    "sources": [
      "https://www.saintannesshrine.org/services",
      "https://www.saintannesshrine.org/contact",
      "https://maps.roadtrippers.com/us/isle-la-motte-vt/attractions/st-annes-shrine"
    ],
    "access": "Advance reservation required; register at office. RVs only. Follow shrine instructions.",
    "legalityStatus": "Operator explicitly advertises seasonal overnight RV camping",
    "userFacingCaution": "Not a free boondocking listing; confirm dates and fee with operator. Respect shrine grounds.",
    "locationPrecision": "Shrine property reference, not precise RV campsite."
  },
  {
    "stateCode": "VT",
    "stateName": "Vermont",
    "markerType": "system",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.532",
    "id": "vt-hogback-distillery-overnight",
    "name": "Hogback Mountain — Distillery Overnight Vehicle Parking",
    "lat": 42.85387,
    "lng": -72.79621,
    "layer": "overnight-parking",
    "categoryLabel": "Overnight Parking",
    "owner": "Private commercial parking area; Vermont Distillers",
    "subtype": "conditional self-contained overnight vehicle parking",
    "cost": "Free",
    "costDisplay": "Reported free; ask distillery staff and check signs first.",
    "description": "Private gravel lot north of VT-9, across from the distillery. Three independent Dyrt overnight reports July 2025, March 2026 and July 2026; corroborated by Campendium posted conditions and a 2022 first-person RV travel report. CampgroundViews describes up to 48 hours per month. Official Hogback plan confirms commercial ownership of lots separately from town conservation area.",
    "website": "https://www.vermontdistillers.com/distillery-outlet-and-store",
    "sourceUrl": "https://thedyrt.com/camping/vermont/hogback-mtn-trailhead",
    "coordinateSourceUrl": "https://mapcarta.com/W995278754",
    "officialRulesUrl": "https://www.hogbackvt.org/permit-info",
    "sources": [
      "https://thedyrt.com/camping/vermont/hogback-mtn-trailhead",
      "https://maps.campendium.com/us/vt/services/vermont-distillers-vt",
      "https://hitchedtobex.com/4-day-new-england-road-trip-itinerary/",
      "https://www.campgroundviews.com/campground/vermont-distillers",
      "https://www.hogbackvt.org/_files/ugd/dd2d73_2912baf562db4c7a824531b15162a21d.pdf#page=14",
      "https://mapcarta.com/W995278754"
    ],
    "access": "Confirm permission with distillery management; use only signed private lot on Route 9, not Old Hogback Road or conservation land. Do not block trailhead.",
    "legalityStatus": "Community-reported overnight stays with reported posted owner conditions; current on-site permission required.",
    "userFacingCaution": "No tents, fires, unregistered vehicles or outdoor camping; overnight camping prohibited in surrounding conservation area. Two directory coordinates differ, so no directions target; use signs and operator guidance.",
    "locationPrecision": "OSM mapped commercial parking polygon corroborated by Campendium; Dyrt marker conflicts. Conditional nonrouting reference."
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
