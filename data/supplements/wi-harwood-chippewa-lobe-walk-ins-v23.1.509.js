(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const base='https://services.arcgis.com/EeCmkqXss9GYEKIZ/arcgis/rest/services/IAT_Backpack_Campsite/FeatureServer/0/';
  const map='https://www.iceagetrail.org/HikerResourceMap';
  const alerts='https://www.iceagetrail.org/Trail-Alerts';
  const countyRules='https://www.chippewacountywi.gov/337/Forest-Trails';
  const atlas='https://www.iceagetrail.org/wp-content/uploads/Atlas-2023-Chequamegon-National-Forest-Segments.pdf#page=2';
  const forestRules='https://www.fs.usda.gov/r09/chequamegon-nicolet/alerts/forest-order-09-13-25-02-general-occupancy-and-use-restrictions';
  const shared={stateCode:'WI',stateName:'Wisconsin',layer:'boat-backpack',categoryLabel:'Boat / Backpack',
    markerType:'system',nonRoutingReference:true,exactCampsiteLocation:false,subtype:'mapped primitive walk-in campsite',
    legalityStatus:'Mapped Ice Age Trail primitive campsite',currentConditionsUrl:alerts,
    locationPrecision:'Ice Age Trail Alliance campsite point, not a verified exact tent pad or parking location.',
    lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.509'};
  const loop={county:'Taylor',owner:'U.S. Forest Service — Chequamegon-Nicolet National Forest',ownerLevel:'Federal',
    access:'Walk in via the Chippewa Lobe Interpretive Loop off the Jerry Lake Segment. Follow the marked trail. This is not a parking lot or drive-in campsite.',
    userFacingCaution:'Bring water and follow posted restrictions. Check current trail alerts, including the bridge outage if approaching via the separate Lake Eleven Segment.',
    website:map,officialMapUrl:atlas,officialRulesUrl:forestRules};
  const rows=[
    {id:'wi-chippewa-county-forest-harwood-lakes-walk-in',name:'Harwood Lakes Primitive Walk-In Campsite',
      county:'Chippewa',owner:'Chippewa County Forest',ownerLevel:'County',lat:45.21984523,lng:-91.33025297,
      description:'One primitive trailside campsite with a fire ring. Separate from the Picnic Lake and Firth Lake dispersed camping areas.',
      access:'Hike the Harwood Lakes segment on the Ice Age Trail; use authorized trailhead parking. No vehicle access to campsite.',
      userFacingCaution:'Primitive site without drinking water or a toilet. Follow county forest rules and posted restrictions.',
      costDisplay:'Free under county forest rules; no permit required for eligible county forest camping.',
      website:map,officialMapUrl:map,sourceUrl:base+'19',coordinateSourceUrl:base+'19',officialRulesUrl:countyRules,
      sources:[base+'19',countyRules,map,alerts]},
    {...loop,id:'wi-taylor-chippewa-lobe-east-primitive-walk-in',name:'Chippewa Lobe Loop East Primitive Walk-In Campsite',
      lat:45.24828037,lng:-90.50423564,description:'The eastern of two primitive loop campsites shown by the Ice Age Trail Alliance. Its inventory lists a fire pit, benches, a small table and a pit toilet.',
      sourceUrl:base+'23',coordinateSourceUrl:base+'23',sources:[base+'23',atlas,alerts,forestRules]},
    {...loop,id:'wi-taylor-chippewa-lobe-west-primitive-walk-in',name:'Chippewa Lobe Loop West Primitive Walk-In Campsite',
      lat:45.27348365,lng:-90.52639048,description:'The western of two primitive loop campsites shown by the Ice Age Trail Alliance. Its inventory lists benches and a stone fire ring, with no treated drinking water.',
      sourceUrl:base+'143',coordinateSourceUrl:base+'143',sources:[base+'143',atlas,alerts,forestRules]}
  ];
  for(const row of rows)if(!wi.some(x=>x.id===row.id))wi.push({...shared,...row});
})();
