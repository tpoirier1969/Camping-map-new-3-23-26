(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const parks='https://dnr.wisconsin.gov/topic/parks/';
  const rows=[
    {id:'wi-kohler-andrae-state-park-camping',name:'Kohler-Andrae State Park Campgrounds',park:'kohlerandrae',county:'Sheboygan',nearestTown:'Sheboygan',lat:43.66843,lng:-87.717287,
      description:'Lake Michigan state park with 137 family campsites, including 52 with electricity, plus group camping and an accessible cabin. A limited number of sites are plowed in winter; use the reservation system to check availability.',
      access:'1020 Beach Park Lane. This is the DNR property reference; follow the official campground map for your booked site.'},
    {id:'wi-harrington-beach-state-park-camping',name:'Harrington Beach State Park Campgrounds',park:'harringtonbeach',county:'Ozaukee',nearestTown:'Belgium',lat:43.493986,lng:-87.803382,
      description:'69 family campsites, including five walk-in sites and 31 electric sites, plus separate group camping and an accessible cabin. Check DNR for site-specific access and seasonal services.',
      access:'531 County Highway D. This is the DNR property reference; use the campground map to reach the appropriate lot or loop.'}
  ];
  for(const {park,...row} of rows){
    if(wi.some(r=>r.id===row.id||r.name===row.name))continue;
    const camping=parks+park+'/recreation/camping';
    wi.push({stateCode:'WI',stateName:'Wisconsin',owner:'Wisconsin DNR',ownerLevel:'State',layer:'state',
      categoryLabel:'State Campground',subtype:'paid developed public campground',exactCampsiteLocation:false,
      nonRoutingReference:true,locationPrecision:'DNR property reference, not an individual campsite; use official directions.',
      costDisplay:'Paid camping; check current reservation rates.',markerType:'campground',sourceName:'Wisconsin DNR camping and property information',
      sourceUrl:camping,officialMapUrl:camping,website:parks+park+'/info',reservationUrl:'https://wisconsin.goingtocamp.com/',
      userFacingCaution:'Paid camping. A state park vehicle admission sticker is required.',
      verificationStatus:'verified-public-overnight-operator',lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.498',...row});
  }
})();
