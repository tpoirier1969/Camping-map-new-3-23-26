(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-event-bear-lake-airport",
    "name": "Bear Lake County Airport — scheduled fly-in camping",
    "lat": 42.242071248909156,
    "lng": -111.34137332123942,
    "owner": "Bear Lake County / SkyVentures event",
    "layer": "rustic",
    "categoryLabel": "Rustic campgrounds",
    "subtype": "Event-only tent and RV dry camping",
    "costDisplay": "Paid / confirm event registration",
    "description": "The annual SkyVentures fly-in is scheduled September 8–12, 2027. Event organizer confirms airport board approval, dry RV and tent camping, no site power or water, designated camping zone, and registration requirements. Not ordinary airport camping; attend approved event only and follow organizer directions.",
    "website": "https://skyventuresparamotor.com/pages/skyventures-annual-fly-in",
    "sourceUrl": "https://skyventuresparamotor.com/pages/skyventures-annual-fly-in",
    "coordinateSourceUrl": "https://meetups.flygaggle.com/event/Ik5w-1752340090935",
    "officialRulesUrl": "https://skyventuresparamotor.com/pages/skyventures-annual-fly-in",
    "sources": [
      "https://skyventuresparamotor.com/pages/skyventures-annual-fly-in",
      "https://meetups.flygaggle.com/event/Ik5w-1752340090935",
      "https://usppa.org/event/skyventures-bear-lake-fly-in-2026/",
      "https://www.airnav.com/airport/1U7"
    ],
    "stateCode": "ID",
    "stateName": "Idaho",
    "cost": "Paid",
    "access": "Register or reserve directly with operator; follow its event-specific arrival directions.",
    "legalityStatus": "Operator or official event organizer confirms overnight camping on approved dates; not general public overnight access.",
    "userFacingCaution": "Nonrouting property or address reference, not an exact pad. Confirm rate, dates, eligibility and access.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.735",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Operator event/property or address geocode; not an individual pad."
  },
  {
    "id": "id-next-event-elk-island",
    "name": "Elk Island — registered church camp",
    "lat": 47.557459579575,
    "lng": -116.258568063499,
    "owner": "Elk Island Camping / multi-church cooperative",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Registered seasonal group tent/trailer camping",
    "costDisplay": "Program fee / confirm registration",
    "description": "Operator’s private, rustic site hosts registered youth, men’s and other church camps; upcoming-season registrations expected to open around February. Packing list explicitly calls for own tent or trailer. No camping charge separate from program fees, and no general walk-in or public access. Attend by confirmed program registration only.",
    "website": "https://www.elkislandcamping.com/",
    "sourceUrl": "https://www.elkislandcamping.com/mens-camp-packing-list",
    "coordinateSourceUrl": "https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates?SingleLine=572%20Ranch%20Island%20Lane%2C%20Kingston%2C%20ID%2083839&outFields=Addr_type%2CMatch_addr&f=json&maxLocations=3",
    "officialRulesUrl": "https://www.elkislandcamping.com/",
    "sources": [
      "https://www.elkislandcamping.com/",
      "https://www.elkislandcamping.com/mens-camp-packing-list",
      "https://www.elkislandcamping.com/stones-of-remembrance",
      "https://www.iebaptist.com/event/ieba-elk-island-youth-camp"
    ],
    "stateCode": "ID",
    "stateName": "Idaho",
    "cost": "Paid",
    "access": "Register or reserve directly with operator; follow its event-specific arrival directions.",
    "legalityStatus": "Operator or official event organizer confirms overnight camping on approved dates; not general public overnight access.",
    "userFacingCaution": "Nonrouting property or address reference, not an exact pad. Confirm rate, dates, eligibility and access.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.735",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Operator event/property or address geocode; not an individual pad."
  },
  {
    "id": "id-next-mckee-arena",
    "name": "McKee Arena RV Park — Cambridge event camping",
    "lat": 44.560299288953,
    "lng": -116.594782708085,
    "owner": "McKee Arena",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved event tent/RV camping",
    "costDisplay": "Paid / confirm reservation rate",
    "description": "Cambridge Commercial Club lists McKee Arena RV Park with power/water hookups for 2026 Hells Canyon Days visitors. Venue listing confirms 12 RV hookups and tent campsites for wedding/event guests. Confirm current availability and reservation before traveling; general daily drop-in not verified.",
    "website": "https://cambridgeidaho.com/community-events",
    "sourceUrl": "https://cambridgeidaho.com/community-events",
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=2848%20Gladhart%20Lane%2C%20Cambridge%2C%20ID%2083610&benchmark=Public_AR_Current&format=json",
    "officialRulesUrl": "https://cambridgeidaho.com/community-events",
    "sources": [
      "https://cambridgeidaho.com/community-events",
      "https://www.zola.com/wedding-vendors/wedding-venues/mckee-arena",
      "https://livinginthenews.com/mckee-arena-managing-partners-presented-tri-valley-titan-athletic-directors-with-a-check-for-1050/"
    ],
    "stateCode": "ID",
    "stateName": "Idaho",
    "cost": "Paid",
    "access": "Register or reserve directly with operator; follow its event-specific arrival directions.",
    "legalityStatus": "Operator or official event organizer confirms overnight camping on approved dates; not general public overnight access.",
    "userFacingCaution": "Nonrouting property or address reference, not an exact pad. Confirm rate, dates, eligibility and access.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.735",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Operator event/property or address geocode; not an individual pad."
  }
];
const updates=[
  {
    "id": "id-next-rusty-horse",
    "lat": 43.596946715712,
    "lng": -112.071078753732,
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=1881%20W%20113%20N%2C%20Idaho%20Falls%2C%20ID&benchmark=Public_AR_Current&format=json",
    "description": "Reserved event/reunion camping only, operator offers RV water/power and tent camping. The operator lists 1881 W 113 N, Idaho Falls; nonrouting address geocode only. Reserve and obtain exact directions from host.",
    "locationPrecision": "Census geocode of operator-published street address, not individual campsite."
  },
  {
    "id": "id-next-ripple-ranch-group",
    "lat": 43.578197989714,
    "lng": -116.008858467807,
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=13999%20E%20Hwy%2021%2C%20Boise%2C%20ID&benchmark=Public_AR_Current&format=json",
    "locationPrecision": "Census geocode of operator-published address; not a campsite or route."
  }
];
for(const update of updates){const record=state.find(r=>r.id===update.id);if(record){const sources=[...new Set([...(record.sources||[]),update.coordinateSourceUrl])];Object.assign(record,update,{sources,lastChecked:'2026-12-24',dataCorrectionVersion:'v23.1.735',nonRoutingReference:true,exactCampsiteLocation:false});}}
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
