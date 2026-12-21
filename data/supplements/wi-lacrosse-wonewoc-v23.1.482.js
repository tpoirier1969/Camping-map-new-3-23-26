(function () {
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const county='https://lacrossecounty.org/facilities/campgrounds';
  const rates='https://lacrossecounty.org/docs/default-source/facilities/services_scheduleoffees.pdf';
  const wonewoc='https://wonewocwisc.com/camping/';
  const base={stateCode:'WI',stateName:'Wisconsin',legalityStatus:'Verified Legal',siteForm:'campground',
    nonRoutingReference:true,exactCampsiteLocation:false,lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.482'};
  const paid={...base,layer:'modern',categoryLabel:'Modern Campgrounds',layerLabel:'Modern Campgrounds',
    cost:'Paid',userFacingCaution:'Paid public campground, not boondocking.',
    locationPrecision:'Campground-area reference; not a campsite pad or a verified routing pin.'};
  const rows=[{
    ...paid,id:'wi-goose-island-campground-v23124',name:'Goose Island Campground',
    owner:'La Crosse County',ownerLevel:'County',county:'La Crosse',nearestTown:'Stoddard',lat:43.73422,lng:-91.22984,
    subtype:'county tent and RV campground',
    description:'Developed county campground on the Mississippi River backwaters. A limited set of sites is first come when ground conditions allow.',
    access:'W6488 County Road GI. Use the county’s campground map and signed access off WI-35.',
    amenities:'Non-hookup and electric or water/electric sites; coin-operated showers.',
    costDisplay:'Posted 2026 schedule: $23–$38/night plus tax, depending on hookups. Check the county for current rates.',
    season:'April 15–October 30. Water service after October 15 is not guaranteed.',
    sourceUrl:county,website:county,officialRulesUrl:county,
    coordinateSourceUrl:'https://mapcarta.com/N7157697984',
    sources:[county,rates,'https://lacrossecounty.org/docs/default-source/facilities/camp_gooseisland123013.pdf','https://mapcarta.com/N7157697984'],
    coordinateNote:'The numeric coordinates printed on the county overview are inconsistent with its address and campground layout. This marker references the named campground on County Road GI.'
  },{
    ...paid,id:'wi-veterans-memorial-campground-lacrosse-v23124',name:'Veterans Memorial Campground',
    owner:'La Crosse County',ownerLevel:'County',county:'La Crosse',nearestTown:'West Salem',lat:43.891232,lng:-91.116408,
    subtype:'county tent and RV campground',
    description:'Developed campground along the La Crosse River, with access to the La Crosse River State Trail.',
    access:'N4668 County Road VP, west of West Salem. Reserve through La Crosse County.',
    amenities:'Non-hookup, electric and water/electric sites; toilets, showers and dump station.',
    costDisplay:'Posted 2026 schedule: $23–$38/night plus tax, depending on hookups. Check the county for current rates.',
    season:'April 15–October 15.',
    sourceUrl:county,website:county,officialRulesUrl:county,coordinateSourceUrl:county,
    sources:[county,rates,'https://lacrossecounty.org/docs/default-source/facilities/veterans-parent-map.pdf']
  },{
    ...paid,id:'wi-wonewoc-legion-park-campground-v23124',name:'Wonewoc Legion Park Campground',
    owner:'Village of Wonewoc',ownerLevel:'Municipal',county:'Juneau',nearestTown:'Wonewoc',lat:43.6590003,lng:-90.22,
    subtype:'village campground with electric sites and pool facilities',
    description:'Paid village park campground, separate from the free Baker’s Field trail sites.',
    access:'Pine Street, Wonewoc. The village takes reservations by phone.',
    amenities:'Optional electric service. Pool restrooms and showers are available by request according to the village.',
    costDisplay:'$10/day without electricity; $25/day with electricity.',
    sourceUrl:wonewoc,website:wonewoc,officialRulesUrl:wonewoc,
    coordinateSourceUrl:'https://maps.campendium.com/us/wonewoc-wi/nature/wonewoc-legion-park',
    sources:[wonewoc,'https://www.travelwisconsin.com/stay/campgrounds-rv-parks/wonewoc-legion-park','https://maps.campendium.com/us/wonewoc-wi/nature/wonewoc-legion-park']
  },{
    ...base,id:'wi-wonewoc-bakers-field-bike-trail-camping',name:'Baker’s Field Bike Trail Camping',
    owner:'Village of Wonewoc',ownerLevel:'Municipal',county:'Juneau',nearestTown:'Wonewoc',lat:43.657971,lng:-90.225823,
    layer:'boat-backpack',categoryLabel:'Boat / Backpack',layerLabel:'Boat / Backpack',cost:'Free',
    subtype:'designated bike-in and walk-in tent camping',
    description:'Free primitive trail-side camping in the signed Baker’s Field area on the 400 State Trail.',
    access:'Walk or bike in from the 400 State Trail near Vine Street; follow the camping signs. Do not drive onto the trail.',
    amenities:'Shared fire ring and nearby park restrooms; no hookups at the camping area. Pack out waste.',
    costDisplay:'Free camping per the village. Separate trail rules or passes may apply.',
    userFacingCaution:'Trail access only; not an RV pull-in or a drive-in boondocking stop.',
    locationPrecision:'Designated camping area reference; not an individual tent pad, parking or driving destination.',
    sourceUrl:wonewoc,website:wonewoc,officialRulesUrl:wonewoc,
    coordinateSourceUrl:'https://www.campsite.camp/campsites/baker-s-field-bike-trail-camping/3QVjSWcWxKaFCzMkQgqs',
    sources:[wonewoc,'https://www.travelwisconsin.com/outdoors/biking/bakers-field-recreation-area-and-campground','https://www.campsite.camp/campsites/baker-s-field-bike-trail-camping/3QVjSWcWxKaFCzMkQgqs']
  }];
  for(const row of rows)if(!wi.some(x=>x.id===row.id))wi.push(row);
})();
