(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA.WI;
const id='wi-oconto-lincoln-lake-dispersed';
if(rows.some(x=>x.id===id))return;
const report='https://thedyrt.com/camping/wisconsin/lincoln-lake-wi';
const mvum='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1';
const ownership='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0';
const rules='https://www.fs.usda.gov/r09/chequamegon-nicolet/alerts/forest-order-09-13-25-02-general-occupancy-and-use-restrictions';
const lake='https://apps.dnr.wi.gov/lakes/lakepages/LakeDetail.aspx?wbic=422900';
rows.push({
 id,name:'Lincoln Lake Dispersed Camping (Townsend Area)',stateCode:'WI',stateName:'Wisconsin',county:'Oconto',
 lat:45.3499388,lng:-88.5433824,layer:'boondocking',categoryLabel:'Boondocking / Dispersed',
 subtype:'community-reported dispersed camping area near high-clearance road',markerType:'system',
 exactCampsiteLocation:false,nonRoutingReference:true,owner:'USDA Forest Service',
 costDisplay:'No fee or reservation reported; follow current postings.',
 description:'A May 2026 visitor describes a basic lakeside camping spot with a fire pit. The reported area is on Forest Service land. The DNR lists panfish and largemouth bass in this 12-acre lake; this marker is not a boat launch or a surveyed campsite.',
 access:'The reported point is near Forest Road 2341B. The Motor Vehicle Use Map lists that road as open year-round to highway-legal vehicles, but it is maintained for high-clearance vehicles, not passenger cars. Campsite spur, parking room, turnaround and winter passability were not verified. Scout on foot before taking a trailer.',
 userFacingCaution:'Use only an existing durable spot where camping is allowed. Do not block access. Check current Forest Service orders, postings and fire rules.',
 locationPrecision:'Community-reported area point, not a surveyed pad or a routing destination.',
 verificationStatus:'community-reported site; federal ownership and adjacent MVUM road checked',
 sourceName:'Community visitor report; USDA Forest Service road and ownership layers; Wisconsin DNR lake facts',
 sourceUrl:report,officialRulesUrl:rules,officialMapUrl:mvum,coordinateSourceUrl:report,
 sources:[report,mvum,ownership,rules,lake],lastChecked:'2026-12-20',dataCorrectionVersion:'v23.1.457'
});
})();
