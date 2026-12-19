(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA?.WI;
const guide=rows?.find(row=>row.id==="wi-rusk-county-forest-dispersed-area-v23113");
if(!guide)return;
const permit="https://parks.ruskcounty.org/parks/permits/general/dispersed_camping_permit/";
const rules="https://ruskcounty.org/vertical/sites/%7B0E3C6206-148D-4975-AF41-4ECFC3FF0AF0%7D/uploads/Chapter900.pdf#page=6";
Object.assign(guide,{
  nonRoutingReference:true,
  sourceName:"Rusk County Parks permit store and County Forest Comprehensive Land Use Plan §§930.4–930.5",
  sourceUrl:permit, website:permit, officialRulesUrl:rules,
  permitRequired:"County dispersed camping permit required outside developed campgrounds.",
  cost:"$25 per permit", costDisplay:"$25 county permit; check current price before travel.",
  stayLimit:"Permit expires 14 days after purchase. County plan limits each permit to 14 days.",
  description:"Primitive camping on eligible Rusk County Forest land with a county permit. Use the county-forest outline to scout, not this reference point. No amenities or individual campsites are identified here.",
  access:"Check which public routes are open to your vehicle and follow gates, berms, signs and closures. Do not block roads or trails. No vehicle approach or overnight parking is verified at this reference point.",
  userFacingCaution:"Area guide only, not a campsite or navigation destination. Confirm eligible county forest land and local restrictions before setting up.",
  popupNote:"Leave terrain and vegetation intact except for an adequate fire ring where fires are allowed. Pack out everything and do not attach hardware to trees.",
  sources:[permit,rules],
  lastChecked:"2026-12-19",
  dataCorrectionVersion:"v23.1.388"
});
})();
