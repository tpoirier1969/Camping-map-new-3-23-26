(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI,id='wi-ashland-county-forest-dispersed-area';
  if(!wi||wi.some(row=>row.id===id))return;
  const rules='https://ashlandcountywi.gov/vertical/sites/%7B215E4EAC-21AA-4D0B-8377-85A847C0D0ED%7D/uploads/Ordinance.pdf#page=3';
  const forestry='https://ashlandcountywi.gov/forestry_recreation';
  const gis='https://dnrmaps.wi.gov/arcgis/rest/services/ER_Biotics/ER_Biotics_WGS84_Managed_Lands/MapServer/2/1922';
  wi.push({id,name:'Ashland County Forest Dispersed Camping (Area Guide)',stateCode:'WI',stateName:'Wisconsin',
    county:'Ashland',owner:'Ashland County Forestry & Recreation',ownerLevel:'County',
    lat:46.15419,lng:-90.32438,layer:'boondocking',categoryLabel:'Boondocking / Dispersed',
    markerType:'rule-area',siteGeometryType:'Area / Rule Marker',subtype:'county forest dispersed camping',
    legalityStatus:'Allowed on eligible Ashland County Forest land',exactCampsiteLocation:false,nonRoutingReference:true,
    description:'Free dispersed camping on eligible county forest land, up to 14 consecutive days, with no more than six people per camping unit. No camping on active timber sales or where it blocks roads, trails or boat landings.',
    access:'The camping rule lists vehicles and trailers as shelters, but the adjacent forest motor-vehicle rule generally limits motorized use on county forest land to eligible ATVs/UTVs on existing roads. Do not assume a car or trailer can reach any particular spot. Use a lawful approach and obey closures.',
    permitRequired:'No county camping permit required for ordinary dispersed camping under the county forest plan.',
    stayLimit:'14 consecutive days, then leave the county forest.',costDisplay:'Free.',
    userFacingCaution:'Area guide only. Do not navigate to this marker; it is not a verified campsite, parking spot or entrance.',
    locationPrecision:'Interior reference in DNR-mapped Ashland County Forest.',coordinateSourceUrl:gis,officialMapUrl:gis,
    website:forestry,sourceUrl:rules,officialRulesUrl:rules,sources:[rules,forestry,gis],lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.505'});
})();
