(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA.WI;
const district='https://www.fs.usda.gov/sites/nfs/files/r09/chequamegon-nicolet/publication/Hidden%20Lakes%20Trail.pdf#page=1';
const mvum='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1';
const ownership='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0';
const visit='https://www.youtube.com/watch?v=zhVA6_OTE_w';
const rules='https://www.fs.usda.gov/r09/chequamegon-nicolet/alerts/forest-order-09-13-25-02-general-occupancy-and-use-restrictions';
const twoSisters='https://apps.dnr.wi.gov/water/waterDetail.aspx?key=901331';
function patch(id,updates){
 const item=rows.find(x=>x.id===id);
 if(!item)return;
 Object.assign(item,{
   nonRoutingReference:true,exactCampsiteLocation:false,siteGeometryType:'Non-routing camping area reference',
   locationPrecision:'Community-reported point on federal land; exact campsite entrance and turnaround not verified.',
   officialMapUrl:district,officialMvumUrl:mvum,officialRulesUrl:rules,
   lastChecked:'2026-12-20',dataCorrectionVersion:'v23.1.458',
   ...updates
 });
}
patch('wi-cnf-two-sisters-lake-dispersed-v23110',{
 county:'Forest',nearestRoadOrAccess:'East Butternut Road (Forest Road 2140)',
 description:'The district Hidden Lakes Trail map marks dispersed camping in the Two Sisters–McKinley area. The DNR identifies these Two Sisters Lakes as the small Forest County waterbody, not the same-named lake in Oneida County.',
 access:'The reported vicinity is beside the gravel East Butternut Road segment, which the Forest Service Motor Vehicle Use Map lists as open to highway-legal vehicles year-round. Use an established pull-in only after checking signs and current conditions. The final entrance and space to turn a trailer are not verified.',
 userFacingCaution:'Nonrouting area guide. Do not block the main road, lake access, or the trail. Year-round on the vehicle map does not mean plowed or passable.',
 sourceName:'Forest Service Hidden Lakes map, MVUM and ownership layer; Wisconsin DNR lake identity; firsthand visit',
 sourceUrl:district,sources:[district,mvum,ownership,twoSisters,visit,rules]
});
patch('wi-cnf-lone-wolf-lake-site-v23110',{
 county:'Forest',nearestRoadOrAccess:'Forest Road 2179B vicinity; final approach unverified',
 description:'A firsthand visit documents a primitive location by Lone Wolf Lake. The district trail map identifies the lake but does not mark a campsite at the reported point. Forest Service ownership is verified at the point.',
 access:'Forest Road 2179B is the closest road in the official Motor Vehicle Use Map (about 580 feet from the report). It is a native-surface high-clearance road shown as open to highway-legal vehicles year-round. The final lake spur is not verified open to vehicles. Stop where driving is authorized and scout on foot; do not follow a route to the marker.',
 userFacingCaution:'Nonrouting community-reported area. No confirmed drive-to-pad approach, winter passability or trailer turnaround. Do not drive off designated roads.',
 sourceName:'Firsthand visit; Forest Service Hidden Lakes map, MVUM and ownership layer',
 sourceUrl:visit,sources:[visit,district,mvum,ownership,rules]
});
})();
