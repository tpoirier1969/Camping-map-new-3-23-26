(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI,id='wi-lacrosse-fairgrounds-speedway-camping-v23124';
  if(!wi||wi.some(x=>x.id===id))return;
  const rules='https://lacrossespeedway.com/fans/';
  const location='https://lacrossespeedway.com/events/location/la-crosse-speedway/';
  const event='https://oktoberfestraceweekend.com/camper-village-information/';
  wi.push({id,name:'La Crosse Fairgrounds / Speedway Camping',stateCode:'WI',stateName:'Wisconsin',
    county:'La Crosse',nearestTown:'West Salem',owner:'La Crosse Interstate Fairgrounds',ownerLevel:'Local',
    lat:43.901603,lng:-91.101637,layer:'rustic',categoryLabel:'Rustic Campgrounds',siteForm:'campground',
    subtype:'conditional fairgrounds camping',legalityStatus:'Verified Legal',
    description:'The Speedway allows camping when the grounds are not in use, and some events offer their own camping arrangements. Confirm availability and where to check in before arriving.',
    amenities:'Some events offer limited electrical hookups; do not assume hookups or utilities are available outside those events.',
    access:'N4985 County Road M, West Salem. Follow the fairgrounds or event instructions for the correct camping area.',
    exactCampsiteLocation:false,nonRoutingReference:true,locationPrecision:'Operator fairgrounds reference, not a camping entrance or individual site.',
    cost:'Paid',costDisplay:'A fairgrounds representative collects a fee; confirm the rate and any separate event fees.',
    userFacingCaution:'Not free boondocking or unrestricted overnight parking. Event camping may require reservations.',
    website:rules,sourceUrl:rules,officialRulesUrl:rules,coordinateSourceUrl:location,
    sources:[rules,location,event],lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.488'});
})();
