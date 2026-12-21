(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;if(!wi)return;
  const common={stateCode:'WI',stateName:'Wisconsin',ownerLevel:'County',siteForm:'campground',
    legalityStatus:'Verified Legal',cost:'Paid',nonRoutingReference:true,exactCampsiteLocation:false,
    locationPrecision:'Park area only; use the operator instructions for the campground entrance and site.',
    lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.491'};
  const dodge='https://www.co.dodge.wi.gov/lrp-parks';
  const racine='https://www.racinecounty.gov/departments/public-works-and-development-services/parks-department';
  const rows=[
    {...common,id:'wi-dodge-astico-campground',name:'Astico Park Campground',county:'Dodge',nearestTown:'Columbus',
      owner:'Dodge County',lat:43.325628,lng:-88.956149,layer:'modern',categoryLabel:'Modern Campgrounds',
      subtype:'developed county campground',description:'County camping at Astico Park on the Crawfish River’s Danville Mill Pond.',
      access:'Use the Dodge County park map and the booked site’s approach.',
      amenities:'Canoe/kayak launch, campground facilities and dump station.',
      costDisplay:'Paid campsite; use the county reservations link for availability, prices and utilities.',
      sourceUrl:dodge+'/astico-park',coordinateSourceUrl:dodge+'/astico-park',
      sources:[dodge+'/astico-park']},
    {...common,id:'wi-dodge-harnischfeger-campground',name:'Harnischfeger Park Campground',county:'Dodge',nearestTown:'Ixonia',
      owner:'Dodge County',lat:43.210988,lng:-88.546100,layer:'modern',categoryLabel:'Modern Campgrounds',
      subtype:'developed county campground with a separate group site',description:'Eight electric campsites with water hookups and one non-electric group site.',
      access:'Use the county park map and the instructions for the selected site.',
      amenities:'Electric and water hookups at the standard sites, canoe/kayak launch and dump station.',
      costDisplay:'Paid campsite; verify current prices and booking dates with Dodge County.',
      sourceUrl:dodge+'/harnischfeger-park',coordinateSourceUrl:dodge+'/harnischfeger-park',
      sources:[dodge+'/harnischfeger-park']},
    {...common,id:'wi-racine-wadewitz-group-camping',name:'Wadewitz Nature Camp (Nonprofit Groups Only)',county:'Racine',nearestTown:'Waterford',
      owner:'Racine County',lat:42.75221,lng:-88.23627,layer:'boat-backpack',categoryLabel:'Boat / Backpack Camping',
      subtype:'restricted hike-in primitive group camping',
      description:'Primitive group camping is available only to eligible 501(c)(3) nonprofits by reservation, not individual campers or the general public.',
      access:'Buena Park Road approach. Park at the signed lot and walk to the assigned camp; this is not an RV or drive-in camping destination.',
      amenities:'Primitive group sites; site and shelter types vary. Check the county’s reservation terms.',
      costDisplay:'Paid group reservation; rates, fees and eligibility are set by Racine County.',
      userFacingCaution:'Nonprofit eligibility required. Public day-use access does not grant overnight camping.',
      sourceUrl:racine+'/camping/wadewitz-group-camping',coordinateSourceUrl:'https://mapcarta.com/W508243013',
      sources:[racine+'/camping/wadewitz-group-camping',racine+'/w-r-wadewitz-nature-park','https://mapcarta.com/W508243013']}
  ];
  for(const row of rows)if(!wi.some(x=>x.id===row.id))wi.push({...row,website:row.sourceUrl,officialRulesUrl:row.sourceUrl});
})();
