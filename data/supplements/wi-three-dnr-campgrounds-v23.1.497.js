(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const parks='https://dnr.wisconsin.gov/topic/parks/';
  const rows=[
    {id:'wi-high-cliff-state-park-camping',name:'High Cliff State Park Campgrounds',park:'highcliff',county:'Calumet',nearestTown:'Sherwood',lat:44.15476,lng:-88.292818,
      description:'Wisconsin DNR lists 112 family campsites, including electric and accessible options, eight group sites, and an accessible cabin. Family and group campground maps are on the DNR camping page.',
      access:'N7630 State Park Road. This is the DNR park reference, not a specific campground gate. Follow the official campground map.'},
    {id:'wi-potawatomi-daisy-field-camping',name:'Potawatomi State Park — Daisy Field Campground',park:'potawatomi',county:'Door',nearestTown:'Sturgeon Bay',lat:44.85565,lng:-87.410613,
      description:'Two family loops have 123 sites, including 40 electric sites and two paved accessible sites. DNR also lists four group sites and an accessible cabin. Check the park conditions for which loops are available.',
      access:'3740 County Highway PD. This is the DNR park reference; check the linked campground map for the assigned loop.'},
    {id:'wi-pike-lake-sunrise-camping',name:'Pike Lake Unit — Sunrise Campground',park:'pikelake',county:'Washington',nearestTown:'Hartford',lat:43.321032,lng:-88.3137,
      description:'Seasonal developed campground with 32 sites, 11 with electricity, generally open early April through the third weekend of October. Separate from the existing backpack-camping guide.',
      access:'3544 Kettle Moraine Road. This is the DNR property reference; follow signs and the campground map to the family campground.'}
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
      verificationStatus:'verified-public-overnight-operator',lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.497',...row});
  }
})();
