(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const r=state.find(x=>x.id==='id-next-arid-peak-lookout');
if(r){
const url='https://firelookout.org/resources/rentals/';
Object.assign(r,{name:'Arid Peak Lookout — maintenance closure',layer:'pending',categoryLabel:'Pending / closed',subtype:'Lookout rental closure',description:'Forest Fire Lookout Association reports maintenance closure for 2026. Federal reservation listing exists, but reopening has not been verified. Do not plan an overnight stay until the operator confirms current reservation and access.',cost:'Unavailable',costDisplay:'Maintenance closure — verify official reopening',officialRulesUrl:'https://www.recreation.gov/camping/campgrounds/234447',currentConditionsUrl:url,legalityStatus:'Reported maintenance closure, current opening not established.',userFacingCaution:'Do not assume availability or legal overnight access. Confirm reopening with Forest Service.',sources:[...new Set([...(r.sources||[]),url])],lastChecked:'2026-12-24',dataCorrectionVersion:'v23.1.749'});
}
const rows=[
  {
    "id": "id-next-castle-butte-lookout",
    "name": "Castle Butte Lookout — remote rustic reservation",
    "lat": 46.43401,
    "lng": -115.21984,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Nez Perce-Clearwater National Forest",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Remote reservable rustic lookout",
    "cost": "Paid",
    "costDisplay": "Paid reservation / check availability",
    "description": "Official bookable nonelectric lookout, maximum four. Rough high-clearance Lolo Motorway FR561, rocky short walk, pit toilet, no water. No trailer or large RV access; verify current road/season and confirmed reservations.",
    "website": "https://www.recreation.gov/camping/campgrounds/234325",
    "sourceUrl": "https://www.recreation.gov/camping/campgrounds/234325",
    "coordinateSourceUrl": "https://firelookout.org/lookouts/us/id/id-st/",
    "officialRulesUrl": "https://www.recreation.gov/camping/campgrounds/234325",
    "sources": [
      "https://www.recreation.gov/camping/campgrounds/234325",
      "https://firelookout.org/lookouts/us/id/id-st/",
      "https://firelookout.org/resources/rentals/"
    ],
    "access": "Remote overnight shelter by reservation; no public vehicle campsite claim.",
    "legalityStatus": "Official public overnight shelter; check current access and reservation.",
    "userFacingCaution": "Nonrouting mapped shelter reference, not an exact campsite or approach.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.749",
    "markerType": "locality_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Mapped shelter reference; no tent pad or vehicle route."
  },
  {
    "id": "id-next-deer-ridge-lookout",
    "name": "Deer Ridge Lookout — remote rustic reservation",
    "lat": 48.8452778,
    "lng": -116.1019444,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Idaho Panhandle National Forest",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Remote reservable rustic lookout",
    "cost": "Paid",
    "costDisplay": "Paid reservation / check availability",
    "description": "Official bookable primitive lookout with twin beds, pit toilet and outside-only cooking, bring water. Seasonal approach; verify current availability and access. No tent or RV site claim.",
    "website": "https://www.recreation.gov/camping/campgrounds/234429",
    "sourceUrl": "https://www.recreation.gov/camping/campgrounds/234429",
    "coordinateSourceUrl": "https://firelookout.org/lookouts/us/id/id-st/",
    "officialRulesUrl": "https://www.recreation.gov/camping/campgrounds/234429",
    "sources": [
      "https://www.recreation.gov/camping/campgrounds/234429",
      "https://firelookout.org/lookouts/us/id/id-st/",
      "https://firelookout.org/resources/rentals/"
    ],
    "access": "Remote overnight shelter by reservation; no public vehicle campsite claim.",
    "legalityStatus": "Official public overnight shelter; check current access and reservation.",
    "userFacingCaution": "Nonrouting mapped shelter reference, not an exact campsite or approach.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.749",
    "markerType": "locality_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Mapped shelter reference; no tent pad or vehicle route."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
