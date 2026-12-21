(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;if(!wi)return;
  const common={stateCode:'WI',stateName:'Wisconsin',layer:'modern',categoryLabel:'Modern Campgrounds',siteForm:'campground',
    legalityStatus:'Verified Legal',cost:'Paid',nonRoutingReference:true,exactCampsiteLocation:false,
    locationPrecision:'Campground area only. Use the operator map for the entrance and assigned campsite.',
    lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.490'};
  const ledge='https://www.co.dodge.wi.gov/lrp-parks/ledge-park';
  const ledgeBooking='https://online.premiercampground.com/037531e1f65b4e8bb11b776700a1875e';
  const ledgePos='https://mapcarta.com/N7459347183';
  const muscoda='https://www.muscoda.com/departments-services/parks-and-recreation/';
  const muscodaPos='https://maps.campendium.com/us/muscoda-wi/nature/victora-riverside-park-muscoda-wi';
  const rows=[
    {...common,id:'wi-dodge-ledge-park-campground',name:'Ledge Park Campground',county:'Dodge',nearestTown:'Horicon',
      owner:'Dodge County',ownerLevel:'County',lat:43.46992,lng:-88.58214,
      subtype:'county campground on the upper ledge',description:'Dodge County lists 41 sites in the wooded upper part of Ledge Park.',
      access:'N7403 Park Road, Horicon. Follow the park’s campground approach and the reservation map.',
      amenities:'Restrooms, showers, dump station and playground in the upper park.',
      costDisplay:'Paid; check the county booking site for rates and site details.',
      userFacingCaution:'Resurfacing closure listed for April 15 through May 16, 2027; confirm reopening before travel.',
      sourceUrl:ledge,officialRulesUrl:ledgeBooking,coordinateSourceUrl:ledgePos,sources:[ledge,ledgeBooking,ledgePos]},
    {...common,id:'wi-muscoda-victora-riverside-campground',name:'Victora Riverside Park & Campground',county:'Grant',nearestTown:'Muscoda',
      owner:'Village of Muscoda',ownerLevel:'Village',lat:43.197,lng:-90.439,
      subtype:'municipal riverfront campground with RV and tent areas',
      description:'The village lists electric campsites, a separate full-hookup seasonal section and a primitive tent area along the Lower Wisconsin River.',
      access:'1202 N 4th Street, Muscoda. Follow the village’s park instructions; the guide pin does not point to a launch or a site.',
      amenities:'Bathhouse with pay showers, dump station, playground and boat launch. Check separate boat-launch fees.',
      costDisplay:'Paid camping; see current village instructions for nightly and seasonal rates.',
      userFacingCaution:'Campground tent and RV use is distinct from dispersed river sandbar camping.',
      sourceUrl:muscoda,officialRulesUrl:muscoda,coordinateSourceUrl:muscodaPos,sources:[muscoda,muscodaPos]}
  ];
  for(const row of rows)if(!wi.some(x=>x.id===row.id))wi.push({...row,website:row.sourceUrl});
})();
