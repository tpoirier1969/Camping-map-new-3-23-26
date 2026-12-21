(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA.WI;
const id='wi-oconto-perch-lake-dispersed';
if(rows.some(x=>x.id===id))return;
const report='https://thedyrt.com/camping/wisconsin/perch-lake-dispersed';
const mvum='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1';
const ownership='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0';
const rules='https://www.fs.usda.gov/r09/chequamegon-nicolet/alerts/forest-order-09-13-25-02-general-occupancy-and-use-restrictions';
rows.push({
 id,name:'Perch Lake Dispersed Camping (Townsend Area)',stateCode:'WI',stateName:'Wisconsin',county:'Oconto',
 lat:45.2279138,lng:-88.647438,layer:'boondocking',categoryLabel:'Boondocking / Dispersed',
 subtype:'community-reported dispersed camping area near high-clearance roads',markerType:'system',
 exactCampsiteLocation:false,nonRoutingReference:true,owner:'USDA Forest Service',
 costDisplay:'No fee or reservation reported for this dispersed area; obey local postings.',
 description:'A May 2026 camper reports repeat overnight stays and two dispersed spots. The Forest Service ownership layer places the reported point on federal land. This marker identifies the vicinity, not an individual campsite. Do not confuse it with the Perch Lake Trail walk-in campsites in Florence County.',
 access:'The Motor Vehicle Use Map lists nearby FR 2956A and FR 2956AA as open to highway-legal vehicles year-round, but the dirt roads are maintained for high-clearance vehicles, not passenger cars. Road listing does not mean it is plowed or passable. No verified spur to a specific pad, trailer turnaround, or winter access. Scout before bringing a trailer.',
 userFacingCaution:'Use existing durable spots only where locally permitted, not the roadway or a blocked gate. Follow Forest Order 09-13-25-02 and current signs, closures and fire restrictions. The report is not a guarantee of amenities, usable clearance, or campsite availability.',
 locationPrecision:'Community-reported area point on federal land; exact spots unverified.',
 verificationStatus:'community overnight report; federal ownership and nearby MVUM roads checked',
 sourceName:'The Dyrt camper report; USDA Forest Service MVUM, surface ownership and current general occupancy order',
 sourceUrl:report,officialRulesUrl:rules,officialMapUrl:mvum,coordinateSourceUrl:report,
 sources:[report,mvum,ownership,rules],lastChecked:'2026-12-20',dataCorrectionVersion:'v23.1.456'
});
})();
