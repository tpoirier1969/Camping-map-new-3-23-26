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
 access:"Use only open legal routes and comply with postings, fire restrictions and other temporary closures. Stay at least ½ mile from developed facilities and parks per the county camping page; the published ordinance says ¼ mile. Use the wider buffer until the county confirms otherwise. Ice Age Trail hike-in approaches: Camp Susan Recreation Area (Highland Lakes, 45.343076, -89.193201; not plowed in winter), Jack Lake North Trailhead on County J (Summit Moraine, 45.337731, -89.108196), and Kettlebowl Recreation Area (45.275179, -88.902062). The trail alliance asks overnight parkers at these lots to call County Forestry at 715-627-6300 with their name, vehicle description and length of stay. The lots are not campsites; follow the trail into eligible forest and observe buffers and postings.",
 warnings:"Nonrouting forest reference, not permission to camp at the marked point. Do not assume access through private land or use campground amenities under dispersed rules.",
 popupNote:"The county camping page is stricter than the ordinance on the developed-area buffer and the group-permit threshold. This guide uses the more conservative instructions. See Access for three Ice Age Trail approaches; the map point itself is not a route.",
 sourceName:"Langlade County Forestry & Parks camping guidance, county code chapter 16, Wisconsin DNR county forest ownership, and Ice Age Trail Alliance parking and camping layers.",
 sourceUrl:camping,website:camping,officialRulesUrl:code,officialMapUrl:maps,coordinateSourceUrl:gis,
 coordinateSource:"DNR County Forests feature 1707; approximate interior location, not a campsite or approach.",
 locationPrecision:"General county forest orientation only; check the county ownership and road maps.",
 sources:[camping,code,maps,gis,"https://www.arcgis.com/home/item.html?id=a6ee245eb85a4caa9c540c30fdbc5ecd"],
 lastChecked:"2026-12-20",dataCorrectionVersion:"v23.1.423",dataCorrectionDate:"2026-12-20"
});
})();
