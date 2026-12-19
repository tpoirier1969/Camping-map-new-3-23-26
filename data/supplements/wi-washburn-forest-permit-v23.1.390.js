(function(){
'use strict';
const guide=window.CAMPING_STATE_DATA?.WI?.find(row=>row.id==="wi-washburn-county-forest-dispersed-area-v23113");
if(!guide)return;
const permit="https://www.washburncountyparks.us/parks/permits/permits_category/dispersed_camping_permit/";
const rules="https://co.washburn.wi.us/wp-content/uploads/2024/12/Chapter1020_Appendix_Documents.pdf#page=19";
Object.assign(guide,{
  nonRoutingReference:true,
  sourceName:"Washburn County Forestry permit store, county forest plan and county code §50-38",
  sourceUrl:permit,website:permit,officialRulesUrl:rules,
  permitRequired:"Free county dispersed-camping permit required.",
  cost:"Free",costDisplay:"Free permit. The online permit covers two nights.",
  stayLimit:"The permit store advertises consecutive two-night permits up to 14 days at one spot; published county code limits ordinary camping to nine consecutive days unless authorized. Confirm written authorization before staying longer than nine.",
  description:"Tent or less only under the ordinary dispersed permit. Hard-sided campers are a limited exception during the first nine days of firearm deer season, not a general drive-in option. The county code also describes specifically designated mobile-unit sites; confirm directly before relying on that exception.",
  access:"Outside the road and its right-of-way, the firearm-season camper exception requires staying within 200 feet of a town or county forest road with a roadbed at least 16 feet wide. Use only roads open to your vehicle. No vehicle approach, campsite or overnight parking is verified at this marker.",
  userFacingCaution:"No camping in the Wild Riverway zone under this rule. No dispersed camping in Casey, Chicog, Springbrook or Minong townships in April and May.",
  popupNote:"Use the forest ownership outline to scout, not this reference point. Verify local restrictions, postings, permits and closures before camping.",
  sources:[permit,"https://www.washburncountyparks.us/parks/permits/permits_category/",rules,"https://co.washburn.wi.us/wp-content/uploads/2024/12/Chapter900_Recreation.pdf#page=8"],
  lastChecked:"2026-12-19",dataCorrectionVersion:"v23.1.390"
});
})();
