(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const parks='https://dnr.wisconsin.gov/topic/parks/';
  const rows=[
    {id:'wi-peninsula-group-campground',name:'Peninsula State Park Group Campground',park:'peninsula',county:'Door',nearestTown:'Fish Creek',lat:45.162859,lng:-87.213446,
      description:'Three paid, reservable tent-only group sites: Lakeshore, Orchard and Meadow. Vault toilets and drinking water; no electricity. Motor vehicles stay in parking areas. A single RV may serve as a daytime support unit, but no overnight camping in RVs or trailers is allowed.',
      access:'Off Shore Road east of Nicolet Beach. DNR GeoPDF area reference only; use the official group campground map to find your booked site.'}
  ];
  for(const {park,...row} of rows){
    if(wi.some(r=>r.id===row.id||r.name===row.name))continue;
    const camping=parks+park+'/recreation/camping';
    wi.push({stateCode:'WI',stateName:'Wisconsin',owner:'Wisconsin DNR',ownerLevel:'State',layer:'state',
      categoryLabel:'State Campground',subtype:'paid tent-only group campground',exactCampsiteLocation:false,
      nonRoutingReference:true,locationPrecision:'Approximate campground location, not an individual campsite; use the official map.',
      costDisplay:'Paid camping; check current reservation rates.',markerType:'campground',sourceName:'Wisconsin DNR camping and property information',
      sourceUrl:camping,officialMapUrl:'https://widnr.widen.net/s/7bnkgc8vqp/peninsula_group-campground-map',website:parks+park+'/info',reservationUrl:'https://wisconsin.goingtocamp.com/',
      userFacingCaution:'Paid camping. A state park vehicle admission sticker is required.',
      verificationStatus:'verified-public-overnight-operator',lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.501',...row});
  }
})();
