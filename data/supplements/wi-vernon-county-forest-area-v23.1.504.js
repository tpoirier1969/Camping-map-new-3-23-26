(function(){
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI,id='wi-vernon-county-forest-dispersed-permit-area';
  if(!wi||wi.some(row=>row.id===id))return;
  const rules='https://cms8.revize.com/revize/vernoncountywi/Vernon%20County%2015%20year%20Comprehensive%20Land%20Use%20Plan.pdf';
  const gis='https://dnrmaps.wi.gov/arcgis/rest/services/ER_Biotics/ER_Biotics_WGS84_Managed_Lands/MapServer/2/1947';
  wi.push({id,name:'Vernon County Forest Dispersed Camping (Permit Area Guide)',stateCode:'WI',stateName:'Wisconsin',
    county:'Vernon',owner:'Vernon County Land and Water Conservation',ownerLevel:'County',
    lat:43.58728,lng:-91.01123,layer:'boondocking',categoryLabel:'Boondocking / Dispersed',
    markerType:'rule-area',siteGeometryType:'Area / Rule Marker',
    subtype:'county forest dispersed camping by site-specific permit',legalityStatus:'Allowed with site-specific county approval',
    exactCampsiteLocation:false,nonRoutingReference:true,
    description:'Dispersed camping on Vernon County Forest lands is available only with prior approval for a specific spot. This is separate from the developed county campgrounds.',
    access:'Choose a parcel and site with the county. Flood-control breach zones and other areas are excluded. Do not assume vehicle access; obey road and trail closures.',
    permitRequired:'Obtain a site-specific permit from Vernon County Land and Water before camping. The county forest or parks administrator must approve the spot.',
    stayLimit:'Up to 14 days under the permit.',costDisplay:'Confirm any current fee with the county.',
    userFacingCaution:'Do not navigate to this marker; it is neither a campsite nor a verified entrance.',
    locationPrecision:'Interior reference point in DNR-mapped Vernon County Forest, not an approved campsite.',
    coordinateSourceUrl:gis,officialMapUrl:gis,website:rules+'#page=193',sourceUrl:rules+'#page=139',officialRulesUrl:rules+'#page=193',
    sources:[rules+'#page=139',rules+'#page=193',gis],lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.504'});
})();
