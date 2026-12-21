(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const common={stateCode:'WI',stateName:'Wisconsin',siteForm:'campground',cost:'Paid',
    legalityStatus:'Verified Legal',exactCampsiteLocation:false,nonRoutingReference:true,
    lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.486'};
  const pier='https://parkscommission.co.richland.wi.us/county-parks/pier-natural-bridge-park/';
  const pine='https://mccoy.armymwr.com/programs/pine-view-campground';
  const pineMap='https://mccoy.armymwr.com/application/files/7714/9335/7668/mccoy_PVC_map.pdf';
  const pineCoord='https://maps.campendium.com/us/sparta-wi/camping-rv/pine-view-campground-sparta';
  const rows=[
    {...common,id:'wi-pier-natural-bridge-park-campground-v23124',name:'Pier Natural Bridge Park Campground',
      county:'Richland',nearestTown:'Rockbridge',owner:'Richland County',ownerLevel:'County',
      lat:43.446745,lng:-90.363949,layer:'rustic',categoryLabel:'Rustic Campgrounds',
      subtype:'county campground',description:'Six first-come campsites in the county park along the Pine River.',
      access:'On Wisconsin Highway 80 in Rockbridge. Use the county park map rather than this approximate park marker.',
      locationPrecision:'Park reference from the county park map; not the entrance or a campsite.',
      amenities:'Pit toilets, picnic facilities and shelters. Hookups and RV size limits not confirmed.',
      costDisplay:'Paid camping permit. The county directs campers to the neighboring Natural Bridge Store; confirm the fee and permit availability before travel.',
      userFacingCaution:'Paid first-come campground, not boondocking.',
      sourceUrl:pier,officialMapUrl:pier,coordinateSourceUrl:pier,sources:[pier]},
    {...common,id:'wi-fort-mccoy-pine-view-campground-v23124',name:'Pine View Campground (Fort McCoy)',
      county:'Monroe',nearestTown:'Sparta',owner:'U.S. Army Fort McCoy MWR',ownerLevel:'Federal',
      lat:44.029704,lng:-90.704147,layer:'modern',categoryLabel:'Modern Campgrounds',
      subtype:'publicly accessible developed federal campground',
      description:'Army-operated campground open to the public, with non-electric tent sites, RV hookups and rental lodging.',
      access:'Use the signed Pine View Campground approach from Wisconsin Highway 21. Follow the operator’s directions, not directions to the Fort McCoy main gate.',
      locationPrecision:'Campground area reference, not a gate, approach or individual site.',
      amenities:'Flush toilets, hot showers, laundry and non-electric through full-hookup sites.',
      costDisplay:'Paid. Operator lists public non-electric sites at $35 Sun–Thu and $45 Fri–Sat; confirm rates, booking and access for your dates.',
      userFacingCaution:'Developed public-access campground, not dispersed camping. Check operator notices before travel.',
      sourceUrl:pine,officialMapUrl:pineMap,coordinateSourceUrl:pineCoord,sources:[pine,pineMap,pineCoord]}
  ];
  for(const row of rows)if(!wi.some(x=>x.id===row.id))wi.push({...row,website:row.sourceUrl,officialRulesUrl:row.sourceUrl});
})();
