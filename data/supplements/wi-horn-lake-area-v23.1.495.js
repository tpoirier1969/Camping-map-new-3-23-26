(function(){
  'use strict';
  const row=window.CAMPING_STATE_DATA?.WI?.find(r=>r.id==='wi-v23123-horn-lake-community-cluster');
  if(!row)return;
  const reports='https://thedyrt.com/camping/wisconsin/horn-lake-camping';
  const rules='https://www.co.lincoln.wi.us/media/91271#page=5';
  const launch='https://www.co.lincoln.wi.us/departments/forestry-land-and-parks/explore-visit/county-forest-boat-launches/';
  const roads='https://www.co.lincoln.wi.us/media/63051#page=5';
  const land='https://dnrmaps.wi.gov/arcgis/rest/services/LF_DML/LF_DNR_PUBLIC_LAND_WTM_Ext/MapServer/0/1692';
  Object.assign(row,{name:'Horn Lake County Forest Dispersed Camping (Area Guide)', layer:'boondocking',
    pending:false, categoryLabel:'Boondocking / Dispersed', layerLabel:'Boondocking / Dispersed',
    subtype:'free county forest dispersed area with community reports',markerType:'rule-area',
    siteGeometryType:'Area / Rule-Area Record',exactCampsiteLocation:false,nonRoutingReference:true,
    owner:'Lincoln County Forest',ownerLevel:'County',rawCategory:'nonrouting county-forest dispersed camping area',
    legalityStatus:'Dispersed camping on eligible county forest land; pad and access unverified',
    verificationStatus:'county-rule-and-land-plus-community-stays-no-exact-pad',
    description:'Independent visitors report camping near the shore of this Lincoln County Horn Lake. The county lists a public gravel boat launch here, not a campground. Free camping is allowed only on eligible county forest land outside developed facilities and at lawful sites.',
    access:'Horn Lake Road is listed as a certified county forest road; this does not verify the final spur, a parking space or a suitable drive-in campsite. Follow current postings and do not camp in, park across or block the boat launch, parking area, road or turnaround.',
    amenities:'No campsite amenities verified.',
    stayLimit:'Up to 14 days total per calendar year under county forest dispersed rules.',
    costDisplay:'Free on eligible undeveloped county forest land.',
    locationPrecision:'Community reference within the state-mapped Lincoln County Forest unit, not an exact campsite or driving destination.',
    userFacingCaution:'Area guide only. The campsite footprint, parking separation, final approach and current road condition are not verified. Check legal access and public land boundaries on arrival.',
    website:rules,sourceUrl:reports,officialRulesUrl:rules,officialMapUrl:launch,coordinateSourceUrl:land,
    sourceName:'Independent camper accounts; Lincoln County Code §16.07, road register and launch list; Wisconsin DNR county forest geometry',
    sources:[reports,rules,launch,roads,land],communityReportCount:3,
    communityReportBasis:'Melissa A. (September 2026), Justine I. (October 2025) and Charles N. (October 2024) report stays in this lakefront camping area. Duplicate listing not double counted.',
    lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.495'});
})();
