(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-driftwood-bar-selway",
    "name": "Selway River — Driftwood Bar river camping area",
    "lat": 45.91196277,
    "lng": -114.8054418,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Bitterroot National Forest",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Permit-managed wilderness river campsite",
    "cost": "Check agency",
    "costDisplay": "Confirm permit, fees and current access",
    "description": "Named river camp near mile 5, documented by river guides and three source references. Agency surface ownership check at marker and surrounding points indicates USFS land. Guides disagree on bank; no landing/bank claim. Confirm assigned camp, current river restrictions, permit and public access.",
    "website": "https://riverbrain.com/camps/801",
    "sourceUrl": "https://riverbrain.com/camps/801",
    "coordinateSourceUrl": "https://www.paddleways.com/us/idaho/poi/driftwood-bar-dispersed-campsite-p1",
    "officialRulesUrl": "https://www.recreation.gov/permits/234624",
    "sources": [
      "https://riverbrain.com/camps/801",
      "https://www.paddleways.com/us/idaho/poi/driftwood-bar-dispersed-campsite-p1",
      "https://www.recreation.gov/permits/234624",
      "https://cacreeks.com/selway.htm",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_BasicOwnership_01/MapServer/0/query?geometry=-114.80544,45.91196&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=ownerclassification,forestname&returnGeometry=false&f=json"
    ],
    "access": "Special-access camping only; no ordinary drive-in or route.",
    "legalityStatus": "Documented permitted/special-access camping; confirm current operator or agency rules.",
    "userFacingCaution": "Approximate nonrouting area marker, not a pad or guaranteed landing.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.757",
    "markerType": "locality_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Public named area reference only, not exact camping spot or vehicle route."
  },
  {
    "id": "id-next-magic-reservoir-pilot-camp",
    "name": "Magic Reservoir U93 — pilot-only camping area",
    "lat": 43.2795,
    "lng": -114.397143,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Idaho Transportation Department / airport operator",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Special-access aviation camping",
    "cost": "Check agency",
    "costDisplay": "Confirm permit, fees and current access",
    "description": "ITD airport directory indicates camping facilities, published pilot guides confirm camping. Access limited to pilots and passengers; confirm current airport approval, exact permitted area and restrictions. Never camp on runway; no general public drive-in access.",
    "website": "https://itd.idaho.gov/wp-content/uploads/2025/06/Airport-Facilities-Directory.pdf#page=27",
    "sourceUrl": "https://itd.idaho.gov/wp-content/uploads/2025/06/Airport-Facilities-Directory.pdf#page=27",
    "coordinateSourceUrl": "https://www.shortfield.com/listing/magic-reservoir-id/",
    "officialRulesUrl": "https://www.faasafety.gov/spans/noticeView.aspx?nid=7315",
    "sources": [
      "https://itd.idaho.gov/wp-content/uploads/2025/06/Airport-Facilities-Directory.pdf#page=27",
      "https://www.shortfield.com/listing/magic-reservoir-id/",
      "https://www.faasafety.gov/spans/noticeView.aspx?nid=7315",
      "https://www.funforpilots.com/flamping/"
    ],
    "access": "Special-access camping only; no ordinary drive-in or route.",
    "legalityStatus": "Documented permitted/special-access camping; confirm current operator or agency rules.",
    "userFacingCaution": "Approximate nonrouting area marker, not a pad or guaranteed landing.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.757",
    "markerType": "locality_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Public named area reference only, not exact camping spot or vehicle route."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}

const warm=state.find(r=>r.id==='id-idfg-access-219');
if(warm){const u='https://idfg.idaho.gov/visit/location-idfg-fishing-and-boating-access-sites/22399-fishing-and-boating-access-site-warm';Object.assign(warm,{description:'Official IDFG managed-access site: camping only October 1–January 31, day use only February 1–September 30. Maximum 10 days in any 30-day period. Leash pets, pack out, obtain group permit for 15 or more. Check current seasonal rules.',officialRulesUrl:u,sourceUrl:u,website:u,sources:[...new Set([...(warm.sources||[]),u])],lastChecked:'2026-12-24',dataCorrectionVersion:'v23.1.757'});}
const deyo=state.find(r=>r.id==='id-idfg-access-322');
if(deyo){const u='https://www.weippe.com/deyo/',r='https://www.webreserv.com/deyoreservoircampgrounds';Object.assign(deyo,{description:'Weippe Frasier Recreation District manages two campground sections: west 14 water/electric sites, east 10 dry sites. Operator lists May1–September30 reservation season; west $25, east $12 per night, verify current charges and bookings. One reservoir overview marker, no exact pad.',website:u,sourceUrl:u,officialRulesUrl:u,sources:[...new Set([...(deyo.sources||[]),u,r])],cost:'Paid',costDisplay:'Operator lists $12 dry / $25 hookups; verify',lastChecked:'2026-12-24',dataCorrectionVersion:'v23.1.757'});}

})();
