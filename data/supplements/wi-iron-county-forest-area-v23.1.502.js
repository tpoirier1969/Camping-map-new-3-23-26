(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI,id='wi-iron-county-forest-dispersed-area';
  if(!wi||wi.some(row=>row.id===id))return;
  const rules='https://www.co.iron.wi.gov/DocumentCenter/View/605/ICF-15-Year-Comprehensive-Land-Use-Plan-FINAL?bidId=#page=179';
  const faq='https://www.co.iron.wi.gov/m/FAQ';
  const registration='https://www.co.iron.wi.gov/FormCenter/Forestry-Parks-5/Register-For-Your-Campsite-Today-46';
  const countyMap='https://www.co.iron.wi.gov/242/GIS-Office';
  const gis='https://dnrmaps.wi.gov/arcgis/rest/services/ER_Biotics/ER_Biotics_WGS84_Managed_Lands/MapServer/2/1932';
  wi.push({id,name:'Iron County Forest Dispersed Camping (Area Guide)',stateCode:'WI',stateName:'Wisconsin',
    county:'Iron',owner:'Iron County Forestry & Parks',ownerLevel:'County',
    lat:46.42,lng:-90.45,layer:'boondocking',categoryLabel:'Boondocking / Dispersed',
    markerType:'rule-area',siteGeometryType:'Area / Rule Marker',
    subtype:'county forest dispersed camping area guide',legalityStatus:'Verified Legal',
    exactCampsiteLocation:false,nonRoutingReference:true,
    description:'Free dispersed camping is allowed on eligible Iron County Forest parcels. This is a guide to the forest, not a designated pad or a verified drive-in location.',
    access:'Confirm county ownership, legal motor access and posted conditions before choosing a spot. Do not camp at boat landings or obstruct shared waterfall access or viewpoints, except at designated campsites.',
    permitRequired:'The land-use plan says no permit is needed outside developed campgrounds. The county asks campers to submit its safety registration form, which includes remote forest camping and is not a reservation.',
    stayLimit:'Up to 14 days at the same site.',cost:'Free',costDisplay:'Free for ordinary dispersed camping.',
    userFacingCaution:'Do not navigate to this marker. Use the county map and current signs; it does not verify parking, road or trailer access.',
    locationPrecision:'Interior point in DNR-mapped Iron County Forest, not a campsite or access point.',
    coordinateSourceUrl:gis,officialMapUrl:countyMap,website:registration,sourceUrl:faq,officialRulesUrl:rules,
    sources:[faq,rules,registration,countyMap,gis],lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.502'});
})();
