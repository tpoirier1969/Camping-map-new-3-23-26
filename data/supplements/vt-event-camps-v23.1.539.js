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
    "dataCorrectionVersion": "v23.1.539",
    "id": "vt-thunder-road-event-camping",
    "name": "Thunder Road Speedbowl — Special Event Camping",
    "lat": 44.1797944,
    "lng": -72.4879528,
    "owner": "Thunder Road Speedbowl",
    "subtype": "paid event-only self-contained RV camping",
    "costDisplay": "2026 select weekends listed $40–$50; verify 2027 fees and dates.",
    "description": "Speedway expressly permits self-contained RV camping on select announced event weekends only. 2027 racing schedule is posted; future exact camping dates and rates not confirmed. No general overnight use.",
    "website": "https://www.thunderroadvt.com/camping-info",
    "sourceUrl": "https://www.thunderroadvt.com/camping-info",
    "coordinateSourceUrl": "https://en.wikipedia.org/wiki/Thunder_Road_International_SpeedBowl",
    "sources": [
      "https://www.thunderroadvt.com/camping-info",
      "https://www.thunderroadvt.com/home/2026/11/25/thunder-road-announces-thrilling-2027-schedule-for-the-nations-site-of-excitement",
      "https://en.wikipedia.org/wiki/Thunder_Road_International_SpeedBowl",
      "https://www.thunderroadvt.com/contact"
    ],
    "access": "80 Fisher Road, Barre. Follow organizer arrival instructions; self-contained units with fully plumbed bathroom only.",
    "legalityStatus": "Explicit operator event camping rule; future availability conditional.",
    "userFacingCaution": "Only designated event weekends, not public boondocking or ordinary campground. Confirm RV eligibility, camping dates and fees.",
    "locationPrecision": "Speedway property reference; no route to camping spaces."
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
    "dataCorrectionVersion": "v23.1.539",
    "id": "vt-tunbridge-fairgrounds-event-camping",
    "name": "Tunbridge Fairgrounds — Fair Valley / Event Camping",
    "lat": 43.88743511,
    "lng": -72.49418716,
    "owner": "Tunbridge Fairgrounds / event organizers",
    "subtype": "prebooked paid camping outside regular fair restrictions",
    "costDisplay": "Paid when offered, advance booking required; confirm rates.",
    "description": "The Ranger June 2027 expressly offers Friday and Saturday advance-booked camping at the Tunbridge Fairgrounds; Vermont Sheep & Wool festival also has event camping. Fair Valley camping has a paid booking listing. The regular World’s Fair excludes non-exhibitors and non-concessionaires from its fair-time camping.",
    "website": "https://www.therangervt.com/the-party",
    "sourceUrl": "https://www.therangervt.com/the-party",
    "coordinateSourceUrl": "https://outside.vermont.gov/agency/ACCD/ACCD_Web_Docs/HP/Roadside_Markers/HP-Roadside-Marker-Complete-List-Production.pdf#page=15",
    "sources": [
      "https://www.therangervt.com/the-party",
      "https://vtsheepandwoolfest.com/visitor-information/",
      "https://www.tunbridgeworldsfair.com/directions/",
      "https://www.rvparks.com/vt/tunbridge/fair-valley-camping",
      "https://outside.vermont.gov/agency/ACCD/ACCD_Web_Docs/HP/Roadside_Markers/HP-Roadside-Marker-Complete-List-Production.pdf#page=15"
    ],
    "access": "1 Fairgrounds Lane, Tunbridge. Book specific dates/event; do not arrive unannounced.",
    "legalityStatus": "Organizer explicitly permits reserved event camping; normal fair-time public camping restricted.",
    "userFacingCaution": "Private paid event/reservation only, not everyday public overnight or boondocking; fair restrictions apply.",
    "locationPrecision": "State historic marker at fairground vicinity, not a campsite or routing point."
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
