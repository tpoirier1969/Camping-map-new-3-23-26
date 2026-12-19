(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA?.WI;
if(!rows)return;
const jacksonInfo="https://www.co.jackson.wi.us/index.asp?SEC=593778E5-C69A-4689-B226-26BA9B0E226E";
const jacksonPermit="https://www.jacksoncountyparks.us/parks/permits_and_products/camping_permits/forest_camping_permit_per_night/";
const clarkInfo="https://www.clarkcountywi.gov/off-season-camping";
const clarkFees="https://www.clarkcountywi.gov/camping-rates";
const clarkRules="https://www.clarkcountywi.gov/_files/ugd/02a99f_260e6bf418c3472e9d2836d2c69f721d.pdf#page=8";
const changes=[
 ["wi-jackson-county-forest-camping-area-v23113",{
  website:jacksonPermit,officialRulesUrl:jacksonPermit,sources:[jacksonInfo,jacksonPermit],
  costDisplay:"$10 per night per camping unit.",
  permitRequired:"Buy the permit before setting up; display it where it is visible from outside the unit.",
  stayLimit:"Year-round permitting; maximum 14 consecutive days. Do not leave a unit unattended for more than 24 hours.",
  access:"Use the county's forest map to confirm the parcel. Vehicle camping must be outside the public-road right-of-way. Respect gates, private parcels and posted road restrictions.",
  popupNote:"County forest campfires are prohibited March 1 through June 1. Check any additional fire restrictions.",
  userFacingCaution:"Dispersed camping area guide, not a campsite or a driving destination. No exact spot, legal approach or parking is verified at this marker."
 }],
 ["wi-clark-county-forest-camping-area-v23113",{
  website:clarkFees,officialRulesUrl:clarkRules,sources:[clarkInfo,clarkFees,clarkRules],
  costDisplay:"$7 per night per non-electric camping unit, per the county fee schedule.",
  permitRequired:"Obtain a county forest camping permit before setup; list your specific location.",
  stayLimit:"Up to 21 nights within any 28-day period unless expressly authorized; follow the permit conditions.",
  access:"No camping within 250 feet of Levis/Trow or Wildcat Mound trails or on the mound tops. Verify eligible county forest land, open legal access, road conditions and any posting.",
  userFacingCaution:"Dispersed camping area guide, not a campsite or a driving destination. Registration points and public landings are not overnight destinations."
 }]
];
for (const [id,patch] of changes) {
 const row=rows.find(r=>r.id===id);
 if(row)Object.assign(row,patch,{
  nonRoutingReference:true,exactCampsiteLocation:false,
  locationPrecision:"Representative area only; the marker is not an entrance, road approach or campsite.",
  lastChecked:"2026-12-19",dataCorrectionDate:"2026-12-19",dataCorrectionVersion:"v23.1.408"
 });
}
})();
