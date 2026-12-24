(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.ID;if(!state)return;
const rows=[
  {
    "id": "id-next-lower-silver-creek-fr671s",
    "name": "Lower Silver Creek FR671S — designated dispersed camping area",
    "lat": 44.338,
    "lng": -115.8,
    "stateCode": "ID",
    "stateName": "Idaho",
    "layer": "boondocking",
    "categoryLabel": "Boondocking / dispersed",
    "owner": "USDA Forest Service — Boise National Forest",
    "subtype": "Dispersed area reference",
    "cost": "Free (reported); check rules",
    "costDisplay": "Primitive dispersed camping; no fee reported; check current restrictions.",
    "description": "USFS 2020 temporary closure order identifies the two Silver Creek dispersed camping areas; later incident transportation map specifically labels Lower Silver Creek and Upper Silver/Peace Creek. Lower area has a separate agency MVUM spur FR671S, named Lower Dispersed Area, on public Forest Service ownership. This is distinct from the developed Silver Creek Campground and nearby horse trailhead. Upper area is noted here as an associated corridor option rather than a duplicate marker. No individual pad, amenity, or reliable vehicle access asserted; follow current posted rules, stay limits, fire restrictions, and use only established legal camps.",
    "website": "https://campflare.com/campground/lower-silver-creek-dispersed-camp-522",
    "sourceUrl": "https://content.govdelivery.com/attachments/USDAFSR4/2020/04/06/file_attachments/1420746/0402-00-58%20COVID19%20Grimes-Addl%20Developed%20Rec%20Sites%20Order%20SIGNED.pdf#page=2",
    "coordinateSourceUrl": "https://davelalande.com/camps/found/lower-silver-creek-dispersed-camp-id-44338n115800w.html",
    "officialRulesUrl": "https://nfs.fs2c.usda.gov/r04/boise/alerts",
    "currentConditionsUrl": "https://nfs.fs2c.usda.gov/r04/boise/alerts",
    "sources": [
      "https://content.govdelivery.com/attachments/USDAFSR4/2020/04/06/file_attachments/1420746/0402-00-58%20COVID19%20Grimes-Addl%20Developed%20Rec%20Sites%20Order%20SIGNED.pdf#page=2",
      "https://fs-prod-nwcg.s3.us-gov-west-1.amazonaws.com/s3fs-public/2026-02/936-trans-goat-snag.pdf#page=1",
      "https://davelalande.com/camps/found/lower-silver-creek-dispersed-camp-id-44338n115800w.html",
      "https://campflare.com/campground/lower-silver-creek-dispersed-camp-522",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0",
      "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SpecialInterestManagementArea_01/MapServer/0",
      "https://nfs.fs2c.usda.gov/r04/boise/alerts"
    ],
    "access": "Nonrouting camping area reference; use only established legal sites and check current access; no individual vehicle suitability guaranteed.",
    "legalityStatus": "Agency-documented designated dispersed camping areas; current road and ownership GIS support area reference. Check current restrictions before use.",
    "userFacingCaution": "Approximate area only; verify current road status and permitted camping before travel.",
    "lastChecked": "2026-12-24",
    "dataCorrectionVersion": "v23.1.709",
    "markerType": "rule_area",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "Rounded area reference, not a campsite pad."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
