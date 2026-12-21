(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA.WI;
const id='wi-forest-scott-lake-walk-in';
if(rows.some(x=>x.id===id))return;
rows.push({
 id,name:'Scott Lake Dispersed Walk-In Site',stateCode:'WI',stateName:'Wisconsin',county:'Forest',
 lat:45.773189,lng:-89.014739,layer:'boat-backpack',categoryLabel:'Boat / Backpack',
 subtype:'short walk-in dispersed tent campsite',markerType:'system',exactCampsiteLocation:false,nonRoutingReference:true,
 costDisplay:'Current fee or permit not independently confirmed; follow posted rules.',
 access:'Scott Lake Road is Forest Road 2183. The Wisconsin DNR describes trail access from parking; the Shelp Lake boardwalk is across the road and is not a campsite. Use only the permitted trail and follow current Forest Service postings. No confirmed drive-in campsite or overnight parking.',
 description:'The Forest Service plan lists Scott Lake as a dispersed site, and independent 2025 and 2026 reports describe the same lakeside camping vicinity. The more detailed report specifies a short walk from parking. The map pin is a vicinity reference, not a surveyed tent pad.',
 locationPrecision:'Community-reported area reference; exact pad and current vehicle rules not established.',
 sourceName:'US Forest Service forest plan; visitor reports; Wisconsin DNR Scott and Shelp Lake access',
 sourceUrl:'https://www.fs.usda.gov/media/244229#page=2',
 officialMapUrl:'https://dnr.wisconsin.gov/topic/statenaturalareas/ScottLakeandShelpLake',
 coordinateSourceUrl:'https://thedyrt.com/camping/wisconsin/scott-lake-dispersed',
 sources:['https://www.fs.usda.gov/media/244229#page=2','https://thedyrt.com/camping/wisconsin/scott-lake-dispersed','https://dnr.wisconsin.gov/topic/statenaturalareas/ScottLakeandShelpLake'],
 verificationStatus:'agency-listed; community-reported walk-in access',lastChecked:'2026-12-20',dataCorrectionVersion:'v23.1.453'
});
})();
