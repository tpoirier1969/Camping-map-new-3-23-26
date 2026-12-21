(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  const id='wi-richland-county-fairgrounds-campground-v23124';
  if(!wi||wi.some(x=>x.id===id))return;
  const official='https://fair.co.richland.wi.us/camping/';
  const booking='https://www.richlandcountywicamping.com/';
  const location='https://www.mypacer.com/parks/337027/richland-county-fairgrounds-richland-center';
  wi.push({id,name:'Richland County Fairgrounds Campground',stateCode:'WI',stateName:'Wisconsin',
    county:'Richland',nearestTown:'Richland Center',owner:'Richland County',ownerLevel:'County',
    lat:43.3573,lng:-90.3827,layer:'modern',categoryLabel:'Modern Campgrounds',siteForm:'campground',
    subtype:'licensed county fairgrounds campground',legalityStatus:'Verified Legal',
    exactCampsiteLocation:false,nonRoutingReference:true,locationPrecision:'Fairgrounds area reference, not an entrance or individual campsite.',
    description:'Reservable county campground with tent and electric RV sites. Separate from Richland Center’s municipal campgrounds.',
    access:'23630 County Highway AA, Richland Center. Check availability and event restrictions on the operator site.',
    amenities:'20-, 30- and 50-amp and non-electric sites. Central water fill, no individual water hookups and no on-site dump station.',
    cost:'Paid',costDisplay:'Paid; use the county’s booking link for rates and dates.',
    userFacingCaution:'Paid campground, not boondocking. Do not use the fairgrounds as a dump station.',
    website:official,sourceUrl:official,officialRulesUrl:official,coordinateSourceUrl:location,
    sources:[official,booking,location],lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.487'});
})();
