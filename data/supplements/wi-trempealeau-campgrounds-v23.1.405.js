(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const sites=[
  {id:"wi-blair-riverside-memorial-campground-v23124",
   name:"Riverside Memorial Park Campground (Blair)",
   county:"Trempealeau",nearestTown:"Blair",lat:44.29696,lng:-91.226624,
   layer:"modern",categoryLabel:"Modern",owner:"City of Blair",ownerLevel:"Municipal",
   subtype:"developed municipal campground",markerType:"municipal-campground-reference",
   description:"31 city campsites by Lake Henry and the Trempealeau River. The city lists a May 1–October 1 regular season, with off-season camping possible without water service.",
   access:"Use the city's published address, 325 Park Road, Blair, and follow the campground signs. The map point is a campground reference and not an individual pad or an exact entrance.",
   amenities:"Water/electric sites available; restrooms, coin showers and dump station. Confirm the selected site's utilities and size.",
   permitRequired:"The city requires prepaid reservations for holidays and Cheese Fest weekend.",
   costDisplay:"Paid. City page labels the posted rates as 2024; confirm the current rate before going.",
   sourceUrl:"https://www.cityofblair.org/campground.html",website:"https://www.cityofblair.org/campground.html",
   coordinateSourceUrl:"https://www.goodsam.com/campgrounds-rv-parks/wisconsin/blair/riverside-memorial-park/cgid-302003676"},
  {id:"wi-perrot-family-campground-v23124",name:"Perrot State Park Family Campground",
   county:"Trempealeau",nearestTown:"Trempealeau",lat:44.0330155,lng:-91.4738208,
   layer:"modern",categoryLabel:"Modern",owner:"Wisconsin DNR",ownerLevel:"State",
   subtype:"developed family campground",markerType:"state-campground-reference",
   description:"The Wisconsin DNR lists 102 family campsites. This is the developed family campground; the four walk-in group sites have their own listing.",
   access:"Use the official park and campground maps. This reference does not identify a pad, entrance or overnight location outside the campground.",
   amenities:"Flush toilets, showers and a dump station in season; electric sites available and one accessible campsite listed.",
   permitRequired:"Reserve through the state portal; a vehicle admission sticker is also required.",
   costDisplay:"Paid camping; check the booking portal for your site and dates.",
   sourceUrl:"https://dnr.wisconsin.gov/topic/parks/perrot/recreation/camping",website:"https://wisconsin.goingtocamp.com/",
   amenitySourceUrl:"https://www.travelwisconsin.com/outdoors/parks-wildlife-areas/state-parks-forests/perrot-state-park",
   dataCorrectionVersion:"v23.1.406",verificationStatus:"verified-v23.1.406-electric-and-amenities",
   coordinateSourceUrl:"https://widnr.widen.net/s/xfzvhnpgwz/perrot_campground-map"}
];
for(const site of sites){
  if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push({
    stateCode:"WI",stateName:"Wisconsin",exactCampsiteLocation:false,nonRoutingReference:true,
    siteGeometryType:"Campground Reference Point",locationPrecision:"Campground reference, not a campsite, entrance or driving pin.",
    lastChecked:"2026-12-19",verificationStatus:"verified-v23.1.405-official-campground",dataCorrectionVersion:"v23.1.405",...site
  });
}
})();
