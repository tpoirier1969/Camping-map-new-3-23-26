(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-bald-mountain-lookout-palouse",
    "name": "Bald Mountain Lookout — Palouse rustic reservation",
    "lat": 47.0319,
    "lng": -116.5719,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Nez Perce-Clearwater National Forest",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Remote rustic lookout rental",
    "cost": "Paid",
    "costDisplay": "Paid reservation / check current availability",
    "description": "Public bookable lookout, maximum four, typical summer/early fall. Elevated tower, pit toilet, no water or electric. Rough forest road FR377/377A; confirm conditions, high clearance, no trailers. No individual RV or tent campsite claim.",
    "website": "https://www.recreation.gov/camping/campgrounds/234507",
    "sourceUrl": "https://www.recreation.gov/camping/campgrounds/234507",
    "coordinateSourceUrl": "https://federalcampgrounds.com/state/idaho/bald-mountain-lookout-nez-perce-clearwater-national-forests-id/",
    "officialRulesUrl": "https://www.recreation.gov/camping/campgrounds/234507",
    "sources": [
      "https://www.recreation.gov/camping/campgrounds/234507",
      "https://federalcampgrounds.com/state/idaho/bald-mountain-lookout-nez-perce-clearwater-national-forests-id/",
      "https://firelookout.org/resources/rentals/"
    ],
    "access": "Remote overnight shelter with operator reservation; verify seasonal route separately.",
    "legalityStatus": "Official reservable overnight facility; check seasonal restrictions.",
    "userFacingCaution": "Nonrouting mapped shelter reference, not an exact campsite or route.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.750",
    "markerType": "locality_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Mapped shelter reference, not surveyed campsite or vehicle route."
  },
  {
    "id": "id-next-surveyors-lookout",
    "name": "Surveyors Lookout — remote rustic reservation",
    "lat": 46.99411,
    "lng": -115.53362,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Idaho Panhandle National Forest",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Remote rustic lookout rental",
    "cost": "Paid",
    "costDisplay": "Paid reservation / check current availability",
    "description": "USFS bookable lookout, maximum four, rugged single-lane FR395A and high-clearance approach. No water, vault toilet; verify current conditions and reservation. No individual RV or tent campsite claim.",
    "website": "https://www.recreation.gov/camping/campgrounds/234395",
    "sourceUrl": "https://www.recreation.gov/camping/campgrounds/234395",
    "coordinateSourceUrl": "https://firelookout.org/lookouts/us/id/id-st/",
    "officialRulesUrl": "https://www.recreation.gov/camping/campgrounds/234395",
    "sources": [
      "https://www.recreation.gov/camping/campgrounds/234395",
      "https://firelookout.org/lookouts/us/id/id-st/",
      "https://firelookout.org/resources/rentals/"
    ],
    "access": "Remote overnight shelter with operator reservation; verify seasonal route separately.",
    "legalityStatus": "Official reservable overnight facility; check seasonal restrictions.",
    "userFacingCaution": "Nonrouting mapped shelter reference, not an exact campsite or route.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.750",
    "markerType": "locality_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Mapped shelter reference, not surveyed campsite or vehicle route."
  },
  {
    "id": "id-next-deadwood-lookout-cabin",
    "name": "Deadwood Lookout Cabin — rustic reservation",
    "lat": 44.1254,
    "lng": -115.70409,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Boise National Forest",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Remote rustic lookout rental",
    "cost": "Paid",
    "costDisplay": "Paid reservation / check current availability",
    "description": "USFS bookable primitive lookout cabin with two beds, typical summer and fall availability. No water, electricity or firewood; vault toilet; rough high-clearance approach FR555/555EC. Verify official access and reservation. No individual RV or tent campsite claim.",
    "website": "https://www.recreation.gov/camping/campgrounds/233881",
    "sourceUrl": "https://www.recreation.gov/camping/campgrounds/233881",
    "coordinateSourceUrl": "https://campflare.com/campground/deadwood-lookout-rec-cabin-881",
    "officialRulesUrl": "https://www.recreation.gov/camping/campgrounds/233881",
    "sources": [
      "https://www.recreation.gov/camping/campgrounds/233881",
      "https://campflare.com/campground/deadwood-lookout-rec-cabin-881",
      "https://firelookout.org/resources/rentals/"
    ],
    "access": "Remote overnight shelter with operator reservation; verify seasonal route separately.",
    "legalityStatus": "Official reservable overnight facility; check seasonal restrictions.",
    "userFacingCaution": "Nonrouting mapped shelter reference, not an exact campsite or route.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.750",
    "markerType": "locality_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Mapped shelter reference, not surveyed campsite or vehicle route."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}

const deer=state.find(r=>r.id==='id-next-deer-ridge-lookout');
if(deer)Object.assign(deer,{lat:48.84532,lng:-116.10351,coordinateSourceUrl:'https://firelookout.org/lookouts/us/id/id-st/',dataCorrectionVersion:'v23.1.750'});
const scurvy=state.find(r=>r.id==='id-next-scurvy-mountain-corridor');
if(scurvy){const u='https://www.recreation.gov/camping/campgrounds/10322605';Object.assign(scurvy,{description:scurvy.description+' The lookout itself is a separate paid, reservable shelter; no free access to booked premises. See the linked official reservation listing.',sources:[...new Set([...(scurvy.sources||[]),u])],reservationUrl:u,lastChecked:'2026-12-24',dataCorrectionVersion:'v23.1.750'});}
})();
