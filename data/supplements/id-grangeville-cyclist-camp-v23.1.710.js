(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-grangeville-lions-park-cyclist",
    "name": "Lion’s Park — Grangeville cyclist camping area",
    "lat": 45.92605,
    "lng": -116.10984,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "owner": "City of Grangeville",
    "subtype": "Cyclist tent camping area reference",
    "cost": "Unknown",
    "costDisplay": "City-listed cyclist camping; check current rules and any fee.",
    "description": "The city parks page specifically permits overnight cyclist camping in sprinkler-free areas southwest of the creek and on its east side. The city camping ordinance otherwise prohibits public camping unless authorized by the city or law. This guide identifies the park, not an exact tent pad; no general tent camping, car camping or RV permission asserted. Follow signs and check current city restrictions.",
    "website": "https://grangeville.us/city-parks/",
    "sourceUrl": "https://grangeville.us/city-parks/",
    "coordinateSourceUrl": "https://mapcarta.com/W512966574",
    "officialRulesUrl": "https://codelibrary.amlegal.com/codes/grangevilleid/latest/grangeville_id/0-0-0-6672",
    "currentConditionsUrl": "https://grangeville.us/city-parks/",
    "sources": [
      "https://grangeville.us/city-parks/",
      "https://codelibrary.amlegal.com/codes/grangevilleid/latest/grangeville_id/0-0-0-6672",
      "https://mapcarta.com/W512966574",
      "https://www.pdga.com/course-directory/course/grangeville-lions-park-dgc",
      "https://legislature.idaho.gov/statutesrules/idstat/title67/t67ch23/sect67-2341/"
    ],
    "access": "Cyclist camping only, not a vehicle campground; follow posted areas and restrictions.",
    "legalityStatus": "Current city website expressly lists cyclist camping; city ordinance retains city-authorized exceptions.",
    "userFacingCaution": "Nonrouting park reference only; camping limited to the city-designated cyclist areas. Verify access and posted rules before overnight use.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.710",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Mapped park centroid, not a campsite pad."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
