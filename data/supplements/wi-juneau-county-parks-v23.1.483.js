(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const root='https://www.juneaucountyparks.com/parks/';
  const parks=[
    {id:'wi-castle-rock-park-campground-v23124',name:'Juneau County Castle Rock Park Campground',nearestTown:'Mauston',
      lat:43.8877167,lng:-89.9749167,path:'castle_rock_park',map:'juneau_county_crp.jpg',
      description:'County campground on the Juneau County side of Castle Rock Lake, separate from the Adams County park on the other shore.',
      access:'Use the Juneau County campground map and signed park access off County Road G. The listed Mauston mailing address is not the campground entrance.',
      costDisplay:'2027: $22/night non-electric; $27 electric or $35 at designated premium electric sites. $10 reservation fee.'},
    {id:'wi-juneau-county-wilderness-park-campground',name:'Juneau County Wilderness Park Campground',nearestTown:'Necedah',
      lat:44.1545433,lng:-89.9825678,path:'wilderness_park',map:'juneau_county_wp.jpg',
      description:'County campground on Petenwell Flowage, with 127 sites listed by the county, including 107 with electricity.',
      access:'N14054 21st Avenue, Necedah. See the county’s campground map and self-registration instructions.',
      costDisplay:'2027: $22/night non-electric; $27 electric. $10 reservation fee.'}
  ];
  for(const {path,map,...p} of parks){
    if(wi.some(r=>r.id===p.id))continue;
    const source=root+'camping/'+path+'/', coords=root+'i/lm/'+map;
    wi.push({...p,stateCode:'WI',stateName:'Wisconsin',county:'Juneau',owner:'Juneau County Parks',ownerLevel:'County',
      layer:'modern',categoryLabel:'Modern Campgrounds',layerLabel:'Modern Campgrounds',siteForm:'campground',
      legalityStatus:'Verified Legal',subtype:'county tent and RV campground',cost:'Paid',
      amenities:'Electric and non-electric sites; bathhouse with showers and a dump station.',
      userFacingCaution:'Paid public campground, not boondocking. Check current reservations and seasonal services.',
      exactCampsiteLocation:false,nonRoutingReference:true,locationPrecision:'County campground map reference; not a pad or routing point.',
      sourceUrl:source,website:source,officialRulesUrl:source,officialMapUrl:coords,coordinateSourceUrl:coords,sources:[source,coords],
      lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.483'});
  }
})();
