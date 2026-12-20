(function(){
'use strict';
const guide=window.CAMPING_STATE_DATA?.WI?.find(row=>row.id==="wi-washburn-county-forest-dispersed-area-v23113");
if(!guide)return;
const permit="https://www.washburncountyparks.us/parks/permits/permits_category/dispersed_camping_permit/";
const rules="https://co.washburn.wi.us/wp-content/uploads/2024/12/Chapter1020_Appendix_Documents.pdf#page=19";
Object.assign(guide,{
  nonRoutingReference:true,
  sourceName:"Washburn County Forestry permit store, county forest plan, county code §50-38, and Ice Age Trail Alliance parking map",
  sourceUrl:permit,website:permit,officialRulesUrl:rules,
  permitRequired:"Free county dispersed-camping permit required.",
  cost:"Free",costDisplay:"Free permit. The online permit covers two nights.",
  stayLimit:"The permit store advertises consecutive two-night permits up to 14 days at one spot; published county code limits ordinary camping to nine consecutive days unless authorized. Confirm written authorization before staying longer than nine.",
  description:"Tent or less only under the ordinary dispersed permit. Hard-sided campers are a limited exception during the first nine days of firearm deer season, not a general drive-in option. The county code also describes specifically designated mobile-unit sites; confirm directly before relying on that exception.",
  access:"Outside the road and its right-of-way, the firearm-season camper exception requires staying within 200 feet of a town or county forest road with a roadbed at least 16 feet wide. Use only roads open to your vehicle. No vehicle approach, campsite or overnight parking is verified at this marker. On the Grassy Lake Ice Age Trail segment, park at Lehman Lake Road (45.668721, -91.950191), Pershing Road (45.653954, -91.976625) or 30th Avenue (45.639246, -91.878252). These are hiking access lots, not camping spots. The trail alliance asks hikers leaving a vehicle overnight at these lots to call County Forestry with trip plans (715-635-4490). Obtain the separate camping permit.",
  userFacingCaution:"No camping in the Wild Riverway zone under this rule. No dispersed camping in Casey, Chicog, Springbrook or Minong townships in April and May. Do not count on the two old Davis Flowage paddle-in sites: the county says they were no longer maintained, and its current forest plan lists restoring them as a proposal. A tourism listing still advertises them; check reopening before planning an overnight trip there.",
  popupNote:"Use the forest ownership outline to scout, not this reference point. Verify local restrictions, postings, permits and closures before camping. For hike-in access on the Grassy Lake Ice Age Trail segment, start at Lehman Lake Road; see Access for alternatives and overnight-parking instructions.",
  sources:[permit,"https://www.washburncountyparks.us/parks/permits/permits_category/",rules,"https://co.washburn.wi.us/wp-content/uploads/2024/12/Chapter900_Recreation.pdf#page=8","https://www.arcgis.com/home/item.html?id=a6ee245eb85a4caa9c540c30fdbc5ecd","https://co.washburn.wi.us/wp-content/uploads/2024/12/3000_15_ShingleCampUnit.pdf#page=3","https://co.washburn.wi.us/wp-content/uploads/2024/12/3000_5_StanberryUnit.pdf#page=10","https://www.co.washburn.wi.us/images/custom/departments/county-clerk/County%20Bd%20Packets/2019.09.10.pdf#page=65"],
  lastChecked:"2026-12-20",dataCorrectionVersion:"v23.1.424"
});
})();
