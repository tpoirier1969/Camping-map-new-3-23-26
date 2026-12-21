(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const dnr='https://dnr.wisconsin.gov/topic/parks/';
  const calumet='https://www.reservecalumet.org/parks/camping/calumet_county_park/';
  const adams='https://www.adamscountyparks.com/parks/camping/castle_rock_county_park/';
  const sites=[
    {id:'wi-calumet-county-park-campground',name:'Calumet County Park Campground',county:'Calumet',nearestTown:'Hilbert',
      owner:'Calumet County Parks',ownerLevel:'County',layer:'modern',lat:44.107395,lng:-88.325792,
      sourceUrl:calumet,reservationUrl:calumet,website:'https://www.calumetcounty.org/650/Calumet-County-Park',
      officialMapUrl:calumet,nonRoutingReference:true,locationPrecision:'Park reference; use the county directions for the campground.',
      description:'Developed lakeshore camping with electric and non-electric sites; some sites also have water hookups. The county lists camping year-round with limited winter availability.',
      access:'N6150 County Road EE. The reservation page links the campground map and official driving directions.',
      userFacingCaution:'North and west sections have partial construction closures into May or June 2027. Check availability and closure dates on the county reservation page.'},
    {id:'wi-adams-castle-rock-county-park-campground',name:'Adams County Castle Rock Park Campground',county:'Adams',nearestTown:'Friendship',
      owner:'Adams County Parks',ownerLevel:'County',layer:'modern',lat:43.910556,lng:-89.938222,
      sourceUrl:adams,reservationUrl:adams,website:'https://www.co.adams.wi.us/parks/castle-rock-county-park',
      officialMapUrl:adams,nonRoutingReference:true,locationPrecision:'Park reference; use the county directions for campground access.',
      description:'Paid developed county campground with tent and RV options, electric sites, showers and restrooms. This is the Adams County park on County Road Z, not the Juneau County campground.',
      access:'2397 County Road Z. The county reservation page links its campground map and official directions.'},
    {id:'wi-richard-bong-sra-camping',name:'Richard Bong State Recreation Area Campgrounds',county:'Kenosha',nearestTown:'Kansasville',
      owner:'Wisconsin DNR',ownerLevel:'State',layer:'state',lat:42.6340,lng:-88.1272,
      sourceUrl:dnr+'richardbong/recreation/camping',officialMapUrl:dnr+'richardbong/recreation/camping',
      website:dnr+'richardbong/info',reservationUrl:'https://wisconsin.goingtocamp.com/',
      description:'Sunrise and Sunset family campgrounds have electric and non-electric sites. DNR also lists separate group camping and an accessible cabin. The agency page links both campground maps.',
      access:'26313 Burlington Road. Pin uses DNR directions to the park, not a specific loop or site. Reservations are required.',
      locationPrecision:'DNR park directions point, not an individual campground loop or campsite.',
      userFacingCaution:'Paid camping; a state park vehicle admission sticker is also required.'},
    {id:'wi-yellowstone-lake-state-park-camping',name:'Yellowstone Lake State Park Campgrounds',county:'Lafayette',nearestTown:'Blanchardville',
      owner:'Wisconsin DNR',ownerLevel:'State',layer:'state',lat:42.7710,lng:-89.9857,
      sourceUrl:dnr+'yellowstone/recreation/camping',officialMapUrl:dnr+'yellowstone/recreation/camping',
      website:dnr+'yellowstone/info',reservationUrl:'https://wisconsin.goingtocamp.com/',
      description:'128 family campsites, including 38 with electric hookups, and five reservable tent-only group sites. DNR links the campground map.',
      access:'8495 Lake Road. Pin uses DNR directions to the park; check the campground map for your reserved loop.',
      locationPrecision:'DNR park directions point, not an individual campsite.',
      userFacingCaution:'Paid camping; a state park vehicle admission sticker is also required.'}
  ];
  for(const site of sites){
    if(wi.some(r=>r.id===site.id||r.name===site.name))continue;
    wi.push({stateCode:'WI',stateName:'Wisconsin',categoryLabel:site.layer==='state'?'State Campground':'Modern Campground',
      subtype:'paid developed public campground',exactCampsiteLocation:false,costDisplay:'Paid camping; check current reservation rates.',
      markerType:'campground',sourceName:'Official park operator and campground reservation information',
      verificationStatus:'verified-public-overnight-operator',lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.496',...site});
  }
})();
