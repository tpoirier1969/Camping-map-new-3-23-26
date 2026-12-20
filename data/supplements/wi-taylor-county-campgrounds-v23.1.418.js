(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA?.WI;
if(!rows)return;
const county="https://co.taylor.wi.us/departments/forestry-recreation-2/county-forest-campgrounds/";
const atlas="https://www.iceagetrail.org/wp-content/uploads/RibLake_Itinerary_withMaps.pdf#page=4";
const trails="https://static1.squarespace.com/static/65a97d4a850d24455879d77d/t/69cd71e1b078ec7e21822e46/1775071714939/ATV_Trails.pdf";
const survey="https://dnr.wisconsin.gov/sites/default/files/topic/Fishing/2022TaylorCampEightFE.pdf";
const imagery="https://server.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer";
const base={
 stateCode:"WI",stateName:"Wisconsin",county:"Taylor",nearestTown:"Rib Lake",
 layer:"rustic",categoryLabel:"Rustic / Primitive",layerLabel:"Rustic / Primitive",
 owner:"Taylor County Forestry & Recreation",ownerLevel:"County",subtype:"designated county forest campground",
 markerType:"system",siteGeometryType:"Campground Area Reference",exactCampsiteLocation:false,nonRoutingReference:true,
 userFacingCaution:"Campground area reference only, not a specific campsite, a launch or a precise driving destination. Check posted access and seasonal conditions.",
 season:"County limits stays to 14 consecutive days. Confirm current seasonal road and campsite conditions.",
 sourceUrl:county,website:county,lastChecked:"2026-12-19",dataCorrectionVersion:"v23.1.418"
};
const sites=[
 {...base,id:"wi-taylor-wood-lake-campground",name:"Wood Lake County Forest Campground",
  lat:45.337,lng:-90.086,
  description:"Nine wooded first-come campsites with picnic tables and fire rings, vault toilets and a hand pump. The nearby park has a beach and pavilion and provides Ice Age Trail access.",
  access:"Take Wood Lake Avenue east from State Highway 102 for about three miles. Follow the campground signs rather than the day-use beach or boat launch.",
  costDisplay:"Confirm current fee with Taylor County; the county campground page does not post a rate.",
  sourceName:"Taylor County Forestry and the Ice Age Trail Alliance atlas map 26f, checked against aerial imagery.",
  officialMapUrl:atlas,coordinateSourceUrl:imagery,sources:[county,atlas,imagery],
  locationPrecision:"Approximate campground vicinity west of Wood Lake, matched to the trail atlas and aerial imagery."
 },
 {...base,id:"wi-taylor-camp-eight-campground",name:"Camp 8 County Forest Campground",
  lat:45.319,lng:-90.057,
  description:"Four wooded sites with fire rings and picnic tables, vault toilets and a hand pump. Camping is on the west side of Camp Eight Flowage, distinct from the small nonmotorized boat launch and the trail system.",
  access:"From State Highway 102, turn east onto Wilderness Avenue for about 3.5 miles, then take the right fork onto Camp 8 Road for about half a mile and follow signed camping access.",
  costDisplay:"The county trail map lists $10 per night; verify the current posted fee.",
  sourceName:"Taylor County Forestry campground listing and Camp 8 trail map, Wisconsin DNR west-shore campground description, Ice Age Trail Alliance atlas map 26f and aerial imagery.",
  officialMapUrl:trails,coordinateSourceUrl:imagery,sources:[county,trails,survey,atlas,imagery],
  locationPrecision:"Approximate west-side campground vicinity based on county trail map and aerial imagery; not a navigation pin."
 }
];
for(const s of sites)if(!rows.some(r=>r.id===s.id||r.name===s.name))rows.push(s);
})();
