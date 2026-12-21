(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI,id='wi-racine-sanders-park-campground';
  if(!wi||wi.some(x=>x.id===id))return;
  const county='https://www.racinecounty.gov/departments/public-works-and-development-services/parks-department';
  const source=county+'/camping/sanders-campground',park=county+'/sanders-park-campground';
  const loc='https://maps.campendium.com/us/racine-wi/nature/sanders-park-campground';
  wi.push({id,name:'Sanders Park Campground',stateCode:'WI',stateName:'Wisconsin',
    county:'Racine',nearestTown:'Mount Pleasant',owner:'Racine County',ownerLevel:'County',
    lat:42.674497,lng:-87.845451,layer:'rustic',categoryLabel:'Rustic Campgrounds',siteForm:'campground',
    subtype:'reservable county campground',legalityStatus:'Verified Legal',
    description:'Nineteen individual campsites at Sanders Park. Amenities and hookups vary by site; see the county campsite map when booking.',
    access:'Use the county’s campground directions and assigned campsite. The marker indicates the campground area, not the entrance.',
    amenities:'See the site map for hookups and unit limits. Camping is confined to reserved campground sites, not the rest of the park.',
    exactCampsiteLocation:false,nonRoutingReference:true,locationPrecision:'Campground area only, not a driving destination or individual pad.',
    cost:'Paid',costDisplay:'Paid. Check nightly and reservation fees on Racine County’s booking page.',
    userFacingCaution:'Designated paid campground, not dispersed camping.',
    website:source,sourceUrl:source,officialRulesUrl:source,coordinateSourceUrl:loc,
    sources:[source,park,loc],lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.492'});
})();
