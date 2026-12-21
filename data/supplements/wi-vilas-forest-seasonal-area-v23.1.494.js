(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI,id='wi-vilas-county-forest-seasonal-dispersed-area';
  if(!wi||wi.some(row=>row.id===id))return;
  const base='https://cms9files.revize.com/vilascounty/Forestry%20and%20Land/';
  const plan=base+'900%20-%20Recreation%20Parks%20Facilities%20and%20Trails.pdf#page=12';
  const rules=base+'1000%20-%20Appendix.pdf#page=30';
  const map='https://maps.vilascountywi.gov/webdocs/recmaps/forest/forest_brochure.pdf';
  const gis='https://dnrmaps.wi.gov/arcgis/rest/services/LF_DML/LF_DNR_PUBLIC_LAND_WTM_Ext/MapServer/0/1704';
  const contact='https://www.vilascountyrec.com/contact';
  wi.push({id,name:'Vilas County Forest Seasonal Permit Camping (Area Guide)',stateCode:'WI',stateName:'Wisconsin',
    county:'Vilas',owner:'Vilas County Forestry, Recreation & Land',ownerLevel:'County',
    lat:46.04101,lng:-89.25034,layer:'boondocking',categoryLabel:'Boondocking / Dispersed',
    markerType:'rule-area',siteGeometryType:'Area / Rule Marker',subtype:'seasonal dispersed camping by individual approval',
    legalityStatus:'Conditional — site-specific permit required',exactCampsiteLocation:false,nonRoutingReference:true,
    description:'The county forest plan allows individually approved dispersed camping during gun-deer seasons only. This is not walk-up camping. Confirm the current season and site eligibility with County Forestry before planning a stay.',
    access:'Provide a detailed location to Forestry. The county requires permitted sites to be at least one mile from developed parks and recreation facilities and accessible for county inspection. That requirement does not make any forest road open to public motor traffic. Use only legal, open routes.',
    permitRequired:'Get a site-specific permit from Vilas County Forestry, Recreation & Land and pay the required fee before camping. Fire danger, forestry work, closures or local site limits may prevent a permit from being issued.',
    cost:'Paid permit',costDisplay:'Fee required. Confirm the rate and exact permit conditions with the county.',
    userFacingCaution:'No exact campsite, parking place or drive-in access verified. Camp only where and when your written permit allows.',
    locationPrecision:'Reference point inside one DNR-mapped county forest parcel; not a campsite, road or approved location.',
    coordinateSourceUrl:gis,officialMapUrl:map,website:contact,sourceUrl:plan,officialRulesUrl:rules,
    sources:[plan,rules,map,gis,contact],lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.494'});
})();
