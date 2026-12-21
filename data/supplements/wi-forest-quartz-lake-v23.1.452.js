(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const id='wi-forest-quartz-lake-walk-in';
if(rows.some(x=>x.id===id))return;
rows.push({
 id,name:'Quartz Lake Dispersed Walk-In Site',stateCode:'WI',stateName:'Wisconsin',county:'Forest',
 lat:45.946519,lng:-88.960125,layer:'boat-backpack',categoryLabel:'Boat / Backpack',
 subtype:'short walk-in dispersed tent campsite',markerType:'system',
 exactCampsiteLocation:false,nonRoutingReference:true,
 costDisplay:'Current fee or permit not independently confirmed; follow posted rules.',
 access:'Park only where permitted and walk to the site. Campsite is for tents, not drive-in. Do not camp in the parking area or at the carry-in boat landing. Check the current district motor vehicle map and posted access restrictions before visiting.',
 description:'The Forest Service lists Quartz Lake as a dispersed site. Two 2026 campers describe a short walk from parking to a single lakeside tent site. The nearby public carry-in landing is separate, not a campsite. The pin is a vicinity reference, not a confirmed pad or driving destination.',
 locationPrecision:'Community-reported campsite vicinity on the southwest shore; exact pad not field verified.',
 sourceName:'US Forest Service forest plan; 2026 camper reports; Wisconsin DNR lake access',
 sourceUrl:'https://www.fs.usda.gov/media/244229#page=2',
 officialMapUrl:'https://www.fs.usda.gov/sites/nfs/files/r09/chequamegon-nicolet/publication/2024_MVUM_EagleRiverFlorence.pdf#page=1',
 coordinateSourceUrl:'https://thedyrt.com/camping/wisconsin/quartz-lake',
 sources:['https://www.fs.usda.gov/media/244229#page=2','https://thedyrt.com/camping/wisconsin/quartz-lake','https://apps.dnr.wi.gov/water/waterDetail.aspx?wbic=591000'],
 verificationStatus:'agency-listed; community-reported walk-in access',lastChecked:'2026-12-20',dataCorrectionVersion:'v23.1.452'
});
})();
