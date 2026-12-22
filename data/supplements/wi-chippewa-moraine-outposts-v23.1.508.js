(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const camping='https://dnr.wisconsin.gov/topic/parks/chipmoraine/recreation/camping';
  const maps='https://dnr.wisconsin.gov/topic/parks/chipmoraine/maps';
  const conditions='https://dnr.wisconsin.gov/topic/parks/chipmoraine/conditions';
  const iat='https://services.arcgis.com/EeCmkqXss9GYEKIZ/arcgis/rest/services/IAT_Backpack_Campsite/FeatureServer/0/';
  const lake='https://apps.dnr.wi.gov/lakes/lakepages/LakeDetail.aspx?page=boating&wbic=2172600';
  const shared={stateCode:'WI',stateName:'Wisconsin',county:'Chippewa',nearestTown:'New Auburn',
    owner:'Wisconsin DNR — Chippewa Moraine State Recreation Area',ownerLevel:'State',
    layer:'boat-backpack',categoryLabel:'Boat / Backpack',markerType:'system',nonRoutingReference:true,
    exactCampsiteLocation:false,legalityStatus:'Designated reservable primitive outpost campsite',
    costDisplay:'Paid campsite; reserve before setting up. Check current reservation rates.',
    amenities:'Fire ring and open-air toilet; carry in drinking water and carry out trash.',
    userFacingCaution:'Reserve before camping. This marker will not route to a campsite or a tent pad.',
    website:camping,sourceUrl:camping,officialMapUrl:maps,currentConditionsUrl:conditions,
    lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.508'};
  const rows=[
    {id:'wi-chippewa-moraine-north-shattuck-outpost',name:'North Shattuck Lake Walk-In Outpost Campsite',
      lat:45.22411,lng:-91.41797,subtype:'reservable primitive walk-in campsite',
      description:'A single designated primitive outpost near North Shattuck Lake, separate from the boat landing.',
      access:'Hike from the David R. Obey Ice Age Interpretive Center and follow posted campsite signs. Not vehicle-access camping.',
      locationPrecision:'Ice Age Trail Alliance campsite marker, not a verified exact tent pad.',
      coordinateSourceUrl:iat+'128',sources:[camping,maps,iat+'128',conditions]},
    {id:'wi-chippewa-moraine-fisher-lake-outpost',name:'Fisher Lake Walk-In Outpost Campsite',
      lat:45.22467,lng:-91.40463,subtype:'reservable primitive walk-in campsite',
      description:'A single designated primitive outpost near Fisher Lake in Chippewa Moraine State Recreation Area.',
      access:'Hike from the David R. Obey Ice Age Interpretive Center and follow posted campsite signs. Not vehicle-access camping.',
      locationPrecision:'Ice Age Trail Alliance campsite marker, not a verified exact tent pad.',
      coordinateSourceUrl:iat+'129',sources:[camping,maps,iat+'129',conditions]},
    {id:'wi-chippewa-moraine-town-line-lake-canoe-outpost',name:'Town Line Lake Canoe-In Outpost (Area Guide)',
      lat:45.2144467,lng:-91.3656992,subtype:'reservable primitive canoe-in campsite',
      description:'One designated canoe-in outpost on Town Line Lake. The marker references public lake access only; the landing is not a campsite.',
      access:'Use the posted public lake access, a short portage and a canoe. Follow DNR directions for the reserved site; do not camp at the parking area, landing or outside the designated outpost.',
      locationPrecision:'DNR public lake-access reference; exact campsite location unverified.',
      coordinateSourceUrl:lake,sources:[camping,maps,lake,conditions]}
  ];
  for(const row of rows)if(!wi.some(x=>x.id===row.id))wi.push({...shared,...row});
})();
