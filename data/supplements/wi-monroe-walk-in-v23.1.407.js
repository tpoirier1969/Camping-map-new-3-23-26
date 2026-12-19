(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const sites=[
 {id:"wi-sparta-dnr-campground-v23124",name:"Sparta DNR Walk-In Campground",
  nearestTown:"Sparta",lat:43.92679,lng:-90.78801,layer:"boat-backpack",categoryLabel:"Boat / Backpack",
  owner:"Wisconsin DNR",ownerLevel:"State",subtype:"established walk-in campground",
  description:"Five seasonal hike-in campsites serving the Elroy–Sparta and La Crosse River State Trails. This is one campground, listed by both trails.",
  access:"Park in the designated lot at 9890 Imac Avenue; campsites are walk-in only. Consult the DNR map for the trail from parking. The marker is a campground reference, not a campsite or parking pin.",
  amenities:"Fire rings, picnic tables, hand pumps and vault toilets; no firewood sales.",
  permitRequired:"Reserve a campsite before setting up.",costDisplay:"Paid; check state reservations for the selected dates.",
  sourceUrl:"https://dnr.wisconsin.gov/topic/parks/lacrosseriver/recreation",website:"https://dnr.wisconsin.gov/topic/parks/elroysparta/recreation/camping",
  coordinateSourceUrl:"https://thedyrt.com/camping/wisconsin/sparta-dnr-campground"},
 {id:"wi-mcmullen-walk-in-primitive-sites-v23124",name:"McMullen Memorial County Park Walk-In Primitive Sites 89–94",
  nearestTown:"Warrens",lat:44.15163,lng:-90.52069,layer:"boat-backpack",categoryLabel:"Boat / Backpack",
  owner:"Monroe County Forestry & Parks",ownerLevel:"County",subtype:"established walk-in tent campsites",
  description:"Six designated primitive tent sites, numbered 89–94. Separate from the developed campground.",
  access:"Use the county campground map to locate the walk-in parking and the trail to your site. This is a park orientation point, not a pad, parking pin or driving destination.",
  costDisplay:"County lists $22/night for primitive sites; confirm rates and availability.",
  sourceUrl:"https://www.co.monroe.wi.us/departments/forestry-parks/mcmullen-memorial-county-park",
  website:"https://www.co.monroe.wi.us/home/showpublisheddocument/35670/639020698324600000",
  coordinateSourceUrl:"https://www.anyplaceamerica.com/directory/wi/monroe-county-55081/parks/mcmullen-memorial-county-park-1846243/"},
 {id:"wi-mcmullen-developed-campground-v23124",name:"McMullen Memorial County Park Developed Campground",
  nearestTown:"Warrens",lat:44.15000,lng:-90.52200,layer:"modern",categoryLabel:"Modern",
  owner:"Monroe County Forestry & Parks",ownerLevel:"County",subtype:"developed county campground",
  description:"The developed campground comprises sites 1–88. The primitive walk-in sites are shown separately.",
  access:"Follow the county campground map. The marker is an approximate campground reference, not an entrance or pad.",
  amenities:"Water/electric sites are listed; check the individual site for utilities.",
  costDisplay:"County lists $29/night for sites 1–88; confirm rates and availability.",
  sourceUrl:"https://www.co.monroe.wi.us/departments/forestry-parks/mcmullen-memorial-county-park",
  website:"https://www.co.monroe.wi.us/home/showpublisheddocument/35670/639020698324600000",
  coordinateSourceUrl:"https://thedyrt.com/camping/wisconsin/wisconsin-mcmullen-memorial-county-park"}
];
for (const site of sites) if (!rows.some(r=>r.id===site.id||r.name===site.name)) rows.push({
 stateCode:"WI",stateName:"Wisconsin",county:"Monroe",markerType:"campground-reference",siteGeometryType:"Campground Reference Point",
 exactCampsiteLocation:false,nonRoutingReference:true,locationPrecision:"Area reference only. See manager map for access.",
 lastChecked:"2026-12-19",verificationStatus:"verified-v23.1.407-manager-inventory",dataCorrectionVersion:"v23.1.407",...site
});
})();
