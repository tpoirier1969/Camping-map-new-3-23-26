(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI,id='wi-forest-county-forest-dispersed-area';
  if(!wi||wi.some(row=>row.id===id))return;
  const forestry='https://forestcountywi.com/forestry';
  const rules='https://img1.wsimg.com/blobby/go/7560698e-6cf5-477b-8b69-ac3415833764/downloads/15%20Year%20Plan%202021-2035.pdf?ver=1629743308437#page=160';
  const gis='https://dnrmaps.wi.gov/arcgis/rest/services/ER_Biotics/ER_Biotics_WGS84_Managed_Lands/MapServer/2/1931';
  wi.push({id,name:'Forest County Forest Dispersed Camping (Area Guide)',stateCode:'WI',stateName:'Wisconsin',
    county:'Forest',owner:'Forest County Forestry and Recreation Department',ownerLevel:'County',
    lat:45.60269,lng:-88.81020,layer:'boondocking',categoryLabel:'Boondocking / Dispersed',
    markerType:'rule-area',siteGeometryType:'Area / Rule Marker',
    subtype:'county forest dispersed camping area guide',legalityStatus:'Verified Legal',
    exactCampsiteLocation:false,nonRoutingReference:true,
    description:'The county plan allows free dispersed camping on eligible Forest County Forest parcels. This is not a designated campground or a verified drive-in site.',
    access:'Confirm county ownership and posted road conditions. No cross-country motor travel. Do not assume that a logging road is open to public vehicles or suitable for a trailer.',
    permitRequired:'No permit required for dispersed camping under section 930.4 of the county plan.',
    stayLimit:'Up to 14 consecutive days at a campsite.',cost:'Free',costDisplay:'Free dispersed camping.',
    userFacingCaution:'Do not navigate to this marker. Use the county-land map and posted rules to choose a legal site.',
    locationPrecision:'Interior reference point in DNR-mapped county forest land; not a campsite or access point.',
    coordinateSourceUrl:gis,officialMapUrl:gis,website:forestry,sourceUrl:rules,officialRulesUrl:rules,
    sources:[forestry,rules,gis],lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.503'});
})();
