(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-group-camp-perkins",
    "name": "Camp Perkins — scheduled family tent/RV camp",
    "lat": 43.930482,
    "lng": -114.8375735,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "owner": "Camp Perkins Lutheran Outdoor Ministries",
    "subtype": "Scheduled family program RV/tent camping",
    "cost": "Paid",
    "costDisplay": "Paid / confirm group reservation rate",
    "description": "Camp Perkins advertises multiple family camp sessions with tent, trailer or RV overnight options, including July 11–16 2027 self-directed family week. Camp program registration required; no ordinary drop-in camping, verify current dates, rates and availability.",
    "website": "https://www.campperkins.org/adult--family-retreats.html",
    "sourceUrl": "https://www.campperkins.org/adult--family-retreats.html",
    "coordinateSourceUrl": "https://www.campperkins.org/contact.html",
    "officialRulesUrl": "https://www.campperkins.org/adult--family-retreats.html",
    "sources": [
      "https://www.campperkins.org/adult--family-retreats.html",
      "https://www.campperkins.org/contact.html",
      "https://www.campperkins.org/uploads/1/2/1/9/121907977/2025_summer_registration_information.pdf#page=2",
      "https://www.anyplaceamerica.com/directory/id/blaine-county-16013/locales/camp-perkins-378812/",
      "https://www.google.com/maps/place/Camp%2BPerkins%2BLOM/@43.9304858,-114.8397675,17z/data=!3m1!4b1!4m5!3m4!1s0x54a904d860770231:0xaa29d46443e49bd0!8m2!3d43.930482!4d-114.8375735"
    ],
    "access": "Reserve directly with the facility and follow its arrival instructions; do not assume unrestricted public access.",
    "legalityStatus": "Current operator information explicitly confirms camping as part of its reservation program.",
    "userFacingCaution": "Nonrouting reference, not an exact pad. Confirm rate, eligibility, availability and current access.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.733",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Operator linked camp place coordinates, not individual campsite."
  },
  {
    "id": "id-next-group-mill-emmett",
    "name": "The Mill / Motorplex — Emmett event dry camping",
    "lat": 43.8754,
    "lng": -116.5113,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "owner": "Roadhouse at the Mill / Motorplex",
    "subtype": "Event-only RV dry camping",
    "cost": "Paid",
    "costDisplay": "Paid / confirm group reservation rate",
    "description": "Operator confirms dry camping for multi-day activities at the Mill. Local 2026 news confirms event RV/camper overnight use. Confirm event-specific ticket, current fee and access; no free boondocking or daily RV campground implied.",
    "website": "https://driveinatthemill.com/",
    "sourceUrl": "https://driveinatthemill.com/",
    "coordinateSourceUrl": "https://mytrackradar.com/track/motorplex-at-the-mill-id",
    "officialRulesUrl": "https://driveinatthemill.com/",
    "sources": [
      "https://driveinatthemill.com/",
      "https://mytrackradar.com/track/motorplex-at-the-mill-id",
      "https://www.roadhouseatthemill.live/",
      "https://www.kivitv.com/news/local-news/in-your-neighborhood/love-your-neighborhood/emmetts-roadhouse-at-the-mill-hosts-gem-countys-biggest-ever-fireworks-show-and-live-music-for-americas-250th",
      "https://boisedev.com/news/2024/06/21/you-asked-stoneys-roadhouse-emmett/"
    ],
    "access": "Reserve directly with the facility and follow its arrival instructions; do not assume unrestricted public access.",
    "legalityStatus": "Current operator information explicitly confirms camping as part of its reservation program.",
    "userFacingCaution": "Nonrouting reference, not an exact pad. Confirm rate, eligibility, availability and current access.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.733",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Track-specific property reference, not event RV pad."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
