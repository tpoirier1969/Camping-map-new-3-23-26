(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI,id='wi-bayfield-county-forest-dispersed-area';
  if(!wi||wi.some(row=>row.id===id))return;
  const rules='https://www.bayfieldcounty.wi.gov/DocumentCenter/View/11704/Chapter-700-900-Final-20210325';
  const access='https://www.bayfieldcounty.wi.gov/236/Access-Management';
  const gis='https://dnrmaps.wi.gov/arcgis/rest/services/LF_DML/LF_DNR_PUBLIC_LAND_WTM_Ext/MapServer/0/1681';
  wi.push({id,name:'Bayfield County Forest Dispersed Camping (Area Guide)',stateCode:'WI',stateName:'Wisconsin',
    county:'Bayfield',owner:'Bayfield County Forestry & Parks',ownerLevel:'County',
    lat:46.46386,lng:-91.47603,layer:'boondocking',categoryLabel:'Boondocking / Dispersed',
    markerType:'rule-area',siteGeometryType:'Area / Rule Marker',
    subtype:'county forest dispersed camping area guide',legalityStatus:'Verified Legal',
    exactCampsiteLocation:false,nonRoutingReference:true,
    description:'Dispersed camping is allowed on eligible Bayfield County Forest parcels. The county manages forest roads for different kinds of use; check the access map and current signs before choosing a location.',
    access:'Use only routes designated for your vehicle. No overnight camping on forest or town roads, access trails, in picnic areas or at boat landings. Do not pass gates or block roads or trails.',
    permitRequired:'Ordinary dispersed camping generally does not require a permit. County rules require one for groups over 20.',
    stayLimit:'Up to 14 days at one site. If relocating within the forest afterward, move at least one mile unless directed otherwise by the county.',
    cost:'Free for ordinary dispersed camping',costDisplay:'Free for ordinary dispersed camping. Check group permit terms separately.',
    userFacingCaution:'Use county ownership and access maps. The marker does not identify an approved drive-in site, trailhead or parking location.',
    locationPrecision:'Approximate interior point in a DNR-mapped Bayfield County Forest parcel, not a campsite or route.',
    coordinateSourceUrl:gis,officialMapUrl:access,website:rules+'#page=49',sourceUrl:rules+'#page=49',officialRulesUrl:rules+'#page=50',
    sources:[rules+'#page=49',rules+'#page=50',access,gis],lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.493'});
})();
