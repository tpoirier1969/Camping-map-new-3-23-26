(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-five-ponds-wilderness-atlarge",
    "name": "Five Ponds Wilderness — primitive at-large camping area",
    "lat": 44.124583,
    "lng": -74.959791,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "St. Lawrence / Herkimer / Lewis / Hamilton",
    "nearestTown": "Fine",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check access and permit requirements",
    "description": "DEC adopted 1994 UMP pages 61 and 69 describes low-impact camping throughout the undesignated remainder, and current Cranberry Lake Complex page expressly permits at-large backcountry camping. Stay at least 150 feet from roads, trails, springs and water outside designated sites. Stillwater Reservoir is designated-only, Lows Lake has separate designated-site rules and private inholdings are excluded. South Cranberry Lake groups of more than nine are prohibited; check other wilderness limits and permit requirements.",
    "website": "https://dec.ny.gov/places/five-ponds-and-pepperbox-wildernesses",
    "sourceUrl": "https://extapps.dec.ny.gov/docs/lands_forests_pdf/fivepondsump.pdf#page=61",
    "coordinateSourceUrl": "https://dec.ny.gov/things-to-do/boating/launch-sites/st-lawrence-county",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/five-ponds-and-pepperbox-wildernesses",
      "https://extapps.dec.ny.gov/docs/lands_forests_pdf/fivepondsump.pdf#page=61",
      "https://dec.ny.gov/things-to-do/boating/launch-sites/st-lawrence-county",
      "https://dec.ny.gov/things-to-do/camping/primitive",
      "https://extapps.dec.ny.gov/docs/lands_forests_pdf/fivepondsump.pdf#page=69",
      "https://dec.ny.gov/places/cranberry-lake-complex"
    ],
    "access": "Access reference only; hike or paddle to a lawful location. Check seasonal access, posted closures and permits.",
    "legalityStatus": "DEC governing recreation rules allow dispersed camping; check current posted restrictions.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-28",
    "dataCorrectionVersion": "v23.1.966",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC official Inlet Road Oswegatchie River hand launch (no motors); not a campsite."
  },
  {
    "id": "ny-vanderwhacker-mountain-wild-forest-atlarge",
    "name": "Vanderwhacker Mountain Wild Forest — primitive at-large camping area",
    "lat": 43.8379,
    "lng": -74.0012,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Essex / Warren / Hamilton",
    "nearestTown": "Minerva",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check access and permit requirements",
    "description": "DEC governing 2005 UMP expressly discusses continued monitoring of at-large camping at Balfour Lake, Rankin Pond, Big Sherman Pond, Vanderwhacker Pond and Center Ponds rather than designating new pads. General DEC 150-foot setback from roads, trails, springs and water applies away from designated sites. Check the current Forest Preserve map and posted restrictions; private lands and Blue Ridge Road Conservation Easement are excluded. Moose Pond Club Road bridge closure affects access in that area; use legal open access instead.",
    "website": "https://dec.ny.gov/places/vanderwhacker-mountain-wild-forest",
    "sourceUrl": "https://extapps.dec.ny.gov/docs/lands_forests_pdf/vmwfplanonly.pdf#page=135",
    "coordinateSourceUrl": "https://dec.ny.gov/places/vanderwhacker-mountain-wild-forest",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/vanderwhacker-mountain-wild-forest",
      "https://extapps.dec.ny.gov/docs/lands_forests_pdf/vmwfplanonly.pdf#page=135",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Access reference only; hike or paddle to a lawful location. Check seasonal access, posted closures and permits.",
    "legalityStatus": "DEC governing recreation rules allow dispersed camping; check current posted restrictions.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-28",
    "dataCorrectionVersion": "v23.1.966",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC official Rankin Pond Trailhead; not a campsite."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
