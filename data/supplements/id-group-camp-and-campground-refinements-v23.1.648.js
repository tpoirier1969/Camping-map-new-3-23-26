(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-cathedral-pines-group",
    "name": "Cathedral Pines Camp & Retreat Center — Ketchum group RV/tent",
    "lat": 43.77819,
    "lng": -114.52841,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Group campground",
    "subtype": "Named camping area or facility",
    "cost": "Check group reservation fee",
    "costDisplay": "Check current terms, permit, season and closures.",
    "description": "Operator welcomes church/nonprofit/school groups, RV and tent sites; group reservation only, no individual drop-in.",
    "website": "https://www.cathedralpines.org/group-rentals",
    "sourceUrl": "https://www.cathedralpines.org/group-rentals",
    "coordinateSourceUrl": "https://mapcarta.com/N150951807",
    "officialRulesUrl": "https://www.cathedralpines.org/group-rentals",
    "currentConditionsUrl": "https://www.cathedralpines.org/group-rentals",
    "sources": [
      "https://www.cathedralpines.org/group-rentals",
      "https://mapcarta.com/N150951807"
    ],
    "access": "Nonrouting area or campground reference. Verify current legal access and approach separately.",
    "legalityStatus": "Agency or operator source confirms camping in this area; no exact individual pad or road permission inferred.",
    "userFacingCaution": "Nonrouting camping area or facility reference only; no exact individual campsite location.",
    "lastChecked": "2026-12-23",
    "dataCorrectionVersion": "v23.1.648",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Named camping area or facility reference; individual pad not verified."
  },
  {
    "id": "id-next-camp-white-post-falls",
    "name": "Camp White — Post Falls sponsored group campground",
    "lat": 47.6995492,
    "lng": -116.9199725,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Group campground",
    "subtype": "Named camping area or facility",
    "cost": "Check group reservation fee",
    "costDisplay": "Check current terms, permit, season and closures.",
    "description": "Thirty-plus RV and tent sites reserved for church members or sponsored groups/individuals; not ordinary public drop-in. Contact operator for sponsorship and availability.",
    "website": "https://www.millwoodpc.org/camp-white",
    "sourceUrl": "https://www.millwoodpc.org/camp-white",
    "coordinateSourceUrl": "https://www.allstays.com/Campgrounds-details/45348.htm",
    "officialRulesUrl": "https://www.millwoodpc.org/camp-white",
    "currentConditionsUrl": "https://www.millwoodpc.org/camp-white",
    "sources": [
      "https://www.millwoodpc.org/camp-white",
      "https://www.allstays.com/Campgrounds-details/45348.htm"
    ],
    "access": "Nonrouting area or campground reference. Verify current legal access and approach separately.",
    "legalityStatus": "Agency or operator source confirms camping in this area; no exact individual pad or road permission inferred.",
    "userFacingCaution": "Nonrouting camping area or facility reference only; no exact individual campsite location.",
    "lastChecked": "2026-12-23",
    "dataCorrectionVersion": "v23.1.648",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Named camping area or facility reference; individual pad not verified."
  },
  {
    "id": "id-next-bear-river-rcd-youth-group",
    "name": "Bear River RC&D Wilderness Youth Camp — Ovid group campground",
    "lat": 42.3573799,
    "lng": -111.5670624,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Group campground",
    "subtype": "Named camping area or facility",
    "cost": "Check group reservation fee",
    "costDisplay": "Check current terms, permit, season and closures.",
    "description": "Local visitor bureau confirms reservation-only public group tent camping, youth encouraged not required, toilets, culinary water, fire rings. Call to confirm current reservation and season.",
    "website": "https://bearlake.org/item/bear-river-rcd-wilderness-youth-camp/",
    "sourceUrl": "https://bearlake.org/item/bear-river-rcd-wilderness-youth-camp/",
    "coordinateSourceUrl": "https://bearlake.org/item/bear-river-rcd-wilderness-youth-camp/",
    "officialRulesUrl": "https://bearlake.org/item/bear-river-rcd-wilderness-youth-camp/",
    "currentConditionsUrl": "https://bearlake.org/item/bear-river-rcd-wilderness-youth-camp/",
    "sources": [
      "https://bearlake.org/item/bear-river-rcd-wilderness-youth-camp/"
    ],
    "access": "Nonrouting area or campground reference. Verify current legal access and approach separately.",
    "legalityStatus": "Agency or operator source confirms camping in this area; no exact individual pad or road permission inferred.",
    "userFacingCaution": "Nonrouting camping area or facility reference only; no exact individual campsite location.",
    "lastChecked": "2026-12-23",
    "dataCorrectionVersion": "v23.1.648",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Named camping area or facility reference; individual pad not verified."
  }
];
const existing=state.find(r=>r.id==='id-idfg-access-58');
if(existing){Object.assign(existing,{name:'McKay’s Bend Recreation Site / McKays Eddy – Myrtle',lat:46.4975,lng:-116.726944,cost:'Paid',costDisplay:'BLM lists RV $18, tent $10; check current rates.',description:'BLM manages the recreation site RV campground and picnic shelter; IDFG fishing access nearby. First come, first served. Public campground reference; no exact pad or road route.',website:'https://www.blm.gov/visit/mckays-bend-recreation-site',sourceUrl:'https://www.blm.gov/visit/mckays-bend-recreation-site',coordinateSourceUrl:'https://www.blm.gov/visit/mckays-bend-recreation-site',officialRulesUrl:'https://www.blm.gov/visit/mckays-bend-recreation-site',currentConditionsUrl:'https://www.blm.gov/visit/mckays-bend-recreation-site',sources:[...new Set([...(existing.sources||[]),'https://www.blm.gov/visit/mckays-bend-recreation-site'])],dataCorrectionVersion:'v23.1.648'});}
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
