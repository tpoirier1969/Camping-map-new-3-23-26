(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-bear-creek-mackay-fr430",
    "name": "Bear Creek — Mackay FR430 dispersed camping area",
    "lat": 43.98692046,
    "lng": -113.4576154,
    "stateCode": "ID",
    "stateName": "Idaho",
    "owner": "Salmon-Challis National Forest",
    "layer": "boondocking",
    "categoryLabel": "Boondocking",
    "subtype": "Community-reported drive-in dispersed camping area",
    "cost": "Free",
    "costDisplay": "Free dispersed camping / check current rules",
    "description": "Three independent reports of actual camping: Jamie 2021 and Alan 2019 at the Bear Creek area, plus Bob’s 2014 car-camping overnight. USGS maps name Bear Creek Campground; Forest Service FR40430 Bear Creek route. Rough seasonal access, verify the current motor vehicle use map and current closures before arrival. No trailer clearance or exact campsite guarantee.",
    "website": "https://thedyrt.com/camping/idaho/idaho-bear-creek-methodist-creek",
    "sourceUrl": "https://thedyrt.com/camping/idaho/idaho-bear-creek-methodist-creek",
    "coordinateSourceUrl": "https://www.anyplaceamerica.com/directory/id/custer-county-16037/locales/bear-creek-campground-377125/",
    "officialRulesUrl": "https://www.fs.usda.gov/r04/salmon-challis/alerts",
    "sources": [
      "https://thedyrt.com/camping/idaho/idaho-bear-creek-methodist-creek",
      "https://backcountrypost.com/threads/idaho-lost-river-range.3664/",
      "https://mycampingspot.com/camping-near-me/bear-creek-campground-mackay-id-83251-usa/",
      "https://www.fs.usda.gov/Internet/FSE_DOCUMENTS/stelprdb5398122.pdf",
      "https://www.fs.usda.gov/media/112430#page=73",
      "https://www.fs.usda.gov/r04/salmon-challis/alerts",
      "https://www.10adventures.com/hikes/salmon-challis-national-forest/bear-creek-lake-hike/"
    ],
    "access": "Rough seasonal forest road; drive-in camping reported. Verify legal MVUM route and conditions.",
    "legalityStatus": "Public forest camping area; subject to current motorized-use map and closures.",
    "userFacingCaution": "Nonrouting area marker; use established legal camping areas only. Do not assume trailer suitability.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.745",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Community campground area and nearby USGS locality, not surveyed pad."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}

const closures=[["id-idfg-access-268", "Lemhi Hole — day use only", "Idaho Fish and Game ended overnight camping on July 1, 2025. The access site is to be developed as an archery range. Nearby alternatives listed by IDFG: Carmen Bridge, Bobcat Gulch, Redrock, 4th-of-July, Waddington, Colston and Deer Gulch.", "https://idfg.idaho.gov/article/lemhi-hole-access-site-moving-day-use-only-july-1"], ["id-idfg-access-134", "Dog Creek Reservoir — camping closed", "Idaho Fish and Game ended camping June 2025 pending new facilities; no reopening confirmed. Current fishing planner does not report a campground.", "https://idfg.idaho.gov/article/fencing-project-dog-creek-reservoir-will-restrict-camping-opportunity-until-further-notice"]];
for(const [id,name,description,url] of closures){const r=state.find(x=>x.id===id);if(r)Object.assign(r,{name,description,layer:"pending",categoryLabel:"Pending / closed",subtype:"Closed to overnight camping",cost:"Not allowed",costDisplay:"Overnight camping prohibited unless formally reopened.",officialRulesUrl:url,currentConditionsUrl:url,sources:[...new Set([...(r.sources||[]),url])],legalityStatus:"Official agency closure to camping; no reopening confirmed.",userFacingCaution:"Do not camp here.",lastChecked:"2026-12-24",dataCorrectionVersion:"v23.1.745"});}
})();
