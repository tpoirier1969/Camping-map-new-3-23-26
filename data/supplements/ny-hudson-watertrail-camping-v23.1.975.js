(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-milton-landing-paddler-camping",
    "name": "Milton Landing Park — water trail camping",
    "lat": 41.65317,
    "lng": -73.95317,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Ulster",
    "nearestTown": "Milton",
    "owner": "Town of Marlborough",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Municipal water trail tent camping reference",
    "cost": "Unknown",
    "costDisplay": "Confirm fee and permission with town before overnight",
    "description": "New York State tourism describes a small campground at Milton Landing Park; Hudson River Greenway Water Trail lists it as a campsite and cartop launch. Town park page confirms the waterfront public park and designated water-trail site. No verified motor-vehicle camping, fee, or current reservation details. Confirm permission before staying overnight.",
    "website": "https://www.townofmarlboroughny.gov/2324/Milton-Landing-Park",
    "sourceUrl": "https://hudsonrivergreenwaywatertrail.org/maps.php?site=72",
    "coordinateSourceUrl": "https://hudsonrivergreenwaywatertrail.org/images/ckeditor/files/MAP3-BW.pdf",
    "officialRulesUrl": "https://www.townofmarlboroughny.gov/2324/Milton-Landing-Park",
    "sources": [
      "https://www.townofmarlboroughny.gov/2324/Milton-Landing-Park",
      "https://www.iloveny.com/listing/milton-landing-park/124455/",
      "https://hudsonrivergreenwaywatertrail.org/maps.php?site=72",
      "https://empirestatewatertrail.org/findaccesssites.php"
    ],
    "access": "Paddle/walk access, check with town for overnight campsite permission.",
    "legalityStatus": "State water trail directory and state tourism list camping; municipal rules not independently detailed.",
    "userFacingCaution": "Nonrouting waterfront facility reference; confirm campsite and permission, not vehicle overnight parking.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.975",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Official water-trail park access coordinate."
  },
  {
    "id": "ny-troy-motorboat-canoe-club-overnight-dock",
    "name": "Troy Motor Boat & Canoe Club — transient overnight dock",
    "lat": 42.7822,
    "lng": -73.6753,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Rensselaer",
    "nearestTown": "Troy",
    "owner": "Private boat club",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Private paid transient boat overnight dockage",
    "cost": "Paid",
    "costDisplay": "Confirm transient rates and availability with operator",
    "description": "Club operator explicitly offers overnight transient dockage for boats up to 50 feet, with optional electric, water and shower/restroom facilities. State water-trail directory lists this private club as a paddler camping site by arrangement. Confirm permission and current options before arrival; no verified public tent/RV camping or free overnight dockage.",
    "website": "https://www.troyboatclub.com/contact",
    "sourceUrl": "https://www.troyboatclub.org/transient-and-marine-fuel.html",
    "coordinateSourceUrl": "https://empirestatewatertrail.org/maps.php?site=21",
    "officialRulesUrl": "https://www.troyboatclub.com/contact",
    "sources": [
      "https://www.troyboatclub.org/transient-and-marine-fuel.html",
      "https://www.troyboatclub.com/contact",
      "https://empirestatewatertrail.org/maps.php?site=21"
    ],
    "access": "Boat access only; arrange with club before arrival.",
    "legalityStatus": "Operator advertises overnight transient vessels; private permission required.",
    "userFacingCaution": "Nonrouting dock reference; no public vehicle or unattended shore camping authorization.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.975",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Water trail facility coordinate, not a slip or campsite."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
const pratt='https://dec.ny.gov/places/bombay-and-brasher-state-forests';const review='https://maps.campendium.com/us/brasher-falls-ny/nature/walter-pratt-memorial-park';for(const r of state.filter(s=>/^Brasher State Forest — Cc Dam Campsite /.test(s.name))){Object.assign(r,{name:r.name.replace('Brasher State Forest — Cc Dam','Walter Pratt Memorial Park — CC Dam'),layer:'rustic',categoryLabel:'Rustic campgrounds',subtype:'Official free designated primitive campground site',description:'DEC identifies 21 designated campsites at Walter Pratt Memorial Park around the pond. Multiple independent RV/tent overnight reviews confirm vehicle access and basic facilities; exact individual pad suitability and current conditions must be checked. First come; no hookups. Ranger permit for stays longer than three nights or groups of ten or more.',website:pratt,sourceUrl:pratt,officialRulesUrl:pratt,sources:[...new Set([...(r.sources||[]),pratt,review])],legalityStatus:'Official DEC designated campground sites; actual vehicle camping at facility independently reported.',userFacingCaution:'Check individual campsite access and posted rules. No exact RV-size guarantee.',lastChecked:'2026-12-29',dataCorrectionVersion:'v23.1.975'});}
})();
