(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const parks='https://dnr.wisconsin.gov/topic/parks/';
  const rows=[
    {id:'wi-peninsula-north-nicolet-camping',name:'North Nicolet Bay Campground — Peninsula State Park',park:'peninsula',county:'Door',nearestTown:'Fish Creek',lat:45.169952,lng:-87.223195,
      description:'44 reservable family campsites without electrical hookups. Showers and flush toilets; near Nicolet Beach and the public boat launch.',
      access:'Campground area reference only. Use the DNR map for the 600-numbered sites.'},
    {id:'wi-peninsula-south-nicolet-camping',name:'South Nicolet Bay Campground — Peninsula State Park',park:'peninsula',county:'Door',nearestTown:'Fish Creek',lat:45.163975,lng:-87.223056,
      description:'143 reservable family campsites, including 77 with electrical hookups. Shower and flush toilet buildings; near Nicolet Beach.',
      access:'Campground area reference only. Use the DNR map for the 700- and 800-numbered sites.'},
    {id:'wi-peninsula-tennison-bay-camping',name:'Tennison Bay Campground — Peninsula State Park',park:'peninsula',county:'Door',nearestTown:'Fish Creek',lat:45.160850,lng:-87.232832,
      description:'188 reservable family campsites, including 97 with electrical hookups. Some sites are available in winter. Check DNR conditions for restroom renovation and seasonal services.',
      access:'Campground area reference only. Use the DNR map for the 200-, 300- and 400-numbered sites.'},
    {id:'wi-peninsula-welckers-point-camping',name:'Welcker’s Point Campground — Peninsula State Park',park:'peninsula',county:'Door',nearestTown:'Fish Creek',lat:45.172809,lng:-87.225277,
      description:'81 reservable family campsites without electrical hookups. Showers and flush toilets. Do not confuse the campground with the day-use shelter farther north.',
      access:'Campground area reference only. Use the DNR campground map for your reserved site.'}
  ];
  for(const {park,...row} of rows){
    if(wi.some(r=>r.id===row.id||r.name===row.name))continue;
    const camping=parks+park+'/recreation/camping';
    wi.push({stateCode:'WI',stateName:'Wisconsin',owner:'Wisconsin DNR',ownerLevel:'State',layer:'state',
      categoryLabel:'State Campground',subtype:'paid developed public campground',exactCampsiteLocation:false,
      nonRoutingReference:true,locationPrecision:'Approximate campground location, not an individual campsite; use the official map.',
      costDisplay:'Paid camping; check current reservation rates.',markerType:'campground',sourceName:'Wisconsin DNR camping and property information',
      sourceUrl:camping,officialMapUrl:parks+park+'/maps',website:parks+park+'/info',reservationUrl:'https://wisconsin.goingtocamp.com/',
      userFacingCaution:'Paid camping. A state park vehicle admission sticker is required.',
      verificationStatus:'verified-public-overnight-operator',lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.499',...row});
  }
})();
