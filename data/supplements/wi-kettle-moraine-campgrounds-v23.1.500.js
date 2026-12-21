(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const parks='https://dnr.wisconsin.gov/topic/parks/';
  const rows=[
    {id:'wi-kettle-moraine-mauthe-lake',name:'Mauthe Lake Campground — Kettle Moraine Northern Unit',park:'kmn',county:'Fond du Lac',nearestTown:'Campbellsport',lat:43.603154,lng:-88.175310,
      description:'135 reservable campsites, including 51 with electricity. Normally open year-round. DNR plans construction closure starting September 6, 2027 through spring 2028; check current conditions before booking.',
      access:'N1490 County Road GGG. Approximate campground reference only; follow the DNR campground map. Conditions: https://dnr.wisconsin.gov/topic/parks/kmn/conditions'},
    {id:'wi-kettle-moraine-long-lake',name:'Long Lake Campground — Kettle Moraine Northern Unit',park:'kmn',county:'Fond du Lac',nearestTown:'Cascade',lat:43.662001,lng:-88.165001,
      description:'200 reservable campsites with showers and toilets. Normally open from the first weekend in May through mid-October. DNR plans construction closure starting September 6, 2027 through spring 2028; confirm dates before booking.',
      access:'N3450 Division Road. Approximate campground reference only; follow the DNR campground map. Conditions: https://dnr.wisconsin.gov/topic/parks/kmn/conditions'},
    {id:'wi-kettle-moraine-ottawa-lake',name:'Ottawa Lake Campground — Kettle Moraine Southern Unit',park:'kms',county:'Waukesha',nearestTown:'Dousman',lat:42.938850,lng:-88.476540,
      description:'100 reservable campsites, including 65 electrical sites, plus nearby walk-in camping. Open year-round with limited winter plowing and reduced services.',
      access:'County Road ZZ. Approximate campground reference only; use the DNR map for your reserved loop.'}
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
      verificationStatus:'verified-public-overnight-operator',lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.500',...row});
  }
})();

