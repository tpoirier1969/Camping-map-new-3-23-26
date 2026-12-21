(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const common={stateCode:'WI',stateName:'Wisconsin',ownerLevel:'County',siteForm:'campground',cost:'Paid',
    legalityStatus:'Verified Legal',layer:'modern',categoryLabel:'Modern Campgrounds',layerLabel:'Modern Campgrounds',
    exactCampsiteLocation:false,nonRoutingReference:true,
    locationPrecision:'Campground area reference only. Use the operator map for the entrance or assigned site.',
    userFacingCaution:'Paid county campground, not boondocking.',
    lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.485'};
  const vernon='https://cms8.revize.com/revize/vernoncountywi/Park%20Overview%20%26%20Detailed%20Camping.pdf';
  const rows=[
    {...common,id:'wi-sidie-hollow-campground-v23124',name:'Sidie Hollow County Park Campground',
      owner:'Vernon County',county:'Vernon',nearestTown:'Viroqua',lat:43.54637,lng:-90.96028,
      subtype:'developed county campground with multiple loops',
      description:'Camping at Sidie Hollow includes the Main, Ridge and Boat Landing areas. Choose the campground loop in the operator’s reservation map.',
      access:'Use the signed Sidie Hollow park approach off County Road XX. Use the county or reservation map for the specific camping loop.',
      amenities:'Primitive or hookup sites depending on loop; bathhouse facilities available in the park. Do not assume every loop has showers.',
      costDisplay:'Paid; see the reservation listing for dates, exact fees and hookups.',
      sourceUrl:'https://www.campspot.com/park/sidie-hollow-county-park-campground',
      coordinateSourceUrl:'https://mapcarta.com/N2618992601',
      officialMapUrl:vernon,
      sources:[vernon,'https://www.campspot.com/park/sidie-hollow-county-park-campground','https://mapcarta.com/N2618992601']},
    {...common,id:'wi-esofea-rentz-memorial-park-campground',name:'Esofea / Rentz Memorial Park Campground',
      owner:'Vernon County',county:'Vernon',nearestTown:'Westby',lat:43.62884,lng:-90.97523,
      subtype:'developed county park camping',
      description:'County campground on the North Fork of the Bad Axe River. The reservation system offers rustic and hookup choices.',
      access:'E5615A Park Road, Westby. Use the operator’s reservation map and marked park road.',
      amenities:'Restrooms and showers; site utilities vary by booking.',
      costDisplay:'Paid; see the reservation listing for dates, fees and site utilities.',
      sourceUrl:'https://www.campspot.com/park/esofea-rentz-memorial-park-campground',
      coordinateSourceUrl:'https://maps.campendium.com/us/westby-wi/camping-rv/esofea-rentz-memorial-park-westby-wi--0',
      officialMapUrl:vernon,
      sources:[vernon,'https://www.campspot.com/park/esofea-rentz-memorial-park-campground','https://maps.campendium.com/us/westby-wi/camping-rv/esofea-rentz-memorial-park-westby-wi--0']},
    {...common,id:'wi-pietrek-park-campground-v23124',name:'Pietrek Park Campground',
      owner:'Trempealeau County',county:'Trempealeau',nearestTown:'Arcadia',lat:44.29893,lng:-91.45837,
      subtype:'county RV, group and designated horse camping',
      description:'Trempealeau River county campground with tent/group, RV and one reserved horse campsite (H1) listed by the operator.',
      access:'N31500 State Road 93 between Arcadia and Independence. Select the appropriate site type when booking.',
      amenities:'Electric-only and electric/water sites, unpowered group areas, bathrooms and showers. Water/electric listings specify no sewer hookups.',
      costDisplay:'Operator listings show group or horse camping from $25, electric from $30, and water/electric from $35 per night; check exact dates.',
      sourceUrl:'https://www.campspot.com/park/pietrek-park-arcadia-wi',
      coordinateSourceUrl:'https://mapcarta.com/N7386380060',
      sources:['https://www.campspot.com/park/pietrek-park-arcadia-wi','https://www.travelwisconsin.com/stay/campgrounds-rv-parks/pietrek-park-camping-and-rv','https://mapcarta.com/N7386380060']}
  ];
  for(const row of rows)if(!wi.some(x=>x.id===row.id))wi.push({...row,website:row.sourceUrl,officialRulesUrl:row.sourceUrl});
})();
