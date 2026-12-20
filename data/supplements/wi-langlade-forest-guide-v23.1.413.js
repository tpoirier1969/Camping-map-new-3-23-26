(function(){
'use strict';
const spot=window.CAMPING_STATE_DATA?.WI?.find(r=>r.id==="wi-langlade-county-forest-dispersed-camping-rule-area-v23116");
if(!spot)return;
const camping="https://www.langladeforestryandparks.com/parks/camping/page/camping-in-langlade-county/";
const code="https://www.co.langlade.wi.us/i/f/files/county%20clerk/Ordinances/CODE%20OF%20ORDINANCES-%20Revised%2010-1-2026.pdf#page=153";
const maps="https://www.langladeforestryandparks.com/parks/maps/page/forest-maps/";
const gis="https://dnrmaps.wi.gov/arcgis/rest/services/LF_DML/LF_DNR_PUBLIC_LAND_WTM_Ext/MapServer/0";
Object.assign(spot,{
 lat:45.31,lng:-89.005,nonRoutingReference:true,exactCampsiteLocation:false,
 description:"Free dispersed camping is allowed on eligible undeveloped Langlade County Forest land. This point is for orientation only. It is not a verified campsite or approach.",
 cost:"Free on eligible county forest land",
 costDisplay:"Free for ordinary small-party dispersed camping. Developed campgrounds have separate fees.",
 permitRequired:"The county camping page directs groups of six or more to obtain a special-use permit. Check with the county before planning a group stay.",
 stayLimit:"No more than 14 consecutive days on county land, even if you move camp. The code specifies a three-day interval before returning to dispersed camping; confirm its application before an extended stay.",
 access:"Use only open legal routes and comply with postings, fire restrictions and other temporary closures. Stay at least ½ mile from developed facilities and parks per the county camping page; the published ordinance says ¼ mile. Use the wider buffer until the county confirms otherwise.",
 warnings:"Nonrouting forest reference, not permission to camp at the marked point. Do not assume access through private land or use campground amenities under dispersed rules.",
 popupNote:"The county camping page is stricter than the ordinance on the developed-area buffer and the group-permit threshold. This guide uses the more conservative instructions.",
 sourceName:"Langlade County Forestry & Parks camping guidance, county code chapter 16, and Wisconsin DNR county forest ownership.",
 sourceUrl:camping,website:camping,officialRulesUrl:code,officialMapUrl:maps,coordinateSourceUrl:gis,
 coordinateSource:"DNR County Forests feature 1707; approximate interior location, not a campsite or approach.",
 locationPrecision:"General county forest orientation only; check the county ownership and road maps.",
 sources:[camping,code,maps,gis],
 lastChecked:"2026-12-19",dataCorrectionVersion:"v23.1.413",dataCorrectionDate:"2026-12-19"
});
})();
