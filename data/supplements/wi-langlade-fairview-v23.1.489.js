(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI,id='wi-langlade-fairview-campground';
  if(!wi||wi.some(x=>x.id===id))return;
  const operator='https://www.langladeforestryandparks.com/parks/camping/langlade_county_fairview_campground/';
  const locator='https://mapcarta.com/W330657652';
  const facilities='https://www.langladeforestryandparks.com/parks/camping/page/camping-in-langlade-county/';
  wi.push({id,name:'Langlade County Fairview Campground',stateCode:'WI',stateName:'Wisconsin',
    county:'Langlade',nearestTown:'Antigo',owner:'Langlade County Forestry, Parks and Recreation',ownerLevel:'County',
    lat:45.15331,lng:-89.14442,layer:'modern',categoryLabel:'Modern Campgrounds',siteForm:'campground',
    subtype:'reservable county fairgrounds campground',legalityStatus:'Verified Legal',
    description:'Twenty-five gravel pads with electric hookups at the Langlade County Fairgrounds. Distinct from the Antigo Lake municipal campground.',
    amenities:'20/30-amp electrical hookups and on-site restrooms; check the operator for shower location and availability.',
    access:'1633 Neva Road, Antigo. Use the county booking page and campground directions for the correct entrance and assigned pad.',
    exactCampsiteLocation:false,nonRoutingReference:true,locationPrecision:'Fairgrounds area only. Not the campground entrance or a campsite.',
    cost:'Paid',costDisplay:'Paid; confirm the rate and availability for your dates on the county booking page.',
    userFacingCaution:'Developed campground, not free boondocking. Check for fairgrounds event restrictions.',
    website:operator,sourceUrl:operator,officialRulesUrl:operator,coordinateSourceUrl:locator,
    sources:[operator,facilities,locator],lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.489'});
})();
