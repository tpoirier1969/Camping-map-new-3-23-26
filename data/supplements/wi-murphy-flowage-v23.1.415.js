(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA?.WI;
if(!rows)return;
const booking="https://parks.ruskcounty.org/parks/camping/murphy_campground/";
const map="https://parks.ruskcounty.org/parks/i/lm/murphy_flowage_campground_map.jpg";
const permits="https://parks.ruskcounty.org/parks/permits/general/";
const forest="https://ruskcounty.org/vertical/sites/%7B0E3C6206-148D-4975-AF41-4ECFC3FF0AF0%7D/uploads/Jan_2026_Forestry_Packet.pdf";
const imagery="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer";
const site={
 id:"wi-rusk-murphy-flowage-campground",name:"Murphy Flowage Campground",stateCode:"WI",stateName:"Wisconsin",county:"Rusk",nearestTown:"Birchwood",
 lat:45.57536,lng:-91.51165,layer:"modern",categoryLabel:"Modern public campground",layerLabel:"Modern public campground",
 owner:"Rusk County Parks",ownerLevel:"County",subtype:"county campground with electric sites and one permit-only walk-in site",
 markerType:"system",siteGeometryType:"Campground Access",exactCampsiteLocation:false,
 address:"N7905 County F, Birchwood, WI 54817",
 description:"Eight drive-in sites have electric hookups; sites 3–6 also have seasonal water hookups. Site 9 is a separate first-come walk-in tent site without water or electric, available under the county dispersed camping permit. It is not a vehicle campsite.",
 costDisplay:"Paid. Check county booking for current campground rates. Site 9 requires a county dispersed camping permit, not a campsite reservation.",
 access:"Use the east-side driveway off County F north of the flowage. The pavilion across the road is day-use. Park on the campground loop for the walk-in site; follow the county campground map on foot.",
 season:"County lists campground sites as unplowed in winter; water is turned off around the second week of October. Confirm conditions before going.",
 userFacingCaution:"Marker shows the approximate campground entrance, not a campsite or the boat launch. No free or unpermitted overnight parking is implied.",
 sourceName:"Rusk County Parks campground listing and layout, Rusk County Forestry inventory, and matched aerial imagery.",
 sourceUrl:booking,website:booking,bookingUrl:booking,officialRulesUrl:permits,officialMapUrl:map,coordinateSourceUrl:imagery,sources:[booking,map,permits,forest,imagery],
 locationPrecision:"County F access matched to the official site layout and aerial imagery; pin is not a campsite pad.",
 lastChecked:"2026-12-19",dataCorrectionVersion:"v23.1.415"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
