// Tod's Boondocking & Camping Maps — area-outline corrections v23.1.124
(function(){
  'use strict';
  window.CAMPING_AREA_OUTLINES = Array.isArray(window.CAMPING_AREA_OUTLINES) ? window.CAMPING_AREA_OUTLINES : [];
  const PATCHES = {
  "wi-ashland-county-forest-outline-v2311": {
    "category": "County forest boondocking/dispersed context",
    "campingLayer": "boondocking",
    "opportunityKind": "official-boondocking-rule-area-outline",
    "status": "available",
    "sourceName": "Wisconsin DNR County Forests FeatureServer and Ashland County Forest 2021–2035 plan",
    "officialCampingLegality": "Ashland County Forest plan allows remote camping in eligible Class 2 recreation areas, prohibits it in Class 1 areas, requires no ordinary permit and limits stays to 14 consecutive days.",
    "caution": "Official county-forest boundary only, not a campsite. Remote camping is limited to eligible Class 2 recreation areas and is prohibited in Class 1 areas; maximum 14 consecutive days. Obey gates, legal-road restrictions, fire rules and current postings.",
    "recommendedUse": "context-only",
    "rulesSummary": "Remote camping is allowed in eligible Class 2 areas, prohibited in Class 1 areas and limited to 14 consecutive days.",
    "rulesDetails": [
      "Use only eligible Class 2 recreation areas.",
      "Camping is prohibited in Class 1 recreation areas.",
      "No ordinary permit is required under the reviewed plan; maximum stay is 14 consecutive days.",
      "The outline does not encode Class 1 exclusions, gated roads, inholdings or temporary restrictions."
    ],
    "lastChecked": "2026-07-23",
    "dataCorrectionVersion": "v23.1.124",
    "dataCorrectionFile": "data/area-outlines-v23.1.124.js"
  },
  "wi-oneida-county-forest-outline-v2311": {
    "sourceName": "Wisconsin DNR county-forest boundaries, Oneida County dispersed camping permit",
    "rulesSourceUrl": "https://www.oneidacountywi.gov/wp-content/uploads/Remote-Camping-Permit-1.pdf",
    "officialCampingLegality": "Dispersed camping is permitted year-round on eligible Oneida County Forest land with an approved permit for the specific location. Enterprise Campground is separate.",
    "caution": "Ownership outline only, not a campsite or driving destination. Check legal vehicle access, gates, postings, active logging and fire restrictions before leaving.",
    "rulesSummary": "$20 per camping unit; up to 14 consecutive days and 28 days annually per permittee.",
    "rulesDetails": [
      "Apply through the County Forestry Office with the proposed location. Display the permit on the unit and occupy the shelter daily. Maximum three camping units at a site, each permitted.",
      "Keep the unit outside public-road rights-of-way. Do not block a road or trail.",
      "No camping within a quarter mile of a designated county forest campground, in county parks or recreation areas, at boat landings, or within active timber sales.",
      "Keep at least 50 feet from water and from listed recreation trails while they are open for their intended use."
    ],
    "lastChecked": "2026-12-19",
    "dataCorrectionVersion": "v23.1.391",
    "dataCorrectionFile": "data/area-outlines-v23.1.124.js"
  },
  "wi-marinette-county-forest-outline-v2311": {
    "officialCampingLegality": "Marinette County Forest camping requires a $25 permit, is limited to 14 consecutive days, uses natural openings only and excludes county parks, campgrounds, timber-sale areas and restricted buffers.",
    "caution": "Official county-forest boundary only, not a campsite. A $25 permit is required; use natural openings only, do not clear vegetation, and avoid county parks, campgrounds, timber-sale areas and restricted buffers. Verify legal access, gates, postings and fire rules.",
    "rulesSummary": "$25 permit; 14-day maximum; natural openings only; parks, campgrounds, timber-sale areas and restricted buffers excluded.",
    "lastChecked": "2026-07-23",
    "dataCorrectionVersion": "v23.1.124",
    "dataCorrectionFile": "data/area-outlines-v23.1.124.js"
  },
  "wi-florence-county-forest-outline-v2311": {
    "officialCampingLegality": "Florence County allows tents, trailers, cars and trucks to camp on eligible County Forest land without charge for no more than 14 days.",
    "caution": "Official county-forest boundary only, not a campsite. Tents, trailers, cars and trucks may camp without charge for no more than 14 days. Do not block roads, parking areas or lake access; verify ownership, legal access, gates, closures and postings.",
    "rulesSummary": "Vehicle-associated County Forest camping is allowed without charge for up to 14 days, subject to access, closures and postings.",
    "lastChecked": "2026-07-23",
    "dataCorrectionVersion": "v23.1.124",
    "dataCorrectionFile": "data/area-outlines-v23.1.124.js"
  }
};
  const ADDITIONS = [
{"id":"wi-wood-county-forest-dispersed-outline","name":"Wood County Forest — Primitive Dispersed Camping","stateCode":"WI","county":"Wood","category":"County forest dispersed camping context","campingLayer":"boondocking","opportunityKind":"official-boondocking-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"Wood County Forest Comprehensive Land Use Plan §§930.4–930.5; Wisconsin DNR county-forest geometry","sourceUrl":"https://woodcountywi.gov/FileService/GetFile.aspx?FileID=e6687c70-02b6-47b1-94f7-f3d9d6f52ced#page=5","rulesSourceUrl":"https://woodcountywi.gov/FileService/GetFile.aspx?FileID=8f9ed017-fe9b-4363-a566-40964b8c0b18#page=14","layerUrl":"https://services5.arcgis.com/Ul9AyFFeFTjf08DW/ArcGIS/rest/services/County_Forests/FeatureServer/0","where":"PROP_NAME = 'Wood County Forest' AND FR_PROP_CO = 7200","outFields":"FID,FR_PROP_CO,PROP_NAME","outSR":4326,"exactCampingBoundary":false,"boundaryRepresents":"Wisconsin DNR county-forest ownership, not the separate Wood County Wildlife Area or a map of camping pads.","officialCampingLegality":"Primitive camping is allowed in eligible undeveloped county forest areas for up to 14 consecutive days at a location without a written permit.","recommendedUse":"context-only","rulesSummary":"Do not camp by developed recreation areas, county park campgrounds or posted no-camping land. A longer stay needs county approval. Local firewood cutting requires a permit and designated area.","caution":"No exact campsite or verified driving approach shown. Off-road motor travel is generally prohibited; use lawful open roads and check gates, postings and seasonal access.","dataCorrectionFile":"data/area-outlines-v23.1.124.js"},
{"stateCode":"WI","category":"County forest dispersed camping context","opportunityKind":"official-boondocking-rule-area-outline","status":"available","type":"arcgis-query","layerUrl":"https://services5.arcgis.com/Ul9AyFFeFTjf08DW/ArcGIS/rest/services/County_Forests/FeatureServer/0","outFields":"FID,FR_PROP_CO,PROP_NAME","outSR":4326,"exactCampingBoundary":false,"recommendedUse":"context-only","dataCorrectionFile":"data/area-outlines-v23.1.124.js","campingLayer":"boat-backpack","id":"wi-barron-county-forest-tent-outline","name":"Barron County Forest — Dispersed Tent Camping","county":"Barron","sourceName":"Barron County Forest Comprehensive Land Use Plan, chapters 900 and 1000; Wisconsin DNR county-forest geometry","sourceUrl":"https://www.barroncountywi.gov/vertical/sites/%7B55B35465-9825-4C7F-A839-E0EDFC6408E8%7D/uploads/15_yr_Plan_Chap_900__rev_12-9-21.pdf#page=6","rulesSourceUrl":"https://www.barroncountywi.gov/vertical/sites/%7B55B35465-9825-4C7F-A839-E0EDFC6408E8%7D/uploads/15_yr_Plan_Chap_1000_rev12-8-21.pdf#page=42","where":"PROP_NAME = 'Barron County Forest' AND FR_PROP_CO = 300","boundaryRepresents":"Wisconsin DNR county-forest ownership, not the limits of an approved camp.","officialCampingLegality":"Tent or comparable minimal shelter is allowed on eligible forest land, except Pipestone Quarry and designated no-camping areas.","rulesSummary":"No general camper or trailer camping. The county separately describes a firearm deer season exception for eligible forest waysides or parking lots; verify before relying on it.","caution":"This guide does not identify campsites, legal driving routes, or eligible waysides. Do not treat county road access or a marked parking area as blanket overnight permission."},
{"stateCode":"WI","category":"County forest dispersed camping context","opportunityKind":"official-boondocking-rule-area-outline","status":"available","type":"arcgis-query","layerUrl":"https://services5.arcgis.com/Ul9AyFFeFTjf08DW/ArcGIS/rest/services/County_Forests/FeatureServer/0","outFields":"FID,FR_PROP_CO,PROP_NAME","outSR":4326,"exactCampingBoundary":false,"recommendedUse":"context-only","dataCorrectionFile":"data/area-outlines-v23.1.124.js","campingLayer":"boondocking","id":"wi-polk-county-forest-permission-outline","name":"Polk County Forest — Seasonal Dispersed Camping","county":"Polk","sourceName":"Polk County Forest Comprehensive Land Use Plan §930.4; Wisconsin DNR county-forest geometry","sourceUrl":"https://cms5.revize.com/revize/polk/Document%20_Center/Government/County%20Board%20Of%20Supervisors/Plans/PlanForestCompLandUseFinal.pdf#page=171","where":"PROP_NAME = 'Polk County Forest' AND FR_PROP_CO = 4900","boundaryRepresents":"Wisconsin DNR county-forest ownership, not permission for any particular spot.","officialCampingLegality":"The county plan allows seasonal dispersed camping with prior Forestry Department permission, for no more than 14 days.","rulesSummary":"County plan lists April 1 to December 1. Mobile campers must not camp within 200 feet of a state, county, or town road. Keep roads, firebreaks and trails clear.","caution":"Check current rules, closures and legal approach with the county. This is an area to scout, not a verified campsite or driving destination."},
{"id":"wi-marathon-county-forest-dispersed-outline","name":"Marathon County Forest — Undesignated Permit Camping","stateCode":"WI","county":"Marathon","category":"County forest boondocking/dispersed context","campingLayer":"boondocking","opportunityKind":"official-boondocking-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"Marathon County Parks and Forestry permit rules; Wisconsin DNR county-forest geometry","sourceUrl":"https://www.marathoncounty.gov/recreation/things-to-do","rulesSourceUrl":"https://www.marathoncounty.gov/home/showpublisheddocument/2788/638803058495100000#page=1","layerUrl":"https://services5.arcgis.com/Ul9AyFFeFTjf08DW/ArcGIS/rest/services/County_Forests/FeatureServer/0","where":"PROP_NAME = 'Marathon County Forest' AND FR_PROP_CO = 3700","outFields":"FID,FR_PROP_CO,PROP_NAME","outSR":4326,"exactCampingBoundary":false,"boundaryRepresents":"Wisconsin DNR county-forest ownership, not the boundaries of any individual camping permit.","officialCampingLegality":"Undesignated county-forest camping is available with a $25 permit per camping unit for 1–14 consecutive nights.","recommendedUse":"context-only","rulesSummary":"Apply online more than two days before arrival. Check the current conditions and use only lawful open access; do not block gates. County permit conditions prohibit bringing firewood into the forest unit.","caution":"No specific campsite, overnight parking spot or verified driving route. Confirm the location on your approved permit and respect posted or seasonal closures.","dataCorrectionFile":"data/area-outlines-v23.1.124.js"},
{"id":"wi-chippewa-county-forest-dispersed-outline","name":"Chippewa County Forest — Free Dispersed Camping","stateCode":"WI","county":"Chippewa","category":"County forest boondocking/dispersed context","campingLayer":"boondocking","opportunityKind":"official-boondocking-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"Chippewa County Forest & Trails, county forest plan Chapter 900, and Wisconsin DNR county-forest geometry","sourceUrl":"https://www.chippewacountywi.gov/337/Forest-Trails","rulesSourceUrl":"https://www.chippewacountywi.gov/DocumentCenter/View/565/Chapter-900---Recreation-PDF#page=7","layerUrl":"https://services5.arcgis.com/Ul9AyFFeFTjf08DW/ArcGIS/rest/services/County_Forests/FeatureServer/0","where":"PROP_NAME = 'Chippewa County Forest' AND FR_PROP_CO = 900","outFields":"FID,FR_PROP_CO,PROP_NAME","outSR":4326,"exactCampingBoundary":false,"boundaryRepresents":"Wisconsin DNR county-forest ownership geometry, not a legal campsite boundary or travel route.","officialCampingLegality":"Free dispersed camping, including tents, vehicles and trailers where allowed, for up to 14 days. The county forest plan states no general permit. Park setbacks and posted restrictions apply.","recommendedUse":"context-only","rulesSummary":"After 14 days, leave the county forest for 24 hours before setting up at a new site. Check county road maps and posted or seasonal closures.","caution":"No verified campsite or public driving approach is marked by this outline. Do not camp near county parks or on posted no-camping tracts; obey signs and avoid private inholdings.","dataCorrectionFile":"data/area-outlines-v23.1.124.js"},
{"id":"wi-juneau-county-forest-dispersed-outline","name":"Juneau County Forest — Permit Camping","stateCode":"WI","county":"Juneau","category":"County forest boondocking/dispersed context","campingLayer":"boondocking","opportunityKind":"official-boondocking-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"Juneau County Forest Comprehensive Land Use Plan §§930.4 and 1010.6; Wisconsin DNR county-forest geometry","sourceUrl":"https://cms2.revize.com/revize/juneaucountywi/Parks/Comp%20Plan%202021-2035.pdf#page=145","rulesSourceUrl":"https://cms2.revize.com/revize/juneaucountywi/Parks/Comp%20Plan%202021-2035.pdf#page=240","layerUrl":"https://services5.arcgis.com/Ul9AyFFeFTjf08DW/ArcGIS/rest/services/County_Forests/FeatureServer/0","where":"PROP_NAME = 'Juneau County Forest' AND FR_PROP_CO = 2900","outFields":"FID,FR_PROP_CO,PROP_NAME","outSR":4326,"exactCampingBoundary":false,"boundaryRepresents":"Wisconsin DNR county-forest ownership geometry, not a legal campsite boundary or travel route.","officialCampingLegality":"Juneau County requires a county permit to camp outside developed campgrounds. The form specifies a township, range and section.","recommendedUse":"context-only","rulesSummary":"Location-specific county permit valid for 14 days. The plan's permit form does not state a fee; verify current fees and intake with the county.","caution":"This outline is for scoping eligible land, not permission to camp in every parcel. No exact campsite, motor access, winter route or overnight parking is verified; confirm the approved location and approaches before travel.","rulesDetails":["Keep the signed permit with you while camping.","Pack out all refuse. Do not cut live trees; use only dead or down wood where allowed.","Follow applicable fire restrictions and permit conditions. This program is separate from paid county park campgrounds."],"lastChecked":"2026-12-19","dataCorrectionVersion":"v23.1.395","dataCorrectionFile":"data/area-outlines-v23.1.124.js"},
{"id":"wi-lincoln-county-forest-dispersed-outline","name":"Lincoln County Forest — Dispersed Camping","stateCode":"WI","county":"Lincoln","category":"County forest boondocking/dispersed context","campingLayer":"boondocking","opportunityKind":"official-boondocking-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"Wisconsin DNR county-forest boundaries, Lincoln County Forestry and outdoor recreation plan","sourceUrl":"https://www.co.lincoln.wi.us/departments/forestry-land-and-parks/explore-visit/camping-on-county-forest-land/","rulesSourceUrl":"https://www.co.lincoln.wi.us/media/20326#page=43","layerUrl":"https://services5.arcgis.com/Ul9AyFFeFTjf08DW/ArcGIS/rest/services/County_Forests/FeatureServer/0","where":"PROP_NAME = 'Lincoln County Forest' AND FR_PROP_CO = 3500","outFields":"FID,FR_PROP_CO,PROP_NAME","outSR":4326,"exactCampingBoundary":false,"boundaryRepresents":"Wisconsin DNR county-forest ownership geometry, not a legal campsite boundary or a route.","officialCampingLegality":"Lincoln County allows short-term, no-fee dispersed camping on eligible forest land, including tents and vehicle-associated camping where vehicle access is legal.","recommendedUse":"context-only","rulesSummary":"Free on eligible county forest land; 14 days total per calendar year, not 14 days per site.","caution":"No exact site, winter road, parking or overnight vehicle access is verified by this outline. Check ownership, quiet-area motor restrictions, gates, postings and closures before choosing a spot.","rulesDetails":["Keep roads, parking areas and lake access unobstructed. The county plan excludes camping at the landings for High, Fox, Moraine, Henson and Kordick lakes.","Keep fires under control and fully extinguish them; pack out waste and do not damage vegetation.","Horn Lake community reports and the paid county campgrounds are separate from this general planning outline."],"lastChecked":"2026-12-19","dataCorrectionVersion":"v23.1.392","dataCorrectionFile":"data/area-outlines-v23.1.124.js"},
{
  "id": "mi-luce-nct-muskallonge-east-backpack-area",
  "name": "North Country Trail East of Muskallonge — Backpack Camping Area",
  "stateCode": "MI",
  "county": "Luce",
  "category": "State / Local Areas · Backpack camping",
  "campingLayer": "boat-backpack",
  "opportunityKind": "official-dispersed-backpack-camping-area-guide",
  "status": "available",
  "sourceName": "Michigan DNR compartment 42023 and North Country Trail Association route map",
  "sourceUrl": "https://www2.dnr.state.mi.us/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Newberry/2021/new023_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack",
  "sourceUrls": [
    "https://www2.dnr.state.mi.us/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Newberry/2021/new023_comp_info.pdf#page=2",
    "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack",
    "https://northcountrytrail.org/maps/mi_map_series_up.pdf#page=67",
    "https://northcountrytrail.org/trail/michigan/ssc/"
  ],
  "boundaryRepresents": "Approximately 44 acres of public state-forest upland beside the official North Country Trail east of the state park. Conservative camping guide; no shoreline, campsites, parking or exact legal boundary shown.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan DNR documents dispersed camping along the trail in this compartment. Use eligible state forest ground and obey local restrictions, posted boundaries and campground setbacks.",
  "caution": "Hike from lawful North Country Trail access. Coast Guard Line Road is sandy and not recommended as a camping or parking destination. Do not camp inside Muskallonge Lake State Park outside designated sites, on private parcels, on the trail or on the shore.",
  "rulesDetails": [
    "Use the official NCTA route, then select eligible state-forest ground off the tread. Treat the outline as a guide only.",
    "Post Michigan’s free dispersed camping registration and follow posted restrictions. No reservation, parking or winter access is implied by the guide.",
    "No exact campsite or RV pullout was verified."
  ],
  "lastChecked": "2026-12-18",
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "State forest upland near current North Country Trail (MiFI stand 3)"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -85.563344,
                46.672997
              ],
              [
                -85.56295,
                46.672779
              ],
              [
                -85.562817,
                46.672801
              ],
              [
                -85.5628,
                46.672926
              ],
              [
                -85.562836,
                46.672977
              ],
              [
                -85.562785,
                46.672996
              ],
              [
                -85.562547,
                46.672954
              ],
              [
                -85.562379,
                46.672967
              ],
              [
                -85.562239,
                46.672952
              ],
              [
                -85.562124,
                46.672966
              ],
              [
                -85.562095,
                46.672959
              ],
              [
                -85.562089,
                46.672935
              ],
              [
                -85.561908,
                46.672889
              ],
              [
                -85.561644,
                46.672876
              ],
              [
                -85.561396,
                46.672898
              ],
              [
                -85.56095,
                46.672874
              ],
              [
                -85.560505,
                46.672826
              ],
              [
                -85.560275,
                46.672609
              ],
              [
                -85.560094,
                46.672552
              ],
              [
                -85.559846,
                46.672505
              ],
              [
                -85.55978,
                46.672562
              ],
              [
                -85.559778,
                46.672755
              ],
              [
                -85.559595,
                46.672957
              ],
              [
                -85.559308,
                46.672925
              ],
              [
                -85.559138,
                46.672929
              ],
              [
                -85.558947,
                46.672912
              ],
              [
                -85.55873,
                46.672856
              ],
              [
                -85.558639,
                46.672728
              ],
              [
                -85.558474,
                46.672648
              ],
              [
                -85.558292,
                46.672647
              ],
              [
                -85.558129,
                46.672593
              ],
              [
                -85.558016,
                46.672514
              ],
              [
                -85.558007,
                46.672448
              ],
              [
                -85.557892,
                46.672205
              ],
              [
                -85.557881,
                46.672105
              ],
              [
                -85.557912,
                46.671807
              ],
              [
                -85.557955,
                46.671675
              ],
              [
                -85.557772,
                46.67126
              ],
              [
                -85.557737,
                46.671013
              ],
              [
                -85.557753,
                46.670818
              ],
              [
                -85.55774,
                46.670261
              ],
              [
                -85.558233,
                46.670464
              ],
              [
                -85.558696,
                46.670563
              ],
              [
                -85.560682,
                46.670551
              ],
              [
                -85.560663,
                46.670601
              ],
              [
                -85.560656,
                46.67079
              ],
              [
                -85.560701,
                46.670913
              ],
              [
                -85.56107,
                46.670913
              ],
              [
                -85.561456,
                46.670944
              ],
              [
                -85.561951,
                46.670925
              ],
              [
                -85.563019,
                46.670929
              ],
              [
                -85.563373,
                46.670944
              ],
              [
                -85.563719,
                46.670982
              ],
              [
                -85.563994,
                46.670964
              ],
              [
                -85.564462,
                46.670962
              ],
              [
                -85.56493,
                46.670985
              ],
              [
                -85.56539,
                46.671048
              ],
              [
                -85.5658,
                46.671008
              ],
              [
                -85.566246,
                46.670882
              ],
              [
                -85.566718,
                46.670801
              ],
              [
                -85.567184,
                46.670768
              ],
              [
                -85.567415,
                46.670769
              ],
              [
                -85.567854,
                46.6708
              ],
              [
                -85.567827,
                46.6727
              ],
              [
                -85.567982,
                46.672698
              ],
              [
                -85.568001,
                46.672728
              ],
              [
                -85.568048,
                46.672741
              ],
              [
                -85.570178,
                46.672721
              ],
              [
                -85.570263,
                46.672849
              ],
              [
                -85.570095,
                46.672888
              ],
              [
                -85.56988,
                46.672899
              ],
              [
                -85.569752,
                46.672881
              ],
              [
                -85.569575,
                46.672825
              ],
              [
                -85.569435,
                46.672807
              ],
              [
                -85.569243,
                46.672834
              ],
              [
                -85.569053,
                46.672807
              ],
              [
                -85.568864,
                46.672809
              ],
              [
                -85.568697,
                46.672789
              ],
              [
                -85.56844,
                46.672821
              ],
              [
                -85.568255,
                46.672832
              ],
              [
                -85.568126,
                46.672824
              ],
              [
                -85.56793,
                46.67274
              ],
              [
                -85.567812,
                46.672723
              ],
              [
                -85.567726,
                46.672679
              ],
              [
                -85.567622,
                46.672586
              ],
              [
                -85.567434,
                46.672527
              ],
              [
                -85.566975,
                46.67247
              ],
              [
                -85.566776,
                46.67247
              ],
              [
                -85.566594,
                46.672583
              ],
              [
                -85.56684,
                46.672777
              ],
              [
                -85.566831,
                46.672955
              ],
              [
                -85.566723,
                46.67289
              ],
              [
                -85.566559,
                46.672833
              ],
              [
                -85.566434,
                46.672988
              ],
              [
                -85.5663,
                46.673023
              ],
              [
                -85.565874,
                46.673045
              ],
              [
                -85.565621,
                46.673128
              ],
              [
                -85.565434,
                46.673155
              ],
              [
                -85.565127,
                46.67314
              ],
              [
                -85.564987,
                46.673077
              ],
              [
                -85.564566,
                46.672994
              ],
              [
                -85.564119,
                46.672987
              ],
              [
                -85.563929,
                46.673027
              ],
              [
                -85.563766,
                46.673025
              ],
              [
                -85.563599,
                46.673004
              ],
              [
                -85.56346,
                46.673022
              ],
              [
                -85.563344,
                46.672997
              ]
            ]
          ]
        }
      }
    ]
  }
},
{
  "id": "mi-luce-chris-brown-lake-road-inland-dispersed-area",
  "name": "Chris Brown Lake Road Inland Uplands — Dispersed Camping Area",
  "stateCode": "MI",
  "county": "Luce",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-dispersed-camping-rule-area",
  "status": "available",
  "sourceName": "Michigan DNR Newberry Compartment 42035, Land Use Order 4.27, and public land and road GIS",
  "sourceUrl": "https://www2.dnr.state.mi.us/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Newberry/2022/new035_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/-/media/Project/Websites/dnr/Documents/Orders/Land-Use-Orders/LUOD_Chap_IV_State_Forest_Lands.pdf#page=16",
  "sourceUrls": [
    "https://www2.dnr.state.mi.us/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Newberry/2022/new035_comp_info.pdf#page=2",
    "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack",
    "https://www.michigan.gov/dnr/-/media/Project/Websites/dnr/Documents/Orders/Land-Use-Orders/LUOD_Chap_IV_State_Forest_Lands.pdf#page=16",
    "https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/NonDNR_Roads/FeatureServer/0/676793",
    "https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNR_ROADS/FeatureServer/0/1849",
    "https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNR_ROADS/FeatureServer/0/14759",
    "https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export?bbox=-85.511,46.608,-85.483,46.633&bboxSR=4326&imageSR=4326&size=1200,1160&format=jpg&f=image"
  ],
  "boundaryRepresents": "Approximately 134 inland acres of mapped state forest. Water, wetlands, conservation margins and roads excluded. Does not include lake or river frontage.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan DNR documents dispersed camping in the vicinity. Use only eligible mapped state land; designated waterways in this area have stricter camping setbacks.",
  "caution": "Scout on foot from lawful parking. The approach is on forest roads off County Road 414 with a mapped wetland stretch; surface condition, winter access and parking are not verified. Not a lakeshore campsite or RV pullout.",
  "rulesDetails": [
    "Obey the state’s 400-foot restriction along the designated Two Hearted River reaches and tributaries and other local restrictions.",
    "Do not use the access road, wetland, protected areas or adjacent private property for camping. Use eligible state forest ground only and post your free registration.",
    "The outline is not a camping boundary or a verification of individual spots."
  ],
  "lastChecked": "2026-12-18",
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Conservative state-forest upland guide (MiFI stand 31)"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -85.502126,
                46.616214
              ],
              [
                -85.501526,
                46.616268
              ],
              [
                -85.50071,
                46.616475
              ],
              [
                -85.500496,
                46.616651
              ],
              [
                -85.500195,
                46.617013
              ],
              [
                -85.500024,
                46.617042
              ],
              [
                -85.499766,
                46.616946
              ],
              [
                -85.499455,
                46.616924
              ],
              [
                -85.499283,
                46.616961
              ],
              [
                -85.498929,
                46.617175
              ],
              [
                -85.498629,
                46.617411
              ],
              [
                -85.498414,
                46.617742
              ],
              [
                -85.498071,
                46.618052
              ],
              [
                -85.49805,
                46.618135
              ],
              [
                -85.497677,
                46.6182
              ],
              [
                -85.497226,
                46.618369
              ],
              [
                -85.496532,
                46.618425
              ],
              [
                -85.496282,
                46.618492
              ],
              [
                -85.496039,
                46.61836
              ],
              [
                -85.495693,
                46.617972
              ],
              [
                -85.495521,
                46.61798
              ],
              [
                -85.495424,
                46.618016
              ],
              [
                -85.495188,
                46.618311
              ],
              [
                -85.495167,
                46.618478
              ],
              [
                -85.494875,
                46.618391
              ],
              [
                -85.494845,
                46.617906
              ],
              [
                -85.494738,
                46.617788
              ],
              [
                -85.49448,
                46.617677
              ],
              [
                -85.494105,
                46.617677
              ],
              [
                -85.49374,
                46.617773
              ],
              [
                -85.49315,
                46.61781
              ],
              [
                -85.49293,
                46.617861
              ],
              [
                -85.49125,
                46.617575
              ],
              [
                -85.490079,
                46.616758
              ],
              [
                -85.489658,
                46.616701
              ],
              [
                -85.489379,
                46.616473
              ],
              [
                -85.489133,
                46.616237
              ],
              [
                -85.489058,
                46.61606
              ],
              [
                -85.489068,
                46.615952
              ],
              [
                -85.489497,
                46.615581
              ],
              [
                -85.489589,
                46.613864
              ],
              [
                -85.489422,
                46.613665
              ],
              [
                -85.489385,
                46.613392
              ],
              [
                -85.48983,
                46.613334
              ],
              [
                -85.489964,
                46.613256
              ],
              [
                -85.490742,
                46.613097
              ],
              [
                -85.490951,
                46.613127
              ],
              [
                -85.491273,
                46.613267
              ],
              [
                -85.491772,
                46.613282
              ],
              [
                -85.492121,
                46.613241
              ],
              [
                -85.49255,
                46.613123
              ],
              [
                -85.49329,
                46.612721
              ],
              [
                -85.493762,
                46.61253
              ],
              [
                -85.494535,
                46.612456
              ],
              [
                -85.49484,
                46.612213
              ],
              [
                -85.495066,
                46.612099
              ],
              [
                -85.495162,
                46.611926
              ],
              [
                -85.495398,
                46.611704
              ],
              [
                -85.495647,
                46.611544
              ],
              [
                -85.496351,
                46.610719
              ],
              [
                -85.496386,
                46.61061
              ],
              [
                -85.49646,
                46.610584
              ],
              [
                -85.49667,
                46.610533
              ],
              [
                -85.496879,
                46.610525
              ],
              [
                -85.497195,
                46.610695
              ],
              [
                -85.497308,
                46.610706
              ],
              [
                -85.497864,
                46.610431
              ],
              [
                -85.498165,
                46.610438
              ],
              [
                -85.498819,
                46.610843
              ],
              [
                -85.498987,
                46.610864
              ],
              [
                -85.499025,
                46.610894
              ],
              [
                -85.499078,
                46.611015
              ],
              [
                -85.498915,
                46.61119
              ],
              [
                -85.498743,
                46.611293
              ],
              [
                -85.498014,
                46.611485
              ],
              [
                -85.49767,
                46.611617
              ],
              [
                -85.497477,
                46.611853
              ],
              [
                -85.497327,
                46.612207
              ],
              [
                -85.497155,
                46.612266
              ],
              [
                -85.496812,
                46.612472
              ],
              [
                -85.496615,
                46.612548
              ],
              [
                -85.496391,
                46.61285
              ],
              [
                -85.495404,
                46.613119
              ],
              [
                -85.495205,
                46.613271
              ],
              [
                -85.495184,
                46.613462
              ],
              [
                -85.49528,
                46.613613
              ],
              [
                -85.495245,
                46.613917
              ],
              [
                -85.494924,
                46.6143
              ],
              [
                -85.494752,
                46.614374
              ],
              [
                -85.49458,
                46.614374
              ],
              [
                -85.494409,
                46.614433
              ],
              [
                -85.494323,
                46.614551
              ],
              [
                -85.494151,
                46.614654
              ],
              [
                -85.494108,
                46.61489
              ],
              [
                -85.493999,
                46.61499
              ],
              [
                -85.493794,
                46.615345
              ],
              [
                -85.493703,
                46.615448
              ],
              [
                -85.493424,
                46.615633
              ],
              [
                -85.493451,
                46.615732
              ],
              [
                -85.49358,
                46.615835
              ],
              [
                -85.493676,
                46.616078
              ],
              [
                -85.49365,
                46.616174
              ],
              [
                -85.493451,
                46.616252
              ],
              [
                -85.493424,
                46.616303
              ],
              [
                -85.493451,
                46.616388
              ],
              [
                -85.493349,
                46.616557
              ],
              [
                -85.493129,
                46.616642
              ],
              [
                -85.493161,
                46.616738
              ],
              [
                -85.493333,
                46.616926
              ],
              [
                -85.493564,
                46.617011
              ],
              [
                -85.493692,
                46.617158
              ],
              [
                -85.493828,
                46.617146
              ],
              [
                -85.493979,
                46.616997
              ],
              [
                -85.494001,
                46.616879
              ],
              [
                -85.493915,
                46.616526
              ],
              [
                -85.494795,
                46.616231
              ],
              [
                -85.49531,
                46.615966
              ],
              [
                -85.495396,
                46.615848
              ],
              [
                -85.495245,
                46.61573
              ],
              [
                -85.495181,
                46.615612
              ],
              [
                -85.495181,
                46.615494
              ],
              [
                -85.495117,
                46.615376
              ],
              [
                -85.495138,
                46.61514
              ],
              [
                -85.495482,
                46.615022
              ],
              [
                -85.495653,
                46.614993
              ],
              [
                -85.495725,
                46.614913
              ],
              [
                -85.496183,
                46.614694
              ],
              [
                -85.49644,
                46.613926
              ],
              [
                -85.496748,
                46.613902
              ],
              [
                -85.496919,
                46.613946
              ],
              [
                -85.497112,
                46.613946
              ],
              [
                -85.49737,
                46.613681
              ],
              [
                -85.497391,
                46.613563
              ],
              [
                -85.497499,
                46.613445
              ],
              [
                -85.49767,
                46.613357
              ],
              [
                -85.497842,
                46.613313
              ],
              [
                -85.498357,
                46.613327
              ],
              [
                -85.4987,
                46.613224
              ],
              [
                -85.49885,
                46.613106
              ],
              [
                -85.498936,
                46.612988
              ],
              [
                -85.499043,
                46.61266
              ],
              [
                -85.499342,
                46.612354
              ],
              [
                -85.499711,
                46.612163
              ],
              [
                -85.49988,
                46.612178
              ],
              [
                -85.500052,
                46.612237
              ],
              [
                -85.500224,
                46.61234
              ],
              [
                -85.500395,
                46.612369
              ],
              [
                -85.500696,
                46.612133
              ],
              [
                -85.500696,
                46.611765
              ],
              [
                -85.500567,
                46.611057
              ],
              [
                -85.500567,
                46.610821
              ],
              [
                -85.500481,
                46.610522
              ],
              [
                -85.500854,
                46.610488
              ],
              [
                -85.50124,
                46.610496
              ],
              [
                -85.501637,
                46.610418
              ],
              [
                -85.50198,
                46.610407
              ],
              [
                -85.502152,
                46.610378
              ],
              [
                -85.503017,
                46.610108
              ],
              [
                -85.503254,
                46.610287
              ],
              [
                -85.503705,
                46.610494
              ],
              [
                -85.503483,
                46.610663
              ],
              [
                -85.503293,
                46.610891
              ],
              [
                -85.50319,
                46.611334
              ],
              [
                -85.501782,
                46.615543
              ],
              [
                -85.501806,
                46.615785
              ],
              [
                -85.502126,
                46.616214
              ]
            ]
          ]
        }
      }
    ]
  }
},
{
  "id": "mi-luce-danaher-plains-north-dispersed-area",
  "name": "Danaher Plains North — Dispersed Camping Area",
  "stateCode": "MI",
  "county": "Luce",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-dispersed-camping-rule-area",
  "status": "available",
  "sourceName": "Michigan DNR Newberry Compartment 42097 and public land/road GIS",
  "sourceUrl": "https://www2.dnr.state.mi.us/PUBLICATIONS/pdfs/ForestsLandWater/Cmpt_Reviews/Newberry/2026/new097_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack",
  "sourceUrls": [
    "https://www2.dnr.state.mi.us/PUBLICATIONS/pdfs/ForestsLandWater/Cmpt_Reviews/Newberry/2026/new097_comp_info.pdf#page=2",
    "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack",
    "https://www.michigan.gov/dnr/-/media/Project/Websites/dnr/Documents/Fisheries/NaturalRivers/Archive/Plan_FoxRiver.pdf#page=40",
    "https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/NonDNR_Roads/FeatureServer/0/703668",
    "https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNR_ROADS/FeatureServer/0/33532",
    "https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNR_ROADS/FeatureServer/0/24869",
    "https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export?bbox=-85.832,46.4085,-85.810,46.4225&bboxSR=4326&imageSR=4326&size=1150,960&format=jpg&f=image"
  ],
  "boundaryRepresents": "Approximately 32 inland acres of mapped state-forest ground. Water, wetlands, conservation features and road margins are excluded. The outline is an area guide, not the legal boundary or an individual site.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan DNR documents dispersed camping in this forest compartment. General state forest dispersed camping rules and posted conditions apply.",
  "caution": "Use County Road 421 North and mapped state forest approach toward Danaher Plains. Look for legal parking and explore on foot; no public overnight pull-off, winter maintenance or RV access verified. Do not follow private routes east of the compartment.",
  "rulesDetails": [
    "No vehicle camping or parking on the highlighted ground is implied. Respect posted signs, vehicle restrictions and gates.",
    "Follow Michigan DNR state forest camping rules, including posting the registration and avoiding the Fox River natural vegetation strip.",
    "Neither a trailhead nor river access point is designated as a campsite."
  ],
  "lastChecked": "2026-12-18",
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Conservative state-forest upland guide (MiFI stand 1)"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -85.817173,
                46.418097
              ],
              [
                -85.816858,
                46.41771
              ],
              [
                -85.816646,
                46.417342
              ],
              [
                -85.816577,
                46.417024
              ],
              [
                -85.816702,
                46.416619
              ],
              [
                -85.816915,
                46.416411
              ],
              [
                -85.817075,
                46.416412
              ],
              [
                -85.817251,
                46.416596
              ],
              [
                -85.817253,
                46.416253
              ],
              [
                -85.817342,
                46.415897
              ],
              [
                -85.817574,
                46.415628
              ],
              [
                -85.817839,
                46.415714
              ],
              [
                -85.817607,
                46.416229
              ],
              [
                -85.817677,
                46.416474
              ],
              [
                -85.817847,
                46.416609
              ],
              [
                -85.818071,
                46.416157
              ],
              [
                -85.818708,
                46.415845
              ],
              [
                -85.819387,
                46.415794
              ],
              [
                -85.819874,
                46.415503
              ],
              [
                -85.819734,
                46.41522
              ],
              [
                -85.819487,
                46.415011
              ],
              [
                -85.819931,
                46.414609
              ],
              [
                -85.820341,
                46.414415
              ],
              [
                -85.820879,
                46.414707
              ],
              [
                -85.821082,
                46.415297
              ],
              [
                -85.821092,
                46.415587
              ],
              [
                -85.821582,
                46.415969
              ],
              [
                -85.82164,
                46.416163
              ],
              [
                -85.821823,
                46.416163
              ],
              [
                -85.821964,
                46.416111
              ],
              [
                -85.821986,
                46.415924
              ],
              [
                -85.821938,
                46.415828
              ],
              [
                -85.822052,
                46.415626
              ],
              [
                -85.822467,
                46.415655
              ],
              [
                -85.822719,
                46.416
              ],
              [
                -85.822728,
                46.416403
              ],
              [
                -85.822663,
                46.416597
              ],
              [
                -85.822921,
                46.416918
              ],
              [
                -85.823018,
                46.41697
              ],
              [
                -85.823236,
                46.417004
              ],
              [
                -85.823172,
                46.417349
              ],
              [
                -85.823292,
                46.418029
              ],
              [
                -85.822234,
                46.418028
              ],
              [
                -85.817184,
                46.418169
              ],
              [
                -85.817173,
                46.418097
              ]
            ]
          ]
        }
      }
    ]
  }
},
{
  "id": "mi-dickinson-buckler-road-uplands-dispersed-area",
  "name": "Buckler Road Uplands — Dispersed Camping Area",
  "stateCode": "MI",
  "county": "Dickinson",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-dispersed-camping-rule-area",
  "status": "available",
  "sourceName": "Michigan DNR Crystal Falls Compartment 12031 and state surface/road GIS",
  "sourceUrl": "https://www.michigandnr.com/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Crystal_Falls/2025/cry031_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack",
  "sourceUrls": [
    "https://www.michigandnr.com/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Crystal_Falls/2025/cry031_comp_info.pdf#page=2",
    "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack",
    "https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/NonDNR_Roads/FeatureServer/0/621524",
    "https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/NonDNR_Roads/FeatureServer/0/736332",
    "https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export?bbox=-87.747,46.132,-87.716,46.147&bboxSR=4326&imageSR=4326&size=1200,900&format=jpg&f=image"
  ],
  "boundaryRepresents": "Approximately 104 mapped state-forest upland acres after removing wetlands and roadside margins. A conservative area guide, not the legal boundary or an individual site.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan DNR documents dispersed camping in this compartment. General state forest dispersed rules apply to eligible state ground, subject to posted restrictions.",
  "caution": "Use the county-mapped Buckler Road approach off County Road 581. Winter access and legal parking are not verified. This is a walk-in scouting guide, not a roadside campsite or RV pad.",
  "rulesDetails": [
    "Use legal parking and walk in; do not camp or block the road or any gate.",
    "Follow Michigan dispersed camping rules, including the free on-site registration and the distance from a state forest campground.",
    "Check current road and forestry conditions and obey all signed access restrictions."
  ],
  "lastChecked": "2026-12-18",
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Conservative state-forest upland guide (MiFI stand 19)"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -87.727438,
                46.135903
              ],
              [
                -87.727668,
                46.136259
              ],
              [
                -87.72814,
                46.136423
              ],
              [
                -87.728355,
                46.136943
              ],
              [
                -87.72844,
                46.137017
              ],
              [
                -87.728741,
                46.137114
              ],
              [
                -87.728902,
                46.137003
              ],
              [
                -87.729427,
                46.136824
              ],
              [
                -87.729728,
                46.136921
              ],
              [
                -87.729932,
                46.136906
              ],
              [
                -87.730511,
                46.137107
              ],
              [
                -87.730759,
                46.137095
              ],
              [
                -87.731208,
                46.137644
              ],
              [
                -87.731687,
                46.138487
              ],
              [
                -87.731793,
                46.138738
              ],
              [
                -87.73178,
                46.139396
              ],
              [
                -87.731861,
                46.139631
              ],
              [
                -87.731962,
                46.139788
              ],
              [
                -87.732508,
                46.140292
              ],
              [
                -87.732573,
                46.140578
              ],
              [
                -87.731301,
                46.140539
              ],
              [
                -87.730933,
                46.140625
              ],
              [
                -87.730761,
                46.140727
              ],
              [
                -87.730392,
                46.141157
              ],
              [
                -87.729776,
                46.141663
              ],
              [
                -87.72916,
                46.142003
              ],
              [
                -87.727636,
                46.14274
              ],
              [
                -87.727315,
                46.142848
              ],
              [
                -87.727133,
                46.142856
              ],
              [
                -87.72577,
                46.142729
              ],
              [
                -87.725513,
                46.14274
              ],
              [
                -87.725077,
                46.142833
              ],
              [
                -87.724813,
                46.142857
              ],
              [
                -87.724599,
                46.142681
              ],
              [
                -87.723832,
                46.142328
              ],
              [
                -87.723413,
                46.142228
              ],
              [
                -87.722861,
                46.142165
              ],
              [
                -87.721322,
                46.141761
              ],
              [
                -87.721158,
                46.141499
              ],
              [
                -87.721035,
                46.141429
              ],
              [
                -87.72082,
                46.141399
              ],
              [
                -87.720745,
                46.141243
              ],
              [
                -87.720429,
                46.14105
              ],
              [
                -87.720445,
                46.140931
              ],
              [
                -87.7206,
                46.140819
              ],
              [
                -87.720611,
                46.140671
              ],
              [
                -87.720542,
                46.140494
              ],
              [
                -87.720713,
                46.140395
              ],
              [
                -87.720759,
                46.140322
              ],
              [
                -87.720942,
                46.140274
              ],
              [
                -87.721015,
                46.140135
              ],
              [
                -87.721176,
                46.13999
              ],
              [
                -87.721519,
                46.139827
              ],
              [
                -87.721503,
                46.139734
              ],
              [
                -87.721578,
                46.139582
              ],
              [
                -87.72204,
                46.1395
              ],
              [
                -87.722272,
                46.139415
              ],
              [
                -87.722294,
                46.138936
              ],
              [
                -87.722358,
                46.138721
              ],
              [
                -87.722422,
                46.138661
              ],
              [
                -87.722852,
                46.138483
              ],
              [
                -87.723281,
                46.138408
              ],
              [
                -87.723367,
                46.138416
              ],
              [
                -87.723452,
                46.138475
              ],
              [
                -87.723623,
                46.138653
              ],
              [
                -87.723778,
                46.138641
              ],
              [
                -87.724411,
                46.138243
              ],
              [
                -87.724566,
                46.137946
              ],
              [
                -87.724824,
                46.137846
              ],
              [
                -87.724915,
                46.137775
              ],
              [
                -87.725291,
                46.137686
              ],
              [
                -87.72587,
                46.13779
              ],
              [
                -87.726224,
                46.137708
              ],
              [
                -87.726313,
                46.137733
              ],
              [
                -87.726682,
                46.137598
              ],
              [
                -87.726735,
                46.137538
              ],
              [
                -87.726735,
                46.137479
              ],
              [
                -87.726586,
                46.137349
              ],
              [
                -87.726552,
                46.137254
              ],
              [
                -87.726549,
                46.136938
              ],
              [
                -87.726644,
                46.136739
              ],
              [
                -87.726623,
                46.136557
              ],
              [
                -87.726505,
                46.136472
              ],
              [
                -87.72636,
                46.136427
              ],
              [
                -87.725915,
                46.13642
              ],
              [
                -87.725652,
                46.136386
              ],
              [
                -87.725432,
                46.136315
              ],
              [
                -87.725024,
                46.136312
              ],
              [
                -87.724729,
                46.136267
              ],
              [
                -87.724783,
                46.136074
              ],
              [
                -87.724928,
                46.135921
              ],
              [
                -87.725202,
                46.135808
              ],
              [
                -87.725322,
                46.135858
              ],
              [
                -87.725575,
                46.135879
              ],
              [
                -87.72575,
                46.13601
              ],
              [
                -87.725967,
                46.136089
              ],
              [
                -87.726326,
                46.135927
              ],
              [
                -87.726482,
                46.135791
              ],
              [
                -87.726542,
                46.135663
              ],
              [
                -87.72667,
                46.135654
              ],
              [
                -87.726801,
                46.135741
              ],
              [
                -87.727037,
                46.135738
              ],
              [
                -87.727255,
                46.135853
              ],
              [
                -87.727438,
                46.135903
              ]
            ]
          ]
        }
      }
    ]
  }
},
{
  "id": "mi-dickinson-calumet-mine-road-dispersed-area",
  "name": "Calumet Mine Road Uplands — Dispersed Camping Area",
  "stateCode": "MI",
  "county": "Dickinson",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-dispersed-camping-rule-area",
  "status": "available",
  "sourceName": "Michigan DNR Crystal Falls Compartment 12077 and state surface/road GIS",
  "sourceUrl": "https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/Cmpt_Reviews/Crystal_Falls/2025/cry077_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack",
  "sourceUrls": [
    "https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/Cmpt_Reviews/Crystal_Falls/2025/cry077_comp_info.pdf#page=2",
    "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack",
    "https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/NonDNR_Roads/FeatureServer/0/136044",
    "https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/NonDNR_Roads/FeatureServer/0/591392",
    "https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export?bbox=-87.905,45.944,-87.889,45.9545&bboxSR=4326&imageSR=4326&size=1050,880&format=jpg&f=image"
  ],
  "boundaryRepresents": "Approximately 25 acres of mapped state-forest upland near the seasonal public county road, after excluding road, water, wetland and conservation margins. Conservative guide, not the legal camping boundary.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "DNR documents current dispersed camping in the forest compartment. Camp only on eligible state forest land under current rules and postings.",
  "caution": "Seasonal Calumet Mine Road is the public approach. Scout the upland on foot from legal parking; no verified overnight pullout, roadside parking, trailer clearance or winter access. Do not assume private side roads are open.",
  "rulesDetails": [
    "Foot-scouting area, not a campsite, trailhead, mine site or parking area. Do not park on or obstruct roadways, gates or fire access.",
    "Follow Michigan dispersed camping rules and any local signs; post the free registration and respect the required distance from a state forest campground.",
    "Wetlands, conservation areas and roadside space were excluded for this guide. Check all posted boundaries and current restrictions on the ground."
  ],
  "lastChecked": "2026-12-18",
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Conservative state-forest upland guide (MiFI stand 15)"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -87.895618,
                45.949189
              ],
              [
                -87.89593,
                45.949368
              ],
              [
                -87.896595,
                45.949346
              ],
              [
                -87.896927,
                45.949159
              ],
              [
                -87.897142,
                45.949144
              ],
              [
                -87.897303,
                45.949264
              ],
              [
                -87.897593,
                45.949331
              ],
              [
                -87.897656,
                45.949314
              ],
              [
                -87.897743,
                45.949388
              ],
              [
                -87.89787,
                45.94942
              ],
              [
                -87.898851,
                45.949383
              ],
              [
                -87.899361,
                45.949465
              ],
              [
                -87.900612,
                45.949457
              ],
              [
                -87.902238,
                45.949516
              ],
              [
                -87.902074,
                45.949684
              ],
              [
                -87.901703,
                45.950234
              ],
              [
                -87.901507,
                45.9506
              ],
              [
                -87.901573,
                45.950741
              ],
              [
                -87.90126,
                45.950763
              ],
              [
                -87.901052,
                45.950872
              ],
              [
                -87.900826,
                45.951065
              ],
              [
                -87.900735,
                45.951065
              ],
              [
                -87.900043,
                45.950909
              ],
              [
                -87.899796,
                45.950767
              ],
              [
                -87.899592,
                45.950715
              ],
              [
                -87.89942,
                45.950715
              ],
              [
                -87.89927,
                45.9508
              ],
              [
                -87.89919,
                45.95114
              ],
              [
                -87.899136,
                45.951199
              ],
              [
                -87.898986,
                45.951274
              ],
              [
                -87.898522,
                45.951411
              ],
              [
                -87.898317,
                45.951359
              ],
              [
                -87.898066,
                45.95116
              ],
              [
                -87.897722,
                45.951063
              ],
              [
                -87.897188,
                45.951123
              ],
              [
                -87.896989,
                45.951177
              ],
              [
                -87.896768,
                45.951052
              ],
              [
                -87.895854,
                45.950872
              ],
              [
                -87.895289,
                45.950697
              ],
              [
                -87.895119,
                45.950693
              ],
              [
                -87.894655,
                45.950488
              ],
              [
                -87.894753,
                45.950005
              ],
              [
                -87.894729,
                45.949911
              ],
              [
                -87.894481,
                45.949563
              ],
              [
                -87.893801,
                45.949178
              ],
              [
                -87.893709,
                45.949095
              ],
              [
                -87.895159,
                45.949011
              ],
              [
                -87.895211,
                45.949107
              ],
              [
                -87.895618,
                45.949189
              ]
            ]
          ]
        }
      }
    ]
  }
},
{
  "id": "mi-big-island-lake-wilderness-canoe-hike-camping-area",
  "name": "Big Island Lake Wilderness — Canoe and Hike-In Camping",
  "stateCode": "MI",
  "county": "Schoolcraft",
  "category": "Federal Areas · Boat / Backpack",
  "campingLayer": "boat-backpack",
  "opportunityKind": "official-designated-backcountry-camping-area-guide",
  "status": "available",
  "sourceName": "USDA Forest Service wilderness boundary and official campsite map",
  "sourceUrl": "https://store.avenza.com/products/hiawatha-nf-big-island-lake-wilderness-us-forest-service-r9-map",
  "rulesSourceUrl": "https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest",
  "boundarySourceUrl": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_Wilderness_01/MapServer/0/40",
  "sourceUrls": [
    "https://store.avenza.com/products/hiawatha-nf-big-island-lake-wilderness-us-forest-service-r9-map",
    "https://content.govdelivery.com/attachments/MIDNR/2019/09/23/file_attachments/1290731/big-island-lake-wilderness.pdf",
    "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_Wilderness_01/MapServer/0/40",
    "https://wilderness.net/GIS/Big_Island_Lake.zip",
    "https://apnmedia.com/wp-content/uploads/2025/07/amnf.pdf#page=17"
  ],
  "boundaryRepresents": "Simplified official Forest Service wilderness boundary. It is a guide to the designated camping system, not a permission or campsite boundary.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "The Forest Service documents 12 designated primitive campsites in this wilderness. Use designated sites shown on the agency map; this outline is not authority to camp anywhere inside it.",
  "caution": "Paddle, portage or hike to a designated site. No drive-in campsite, RV camping or overnight parking is represented. Some approach roads are seasonally gated; check the current motor vehicle use map and postings.",
  "rulesDetails": [
    "Bring or treat your drinking water and pack out trash. Portage your boat and gear by hand; no motorized or mechanized equipment within the wilderness.",
    "The Forest Service regional guide describes camping without reservations or permits; check current orders and site conditions before travel.",
    "Use the linked official camping map to find designated sites and legal approaches; markers for individual sites were not added."
  ],
  "lastChecked": "2026-12-18",
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "USDA Forest Service wilderness boundary, feature 40"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -86.533812,
                46.249434
              ],
              [
                -86.536102,
                46.250264
              ],
              [
                -86.537876,
                46.251139
              ],
              [
                -86.538582,
                46.251358
              ],
              [
                -86.538951,
                46.251305
              ],
              [
                -86.542866,
                46.249571
              ],
              [
                -86.544728,
                46.249456
              ],
              [
                -86.544961,
                46.249551
              ],
              [
                -86.546198,
                46.250794
              ],
              [
                -86.54737,
                46.251308
              ],
              [
                -86.547936,
                46.251395
              ],
              [
                -86.549795,
                46.250865
              ],
              [
                -86.553221,
                46.25056
              ],
              [
                -86.556683,
                46.249789
              ],
              [
                -86.55827,
                46.249644
              ],
              [
                -86.558559,
                46.249426
              ],
              [
                -86.559159,
                46.249282
              ],
              [
                -86.559358,
                46.248305
              ],
              [
                -86.560815,
                46.247402
              ],
              [
                -86.562172,
                46.245585
              ],
              [
                -86.563281,
                46.244992
              ],
              [
                -86.564293,
                46.244986
              ],
              [
                -86.564545,
                46.244936
              ],
              [
                -86.564546,
                46.2448
              ],
              [
                -86.563674,
                46.243905
              ],
              [
                -86.561796,
                46.242704
              ],
              [
                -86.561562,
                46.242028
              ],
              [
                -86.561387,
                46.241852
              ],
              [
                -86.56046,
                46.242154
              ],
              [
                -86.559747,
                46.242116
              ],
              [
                -86.559159,
                46.241803
              ],
              [
                -86.557956,
                46.240868
              ],
              [
                -86.556445,
                46.240158
              ],
              [
                -86.553927,
                46.238592
              ],
              [
                -86.549937,
                46.234525
              ],
              [
                -86.548881,
                46.232366
              ],
              [
                -86.548293,
                46.231827
              ],
              [
                -86.542835,
                46.228687
              ],
              [
                -86.539663,
                46.22764
              ],
              [
                -86.537845,
                46.226356
              ],
              [
                -86.534142,
                46.222011
              ],
              [
                -86.533332,
                46.221323
              ],
              [
                -86.531926,
                46.220405
              ],
              [
                -86.528744,
                46.21527
              ],
              [
                -86.527868,
                46.214694
              ],
              [
                -86.522477,
                46.21175
              ],
              [
                -86.519477,
                46.208386
              ],
              [
                -86.518018,
                46.207674
              ],
              [
                -86.517416,
                46.20709
              ],
              [
                -86.515719,
                46.206033
              ],
              [
                -86.513537,
                46.204263
              ],
              [
                -86.510931,
                46.201329
              ],
              [
                -86.510241,
                46.200142
              ],
              [
                -86.509339,
                46.199081
              ],
              [
                -86.507906,
                46.19787
              ],
              [
                -86.50481,
                46.195611
              ],
              [
                -86.503592,
                46.194983
              ],
              [
                -86.503025,
                46.194839
              ],
              [
                -86.492516,
                46.194714
              ],
              [
                -86.491967,
                46.19459
              ],
              [
                -86.491117,
                46.194106
              ],
              [
                -86.490271,
                46.19341
              ],
              [
                -86.489599,
                46.192495
              ],
              [
                -86.489469,
                46.191515
              ],
              [
                -86.488296,
                46.190358
              ],
              [
                -86.486998,
                46.188108
              ],
              [
                -86.485226,
                46.186801
              ],
              [
                -86.483094,
                46.186776
              ],
              [
                -86.480758,
                46.187118
              ],
              [
                -86.478083,
                46.18677
              ],
              [
                -86.474173,
                46.186079
              ],
              [
                -86.473249,
                46.18573
              ],
              [
                -86.472487,
                46.185599
              ],
              [
                -86.468852,
                46.185938
              ],
              [
                -86.465008,
                46.187211
              ],
              [
                -86.459508,
                46.187832
              ],
              [
                -86.459567,
                46.190551
              ],
              [
                -86.459797,
                46.193581
              ],
              [
                -86.460248,
                46.193997
              ],
              [
                -86.461561,
                46.19576
              ],
              [
                -86.462145,
                46.196621
              ],
              [
                -86.462401,
                46.197236
              ],
              [
                -86.462415,
                46.198674
              ],
              [
                -86.461999,
                46.200307
              ],
              [
                -86.462042,
                46.200897
              ],
              [
                -86.462238,
                46.201385
              ],
              [
                -86.463202,
                46.202403
              ],
              [
                -86.463974,
                46.204259
              ],
              [
                -86.466327,
                46.207071
              ],
              [
                -86.467176,
                46.207514
              ],
              [
                -86.468807,
                46.207933
              ],
              [
                -86.469525,
                46.208395
              ],
              [
                -86.471822,
                46.21089
              ],
              [
                -86.472445,
                46.212269
              ],
              [
                -86.472625,
                46.212431
              ],
              [
                -86.474533,
                46.213356
              ],
              [
                -86.476959,
                46.21396
              ],
              [
                -86.479205,
                46.215
              ],
              [
                -86.483283,
                46.216435
              ],
              [
                -86.485437,
                46.217635
              ],
              [
                -86.488726,
                46.218188
              ],
              [
                -86.489775,
                46.21865
              ],
              [
                -86.490261,
                46.219098
              ],
              [
                -86.490528,
                46.219562
              ],
              [
                -86.490575,
                46.220128
              ],
              [
                -86.490313,
                46.220817
              ],
              [
                -86.490319,
                46.221564
              ],
              [
                -86.490869,
                46.221708
              ],
              [
                -86.492272,
                46.222362
              ],
              [
                -86.492751,
                46.222859
              ],
              [
                -86.494103,
                46.223648
              ],
              [
                -86.494665,
                46.224215
              ],
              [
                -86.495052,
                46.224434
              ],
              [
                -86.495454,
                46.225681
              ],
              [
                -86.495414,
                46.225946
              ],
              [
                -86.495002,
                46.226404
              ],
              [
                -86.495037,
                46.226745
              ],
              [
                -86.495883,
                46.228073
              ],
              [
                -86.495908,
                46.229113
              ],
              [
                -86.496539,
                46.229628
              ],
              [
                -86.497538,
                46.230868
              ],
              [
                -86.498051,
                46.23106
              ],
              [
                -86.498322,
                46.231561
              ],
              [
                -86.499146,
                46.23176
              ],
              [
                -86.499655,
                46.232075
              ],
              [
                -86.500265,
                46.232164
              ],
              [
                -86.500734,
                46.232367
              ],
              [
                -86.50102,
                46.232666
              ],
              [
                -86.501389,
                46.23362
              ],
              [
                -86.501716,
                46.233932
              ],
              [
                -86.503273,
                46.234545
              ],
              [
                -86.504179,
                46.234674
              ],
              [
                -86.505655,
                46.23516
              ],
              [
                -86.506153,
                46.235422
              ],
              [
                -86.50653,
                46.235783
              ],
              [
                -86.506945,
                46.235925
              ],
              [
                -86.5075,
                46.236655
              ],
              [
                -86.509517,
                46.238552
              ],
              [
                -86.50985,
                46.239249
              ],
              [
                -86.509841,
                46.239536
              ],
              [
                -86.510106,
                46.239756
              ],
              [
                -86.511418,
                46.240245
              ],
              [
                -86.5149,
                46.240719
              ],
              [
                -86.516934,
                46.241613
              ],
              [
                -86.519819,
                46.242293
              ],
              [
                -86.525478,
                46.244092
              ],
              [
                -86.526119,
                46.244455
              ],
              [
                -86.526316,
                46.24482
              ],
              [
                -86.526565,
                46.245866
              ],
              [
                -86.52676,
                46.2461
              ],
              [
                -86.528097,
                46.247043
              ],
              [
                -86.528591,
                46.247605
              ],
              [
                -86.529485,
                46.247969
              ],
              [
                -86.530156,
                46.24804
              ],
              [
                -86.531753,
                46.248489
              ],
              [
                -86.533812,
                46.249434
              ]
            ]
          ]
        }
      }
    ]
  }
},
{
  "id": "mi-rock-river-canyon-wilderness-backpack-area",
  "name": "Rock River Canyon Wilderness — Backpack Camping Area",
  "stateCode": "MI",
  "category": "Federal Areas · Backpack camping",
  "campingLayer": "boat-backpack",
  "opportunityKind": "official-backpack-camping-rule-area",
  "status": "available",
  "sourceName": "USDA Forest Service wilderness boundary; North Country Trail Association route guide",
  "sourceUrl": "https://northcountrytrail.org/files/chapters/mac/Segment%20Guide_NCTA%20Marquette%20Area%20Chapter-2023.pdf#page=5",
  "rulesSourceUrl": "https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest",
  "boundaryRepresents": "Official Forest Service wilderness outline (EDW feature 379), not a camping boundary, campsite, or access route.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "The local North Country Trail chapter documents hike-in dispersed camping on the wilderness side of Cole Creek Road. Forest orders and local postings apply.",
  "caution": "Hike in. No drive-in camping inside the wilderness. This outline does not show private land, local closures or research-area restrictions. Do not use the Eben Ice Caves parking area as a campsite or assume it is an overnight approach.",
  "rulesDetails": [
    "Camp only on eligible public land with legal access. Land north of Cole Creek Road may be private.",
    "Stay at least 50 feet from water unless posted otherwise, and obey closures and No Camping signs.",
    "General Forest Service limit: 16 consecutive days at one dispersed location. No vehicles or wheeled carts in the wilderness."
  ],
  "lastChecked": "2026-12-17",
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "USDA Forest Service wilderness boundary"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -86.957782,
                46.421716
              ],
              [
                -86.958131,
                46.422217
              ],
              [
                -86.958445,
                46.42267
              ],
              [
                -86.958653,
                46.422976
              ],
              [
                -86.958861,
                46.423192
              ],
              [
                -86.959434,
                46.423634
              ],
              [
                -86.959557,
                46.42373
              ],
              [
                -86.959578,
                46.423746
              ],
              [
                -86.95971,
                46.423849
              ],
              [
                -86.960058,
                46.42412
              ],
              [
                -86.960526,
                46.424489
              ],
              [
                -86.960619,
                46.424553
              ],
              [
                -86.960626,
                46.424558
              ],
              [
                -86.960955,
                46.424786
              ],
              [
                -86.961541,
                46.425164
              ],
              [
                -86.962087,
                46.425452
              ],
              [
                -86.963037,
                46.425993
              ],
              [
                -86.963804,
                46.426407
              ],
              [
                -86.964377,
                46.426803
              ],
              [
                -86.964702,
                46.427055
              ],
              [
                -86.965031,
                46.427364
              ],
              [
                -86.965034,
                46.427367
              ],
              [
                -86.965287,
                46.427604
              ],
              [
                -86.965853,
                46.428153
              ],
              [
                -86.965864,
                46.428165
              ],
              [
                -86.966093,
                46.428387
              ],
              [
                -86.966328,
                46.428594
              ],
              [
                -86.966367,
                46.428531
              ],
              [
                -86.966523,
                46.428144
              ],
              [
                -86.966758,
                46.42747
              ],
              [
                -86.966795,
                46.42737
              ],
              [
                -86.966795,
                46.42737
              ],
              [
                -86.966992,
                46.426849
              ],
              [
                -86.967279,
                46.426003
              ],
              [
                -86.967397,
                46.42549
              ],
              [
                -86.967449,
                46.425121
              ],
              [
                -86.967736,
                46.42441
              ],
              [
                -86.967879,
                46.424113
              ],
              [
                -86.968074,
                46.42387
              ],
              [
                -86.968265,
                46.42376
              ],
              [
                -86.968273,
                46.423755
              ],
              [
                -86.9684,
                46.423681
              ],
              [
                -86.968946,
                46.423493
              ],
              [
                -86.969896,
                46.423322
              ],
              [
                -86.970599,
                46.42325
              ],
              [
                -86.970629,
                46.423247
              ],
              [
                -86.970856,
                46.423226
              ],
              [
                -86.971065,
                46.423206
              ],
              [
                -86.971084,
                46.423204
              ],
              [
                -86.971263,
                46.423187
              ],
              [
                -86.971523,
                46.423142
              ],
              [
                -86.971614,
                46.423124
              ],
              [
                -86.971679,
                46.423097
              ],
              [
                -86.971705,
                46.423061
              ],
              [
                -86.971849,
                46.422845
              ],
              [
                -86.971992,
                46.422683
              ],
              [
                -86.972086,
                46.422609
              ],
              [
                -86.972174,
                46.422539
              ],
              [
                -86.972343,
                46.422467
              ],
              [
                -86.972578,
                46.422405
              ],
              [
                -86.972916,
                46.422387
              ],
              [
                -86.973202,
                46.422414
              ],
              [
                -86.973423,
                46.42245
              ],
              [
                -86.973658,
                46.422522
              ],
              [
                -86.97397,
                46.422648
              ],
              [
                -86.974243,
                46.422702
              ],
              [
                -86.974386,
                46.422873
              ],
              [
                -86.97462,
                46.423125
              ],
              [
                -86.974815,
                46.423413
              ],
              [
                -86.974888,
                46.423502
              ],
              [
                -86.975104,
                46.423765
              ],
              [
                -86.975106,
                46.423767
              ],
              [
                -86.975362,
                46.423962
              ],
              [
                -86.975469,
                46.424027
              ],
              [
                -86.975674,
                46.424151
              ],
              [
                -86.975895,
                46.424241
              ],
              [
                -86.976246,
                46.424403
              ],
              [
                -86.976303,
                46.424423
              ],
              [
                -86.97632,
                46.424429
              ],
              [
                -86.97665,
                46.424547
              ],
              [
                -86.977157,
                46.424637
              ],
              [
                -86.977652,
                46.424675
              ],
              [
                -86.977756,
                46.424683
              ],
              [
                -86.977947,
                46.424683
              ],
              [
                -86.978133,
                46.424683
              ],
              [
                -86.978498,
                46.424665
              ],
              [
                -86.979213,
                46.424611
              ],
              [
                -86.98015,
                46.42462
              ],
              [
                -86.980606,
                46.424593
              ],
              [
                -86.980905,
                46.424575
              ],
              [
                -86.981269,
                46.424566
              ],
              [
                -86.98154,
                46.424613
              ],
              [
                -86.981554,
                46.424615
              ],
              [
                -86.981634,
                46.424629
              ],
              [
                -86.981998,
                46.424791
              ],
              [
                -86.982414,
                46.425052
              ],
              [
                -86.98274,
                46.425439
              ],
              [
                -86.982805,
                46.425475
              ],
              [
                -86.982922,
                46.425511
              ],
              [
                -86.983078,
                46.425511
              ],
              [
                -86.983182,
                46.425484
              ],
              [
                -86.983377,
                46.42543
              ],
              [
                -86.983415,
                46.425419
              ],
              [
                -86.98369,
                46.42534
              ],
              [
                -86.984041,
                46.425341
              ],
              [
                -86.984523,
                46.425332
              ],
              [
                -86.984626,
                46.425325
              ],
              [
                -86.984926,
                46.425305
              ],
              [
                -86.985499,
                46.425224
              ],
              [
                -86.985785,
                46.425179
              ],
              [
                -86.986232,
                46.425125
              ],
              [
                -86.986462,
                46.425098
              ],
              [
                -86.986778,
                46.425062
              ],
              [
                -86.986789,
                46.425061
              ],
              [
                -86.987177,
                46.425017
              ],
              [
                -86.987594,
                46.425017
              ],
              [
                -86.987854,
                46.425161
              ],
              [
                -86.987971,
                46.425287
              ],
              [
                -86.988062,
                46.42535
              ],
              [
                -86.988297,
                46.425458
              ],
              [
                -86.988518,
                46.425557
              ],
              [
                -86.988908,
                46.425827
              ],
              [
                -86.98939,
                46.426214
              ],
              [
                -86.989507,
                46.42643
              ],
              [
                -86.989598,
                46.426619
              ],
              [
                -86.98978,
                46.427015
              ],
              [
                -86.989741,
                46.427267
              ],
              [
                -86.989676,
                46.427396
              ],
              [
                -86.989673,
                46.427401
              ],
              [
                -86.989637,
                46.427474
              ],
              [
                -86.989571,
                46.427672
              ],
              [
                -86.989571,
                46.427699
              ],
              [
                -86.989676,
                46.427681
              ],
              [
                -86.989923,
                46.427645
              ],
              [
                -86.990222,
                46.427663
              ],
              [
                -86.990561,
                46.427771
              ],
              [
                -86.990899,
                46.427888
              ],
              [
                -86.991122,
                46.427915
              ],
              [
                -86.991125,
                46.427396
              ],
              [
                -86.991144,
                46.423771
              ],
              [
                -86.991162,
                46.420146
              ],
              [
                -86.991133,
                46.416563
              ],
              [
                -86.991103,
                46.412938
              ],
              [
                -86.99107,
                46.409313
              ],
              [
                -86.991037,
                46.405688
              ],
              [
                -86.990999,
                46.40204
              ],
              [
                -86.99096,
                46.398393
              ],
              [
                -86.990921,
                46.394752
              ],
              [
                -86.990881,
                46.391111
              ],
              [
                -86.990842,
                46.38747
              ],
              [
                -86.990802,
                46.383829
              ],
              [
                -86.986453,
                46.383827
              ],
              [
                -86.981281,
                46.383824
              ],
              [
                -86.976099,
                46.383822
              ],
              [
                -86.970916,
                46.383819
              ],
              [
                -86.965648,
                46.383812
              ],
              [
                -86.96038,
                46.383805
              ],
              [
                -86.96035,
                46.380181
              ],
              [
                -86.96032,
                46.376557
              ],
              [
                -86.955072,
                46.376545
              ],
              [
                -86.949824,
                46.376533
              ],
              [
                -86.944619,
                46.376534
              ],
              [
                -86.939414,
                46.376535
              ],
              [
                -86.934209,
                46.376536
              ],
              [
                -86.929004,
                46.376537
              ],
              [
                -86.923786,
                46.376534
              ],
              [
                -86.921713,
                46.376532
              ],
              [
                -86.921606,
                46.376926
              ],
              [
                -86.921384,
                46.377528
              ],
              [
                -86.921097,
                46.378176
              ],
              [
                -86.920745,
                46.379004
              ],
              [
                -86.920592,
                46.379389
              ],
              [
                -86.92051,
                46.379598
              ],
              [
                -86.920493,
                46.379638
              ],
              [
                -86.920276,
                46.380151
              ],
              [
                -86.920253,
                46.380207
              ],
              [
                -86.920066,
                46.38065
              ],
              [
                -86.919649,
                46.381622
              ],
              [
                -86.919205,
                46.382602
              ],
              [
                -86.919009,
                46.383043
              ],
              [
                -86.918918,
                46.383358
              ],
              [
                -86.918865,
                46.383736
              ],
              [
                -86.918854,
                46.383769
              ],
              [
                -86.918837,
                46.383821
              ],
              [
                -86.9188,
                46.383934
              ],
              [
                -86.918722,
                46.384141
              ],
              [
                -86.918633,
                46.384269
              ],
              [
                -86.918618,
                46.384291
              ],
              [
                -86.918591,
                46.38433
              ],
              [
                -86.918252,
                46.384834
              ],
              [
                -86.917901,
                46.385283
              ],
              [
                -86.917809,
                46.385427
              ],
              [
                -86.917575,
                46.385643
              ],
              [
                -86.917367,
                46.385832
              ],
              [
                -86.917158,
                46.386003
              ],
              [
                -86.916976,
                46.386174
              ],
              [
                -86.916859,
                46.386389
              ],
              [
                -86.916637,
                46.386803
              ],
              [
                -86.916359,
                46.387385
              ],
              [
                -86.916338,
                46.387429
              ],
              [
                -86.916328,
                46.387451
              ],
              [
                -86.916285,
                46.387541
              ],
              [
                -86.91588,
                46.38863
              ],
              [
                -86.915654,
                46.389322
              ],
              [
                -86.915592,
                46.389511
              ],
              [
                -86.915555,
                46.38971
              ],
              [
                -86.915553,
                46.389718
              ],
              [
                -86.91554,
                46.389997
              ],
              [
                -86.915541,
                46.390057
              ],
              [
                -86.915552,
                46.390402
              ],
              [
                -86.91559,
                46.390879
              ],
              [
                -86.915606,
                46.391003
              ],
              [
                -86.915611,
                46.391045
              ],
              [
                -86.915612,
                46.391054
              ],
              [
                -86.915667,
                46.391491
              ],
              [
                -86.915719,
                46.391986
              ],
              [
                -86.915732,
                46.391995
              ],
              [
                -86.916213,
                46.392194
              ],
              [
                -86.916551,
                46.392329
              ],
              [
                -86.916873,
                46.392421
              ],
              [
                -86.917058,
                46.392473
              ],
              [
                -86.917474,
                46.392581
              ],
              [
                -86.918669,
                46.392827
              ],
              [
                -86.918688,
                46.392831
              ],
              [
                -86.918748,
                46.392843
              ],
              [
                -86.919944,
                46.393087
              ],
              [
                -86.920425,
                46.393204
              ],
              [
                -86.920893,
                46.393358
              ],
              [
                -86.921946,
                46.393673
              ],
              [
                -86.922869,
                46.393953
              ],
              [
                -86.923895,
                46.394285
              ],
              [
                -86.923912,
                46.394291
              ],
              [
                -86.923944,
                46.394301
              ],
              [
                -86.924234,
                46.394395
              ],
              [
                -86.925017,
                46.394635
              ],
              [
                -86.925027,
                46.394638
              ],
              [
                -86.925266,
                46.394709
              ],
              [
                -86.926158,
                46.394972
              ],
              [
                -86.927224,
                46.395306
              ],
              [
                -86.927666,
                46.395414
              ],
              [
                -86.928004,
                46.395504
              ],
              [
                -86.928434,
                46.395586
              ],
              [
                -86.928815,
                46.395681
              ],
              [
                -86.929121,
                46.395757
              ],
              [
                -86.929137,
                46.395761
              ],
              [
                -86.929164,
                46.395768
              ],
              [
                -86.929591,
                46.395874
              ],
              [
                -86.93015,
                46.396019
              ],
              [
                -86.930748,
                46.396307
              ],
              [
                -86.931008,
                46.39646
              ],
              [
                -86.931174,
                46.396601
              ],
              [
                -86.931411,
                46.396802
              ],
              [
                -86.931761,
                46.397099
              ],
              [
                -86.932112,
                46.397532
              ],
              [
                -86.932663,
                46.398268
              ],
              [
                -86.932686,
                46.3983
              ],
              [
                -86.932722,
                46.398348
              ],
              [
                -86.932852,
                46.398522
              ],
              [
                -86.932943,
                46.39863
              ],
              [
                -86.933333,
                46.399224
              ],
              [
                -86.934047,
                46.400143
              ],
              [
                -86.934301,
                46.400504
              ],
              [
                -86.934378,
                46.400612
              ],
              [
                -86.93438,
                46.400616
              ],
              [
                -86.934839,
                46.401268
              ],
              [
                -86.935299,
                46.401895
              ],
              [
                -86.935353,
                46.401969
              ],
              [
                -86.935605,
                46.402312
              ],
              [
                -86.936644,
                46.403699
              ],
              [
                -86.936865,
                46.404041
              ],
              [
                -86.937463,
                46.404851
              ],
              [
                -86.937976,
                46.405522
              ],
              [
                -86.937996,
                46.405549
              ],
              [
                -86.938027,
                46.405589
              ],
              [
                -86.938034,
                46.405598
              ],
              [
                -86.938385,
                46.405968
              ],
              [
                -86.938762,
                46.406337
              ],
              [
                -86.939035,
                46.406535
              ],
              [
                -86.939477,
                46.406796
              ],
              [
                -86.939641,
                46.406899
              ],
              [
                -86.939645,
                46.406901
              ],
              [
                -86.941453,
                46.40803
              ],
              [
                -86.942353,
                46.408583
              ],
              [
                -86.942975,
                46.408965
              ],
              [
                -86.943162,
                46.40908
              ],
              [
                -86.943283,
                46.409154
              ],
              [
                -86.943286,
                46.409156
              ],
              [
                -86.943367,
                46.409205
              ],
              [
                -86.944887,
                46.410138
              ],
              [
                -86.944893,
                46.410142
              ],
              [
                -86.945444,
                46.41048
              ],
              [
                -86.946615,
                46.411155
              ],
              [
                -86.947551,
                46.411714
              ],
              [
                -86.947616,
                46.41175
              ],
              [
                -86.947863,
                46.411876
              ],
              [
                -86.947871,
                46.411879
              ],
              [
                -86.948331,
                46.412056
              ],
              [
                -86.949502,
                46.412461
              ],
              [
                -86.949992,
                46.412645
              ],
              [
                -86.950129,
                46.412696
              ],
              [
                -86.95014,
                46.4127
              ],
              [
                -86.950152,
                46.412705
              ],
              [
                -86.950275,
                46.41279
              ],
              [
                -86.950319,
                46.41282
              ],
              [
                -86.95049,
                46.412939
              ],
              [
                -86.950776,
                46.413155
              ],
              [
                -86.950832,
                46.413209
              ],
              [
                -86.951777,
                46.414127
              ],
              [
                -86.952635,
                46.414983
              ],
              [
                -86.952804,
                46.415199
              ],
              [
                -86.952908,
                46.415388
              ],
              [
                -86.952947,
                46.415577
              ],
              [
                -86.952986,
                46.415937
              ],
              [
                -86.95305,
                46.416234
              ],
              [
                -86.953113,
                46.416419
              ],
              [
                -86.953122,
                46.416446
              ],
              [
                -86.95318,
                46.416621
              ],
              [
                -86.953388,
                46.416945
              ],
              [
                -86.953661,
                46.417215
              ],
              [
                -86.954337,
                46.41789
              ],
              [
                -86.954519,
                46.418061
              ],
              [
                -86.954753,
                46.418259
              ],
              [
                -86.955039,
                46.418457
              ],
              [
                -86.955364,
                46.418698
              ],
              [
                -86.955375,
                46.418706
              ],
              [
                -86.955403,
                46.418727
              ],
              [
                -86.955898,
                46.419142
              ],
              [
                -86.956145,
                46.419367
              ],
              [
                -86.95647,
                46.419745
              ],
              [
                -86.956707,
                46.420108
              ],
              [
                -86.956718,
                46.420125
              ],
              [
                -86.956722,
                46.420131
              ],
              [
                -86.956782,
                46.420222
              ],
              [
                -86.957431,
                46.421158
              ],
              [
                -86.957782,
                46.421716
              ]
            ]
          ]
        }
      }
    ]
  }
},
{
  "id": "mi-bay-de-noc-grand-island-south-assembly-camping-area",
  "name": "Bay de Noc–Grand Island Trail — South Assembly Camping Area",
  "stateCode": "MI",
  "category": "Federal Areas · Equestrian and backpack camping",
  "campingLayer": "boat-backpack",
  "opportunityKind": "official-assembly-camping-area",
  "status": "available",
  "sourceName": "USDA Forest Service and Upper Peninsula Trail Horse Association",
  "sourceUrl": "https://www.fs.usda.gov/r09/hiawatha/recreation/trails/bay-de-noc-grand-island-national-recreation-trail",
  "rulesSourceUrl": "https://www.uptrailhorseassociation.org/copy-of-cedar-river-north-state-forest",
  "boundaryRepresents": "Area reference anchored at US Forest Service INFRA trailhead locator 5063589; no surveyed camping boundary, exact campsite, or precise vehicle entrance is represented.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "The Forest Service identifies the south horse and hiker assembly area as suitable for camping. Local trail stewards describe established camping here.",
  "caution": "Use the established camping area, not the road or an arbitrary parking space. This does not verify vehicle overnight use, rig suitability, snow-season access, fees, potable water, or current conditions.",
  "rulesDetails": [
    "US-2 to County Road 509/Rapid River Truck Trail and the signed south assembly area.",
    "The main trail is nonmotorized. Check posted access, road and weather conditions, closures, and applicable forest rules before travel.",
    "No current potable-water claim; bring drinking water."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Approximate assembly-area reference only"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [
            -86.917766,
            45.931341
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-17"
},
{
  "id": "mi-bay-de-noc-grand-island-middle-assembly-camping-area",
  "name": "Bay de Noc–Grand Island Trail — Middle Assembly Camping Area",
  "stateCode": "MI",
  "category": "Federal Areas · Equestrian and backpack camping",
  "campingLayer": "boat-backpack",
  "opportunityKind": "official-assembly-camping-area",
  "status": "available",
  "sourceName": "USDA Forest Service and Upper Peninsula Trail Horse Association",
  "sourceUrl": "https://www.fs.usda.gov/r09/hiawatha/recreation/trails/bay-de-noc-grand-island-national-recreation-trail",
  "rulesSourceUrl": "https://www.uptrailhorseassociation.org/copy-of-cedar-river-north-state-forest",
  "boundaryRepresents": "Area reference anchored at US Forest Service INFRA trailhead locator 5067370; no surveyed camping boundary, exact campsite, or precise vehicle entrance is represented.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "The Forest Service identifies the middle horse and hiker assembly area as suitable for camping. Local trail stewards describe established camping here.",
  "caution": "Use the established camping area, not the road or an arbitrary parking space. This does not verify vehicle overnight use, rig suitability, snow-season access, fees, potable water, or current conditions.",
  "rulesDetails": [
    "County Road 509 just north of County Road 440, as identified by the trail stewards.",
    "The main trail is nonmotorized. Check posted access, road and weather conditions, closures, and applicable forest rules before travel.",
    "No current potable-water claim; bring drinking water."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Approximate assembly-area reference only"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [
            -86.836966,
            46.158326
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-17"
},
{
  "id": "mi-cedar-river-pathway-backpack-area",
  "name": "Cedar River Pathway — Backpack Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Backpack camping",
  "campingLayer": "boat-backpack",
  "opportunityKind": "official-backpack-camping-rule-area",
  "status": "available",
  "sourceName": "Pure Michigan pathway listing and Michigan DNR recreation GIS",
  "sourceUrl": "https://www.michigan.org/property/cedar-river-pathway",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack",
  "boundaryRepresents": "Approximate area reference using Michigan DNR’s Cedar River Pathway locator (recreation GIS point 4201). This dot is not an overnight site, access point, or legal boundary.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Backpack camping is permitted in eligible state forest land along the pathway, more than one mile from any state forest campground, where not posted closed or No Camping.",
  "caution": "Hike in. Do not camp at the marker or use it for directions. The nearby paid Cedar River North State Forest Campground is a separate facility. Verify state ownership, legal access, postings, seasonal closures, fire restrictions, and current DNR rules before staying.",
  "rulesSummary": "Free dispersed camping on foot where state forest rules allow it; post a DNR camping registration card at the campsite.",
  "rulesDetails": [
    "Use eligible state forest land more than one mile from any state forest campground.",
    "Do not use private land, posted exclusions, or the reference dot as a campsite.",
    "No drive-in overnight location is implied. Consult the official trail map for your approach.",
    "Post the required Michigan DNR camping registration card at the campsite."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Approximate area reference only"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [
            -87.385942,
            45.500169
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-17"
},
{
  "id": "mi-pemene-creek-state-forest-dispersed-area",
  "name": "Pemene Creek State Forest — Dispersed Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-boondocking-rule-area-outline",
  "status": "available",
  "sourceName": "Michigan DNR Compartment 33007 review and public surface-rights GIS",
  "sourceUrl": "https://www.michigandnr.com/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Escanaba/2027/esc007_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/faqs/state-parks-and-camping/camping-in-a-state-forest",
  "boundaryRepresents": "Conservative guide outline of about 623 mapped acres in Compartment 33007, clipped to active DNR surface parcels and inset from their edges. Not a campsite, surveyed boundary, pull-off or guarantee that every spot is usable.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "The DNR compartment review identifies camping as a use. Michigan dispersed camping rules and local restrictions still apply. This guide area is distinct from the Menominee River State Recreation Area and Pemene Falls parking.",
  "caution": "Approach from County Road 577 via Houte’s Spur, a dirt forest road. The mapped road was listed open; snow, mud, gates and the creek crossing can affect travel. No through-route, winter maintenance, trailer clearance, developed pad or roadside overnight spot is guaranteed.",
  "rulesSummary": "Free dispersed camping where permitted on eligible state forest land. No developed facilities. Post the DNR camping registration card and follow current postings.",
  "rulesDetails": [
    "Choose a legal spot on eligible state forest land, more than one mile from any state forest campground. Do not camp on the road, on private land or at posted exclusions.",
    "Keep at least one-half mile from the township campground and Pemene Falls parking area under Land Use Order 4.31(2). Neither destination is part of this outline.",
    "Check signs, gates, weather, road conditions and fire restrictions before traveling. No drinking water or other amenities are provided."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Approximate dispersed camping area, not a campsite"
        },
        "geometry": {"type":"MultiPolygon","coordinates":[[[[-87.7660339,45.6114493],[-87.7652693,45.6114265],[-87.765216,45.6114836],[-87.7652368,45.6115584],[-87.7652182,45.6116712],[-87.7650926,45.6117464],[-87.7650716,45.6119221],[-87.7651393,45.6120327],[-87.7652245,45.612098],[-87.765169,45.6122566],[-87.7650962,45.6123621],[-87.7648766,45.6125496],[-87.7648215,45.6126634],[-87.7647358,45.6127399],[-87.7646368,45.6127368],[-87.764512,45.612765],[-87.7643248,45.612903],[-87.7643249,45.6130047],[-87.7641393,45.6131023],[-87.7640263,45.6132201],[-87.7640862,45.6118604],[-87.7640654,45.6118422],[-87.7640364,45.6118538],[-87.7639704,45.6133244],[-87.7639178,45.6134235],[-87.76388,45.6136961],[-87.7639177,45.6137486],[-87.7638123,45.6138507],[-87.7636827,45.6141413],[-87.7636947,45.6141573],[-87.7638926,45.6142346],[-87.7639282,45.6142811],[-87.7638756,45.6154757],[-87.7637878,45.615474],[-87.7637275,45.6154434],[-87.7635295,45.6154045],[-87.7633344,45.6154349],[-87.7631384,45.6154423],[-87.7624032,45.6154273],[-87.7623492,45.6154586],[-87.761979,45.6153861],[-87.7618161,45.6154434],[-87.761694,45.6154647],[-87.7612621,45.6154461],[-87.7610714,45.6154535],[-87.7609808,45.6154368],[-87.7609201,45.6153973],[-87.7605421,45.6154459],[-87.7602102,45.6154026],[-87.7601267,45.6154145],[-87.7601225,45.6153346],[-87.7605111,45.6149406],[-87.7607671,45.6147331],[-87.7607646,45.6147104],[-87.7601581,45.6144234],[-87.7598459,45.6144836],[-87.7592421,45.6145254],[-87.7590941,45.6146301],[-87.7590042,45.6147496],[-87.7590574,45.6149633],[-87.7590468,45.6151036],[-87.7590198,45.6152193],[-87.7589004,45.615434],[-87.7588646,45.6154483],[-87.7588311,45.6159045],[-87.758774,45.6160952],[-87.758634,45.6163931],[-87.7585962,45.6165973],[-87.7585779,45.6168653],[-87.7585379,45.6168756],[-87.7583878,45.6171851],[-87.7582155,45.6177649],[-87.7582152,45.6191152],[-87.757139,45.6191138],[-87.7571035,45.6190762],[-87.7569693,45.6190525],[-87.7569382,45.6190081],[-87.7568682,45.6189794],[-87.756848,45.618915],[-87.7567717,45.6188948],[-87.7567541,45.6188419],[-87.7566077,45.6188248],[-87.7565641,45.6187901],[-87.7565083,45.6187866],[-87.756479,45.6188153],[-87.7562774,45.6187691],[-87.7562312,45.6187125],[-87.7561808,45.6186952],[-87.7560466,45.6186993],[-87.7558733,45.6187407],[-87.7556026,45.6187627],[-87.7554435,45.6187421],[-87.7554152,45.618682],[-87.7553179,45.6186502],[-87.7552588,45.6187084],[-87.7551254,45.6187706],[-87.754947,45.6187781],[-87.7547106,45.618828],[-87.7545886,45.618889],[-87.7542899,45.6189826],[-87.754233,45.6190286],[-87.7541007,45.6190682],[-87.7539895,45.6190218],[-87.7538077,45.6190359],[-87.7536995,45.6189965],[-87.7534053,45.6189319],[-87.7532802,45.6189788],[-87.7532575,45.6190893],[-87.7533155,45.6192251],[-87.7532843,45.6193324],[-87.7533214,45.6194773],[-87.7532639,45.6196737],[-87.7531988,45.619731],[-87.7532143,45.6198623],[-87.7531931,45.6200155],[-87.7532143,45.6201277],[-87.7531941,45.6202339],[-87.7531448,45.6202921],[-87.7532038,45.6204159],[-87.753204,45.6205125],[-87.7532303,45.6205904],[-87.7531932,45.6208463],[-87.7532508,45.6209504],[-87.75322,45.6210308],[-87.7532306,45.6212516],[-87.7531987,45.6213524],[-87.7531824,45.6215755],[-87.7532082,45.6216505],[-87.7531502,45.6217853],[-87.7531713,45.6218835],[-87.7531529,45.6219607],[-87.7530751,45.6219851],[-87.7529269,45.6221585],[-87.7527514,45.6222309],[-87.7526962,45.6222398],[-87.7525484,45.622177],[-87.7521493,45.6222172],[-87.752084,45.6221928],[-87.752034,45.6221377],[-87.7519153,45.6221285],[-87.7516422,45.6220693],[-87.7515593,45.6220205],[-87.751318,45.6220305],[-87.7510487,45.6219482],[-87.7509566,45.6219518],[-87.7508062,45.6219334],[-87.7507297,45.6219423],[-87.7506136,45.6219973],[-87.7504585,45.621982],[-87.7502684,45.6219973],[-87.7500629,45.6220412],[-87.7499007,45.6220135],[-87.7499988,45.6218742],[-87.7499168,45.6216785],[-87.7498553,45.6216112],[-87.7496061,45.6215965],[-87.7495793,45.6215724],[-87.7495614,45.6215139],[-87.749378,45.6214567],[-87.7493551,45.6214664],[-87.7493056,45.6215583],[-87.7492985,45.6216097],[-87.7493013,45.6216892],[-87.7493762,45.6217128],[-87.7492671,45.6217554],[-87.7492917,45.6219891],[-87.7492613,45.622027],[-87.7492499,45.6221646],[-87.7492237,45.6221773],[-87.7481743,45.6221249],[-87.7481492,45.6221106],[-87.737596,45.6221113],[-87.7377538,45.6172156],[-87.7382705,45.607913],[-87.7406495,45.6079496],[-87.7406737,45.6080718],[-87.7406479,45.6082411],[-87.7407048,45.608348],[-87.7407792,45.608716],[-87.7407413,45.6089845],[-87.7407766,45.6090092],[-87.7410725,45.60899],[-87.741412,45.6088793],[-87.7414789,45.6088755],[-87.7416825,45.6087678],[-87.7418852,45.6086104],[-87.741884,45.6084412],[-87.7419133,45.6083523],[-87.74205,45.6082816],[-87.7420875,45.608193],[-87.7420044,45.6081221],[-87.7417519,45.6079666],[-87.7486848,45.6080731],[-87.748679,45.6082186],[-87.7484981,45.6082149],[-87.7484744,45.6082312],[-87.7482948,45.611812],[-87.74832,45.6118306],[-87.7535282,45.6119008],[-87.7535527,45.6118854],[-87.7535599,45.6117659],[-87.7538263,45.6117676],[-87.7539971,45.6081552],[-87.7574694,45.6082088],[-87.7574402,45.6083216],[-87.757455,45.6083393],[-87.7579765,45.6083634],[-87.7582042,45.6082082],[-87.7584171,45.6080912],[-87.7588001,45.6079958],[-87.7591428,45.6080049],[-87.7591473,45.6082075],[-87.7591769,45.6082343],[-87.7601763,45.6082366],[-87.7641963,45.6082917],[-87.7642159,45.6085478],[-87.7644335,45.6091679],[-87.7642219,45.6094058],[-87.7642471,45.6096611],[-87.7641727,45.609844],[-87.7641673,45.6099933],[-87.7640855,45.610058],[-87.7639847,45.6101953],[-87.7640867,45.6103718],[-87.7640921,45.6105345],[-87.7641459,45.6108996],[-87.7642065,45.6109612],[-87.7642441,45.6110729],[-87.7642679,45.6110841],[-87.7644261,45.6110719],[-87.7646755,45.6110037],[-87.7647826,45.6109529],[-87.7649527,45.6110368],[-87.765114,45.6110784],[-87.7652629,45.6111538],[-87.7653662,45.6112561],[-87.7654868,45.6112486],[-87.7656913,45.6111849],[-87.7658551,45.611168],[-87.7660339,45.6113348],[-87.7660339,45.6114493]]],[[[-87.7643242,45.6154844],[-87.7639269,45.6154767],[-87.7639774,45.6143301],[-87.7640473,45.614436],[-87.7640575,45.6145505],[-87.7640218,45.6147005],[-87.7640878,45.6148231],[-87.7643353,45.6151129],[-87.7644191,45.6151547],[-87.7643061,45.6152398],[-87.7643242,45.6154844]]]]}
      }
    ]
  },
  "lastChecked": "2026-12-17"
},
{
  "id": "mi-oak-hill-road-state-forest-dispersed-area",
  "name": "Oak Hill Road State Forest — Dispersed Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-boondocking-rule-area-outline",
  "status": "available",
  "sourceName": "Michigan DNR Compartment 33027 review and public land and road GIS",
  "sourceUrl": "https://www.michigandnr.com/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Escanaba/2027/esc027_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/faqs/state-parks-and-camping/camping-in-a-state-forest",
  "boundaryRepresents": "Guide outline of about 323 acres of mapped state forest inland around Oak Hill Road. The riverside launch and former campground tract, private inholdings, and unmapped surface ownership are excluded. Not a legal survey or an exact campsite.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan DNR identifies camping as an existing use of the compartment. Dispersed camping is permitted only where state forest rules and current postings allow.",
  "caution": "Use Oak Hill Road from 19 Road. Oak Hill is a dirt forest road listed open in the DNR inventory. Check signs, gates, weather and road conditions; winter maintenance, trailer clearance and a usable pull-off are not verified. The river launch and abandoned campground are not camping destinations.",
  "rulesSummary": "Free dispersed camping on eligible state forest land, with a DNR registration card posted at the campsite. No developed facilities.",
  "rulesDetails": [
    "Camp more than one mile from any state forest campground, only on eligible public land where not posted closed or No Camping.",
    "Do not use private land, the river launch, the former campground, or a road shoulder. No exact site or vehicle pad is shown.",
    "Verify access, fire restrictions and seasonal conditions before traveling. Do not block roads or gates."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Dispersed camping guide area, not a campsite"
        },
        "geometry": {"type":"MultiPolygon","coordinates":[[[[-87.8429685,45.3774963],[-87.8429409,45.3811032],[-87.8361903,45.3811398],[-87.8361688,45.3811494],[-87.8361682,45.3811707],[-87.8362257,45.3812807],[-87.8357456,45.3814431],[-87.8354582,45.3812418],[-87.8354845,45.3811751],[-87.8354308,45.3811421],[-87.8353885,45.3811351],[-87.8327268,45.3811534],[-87.832731,45.3781768],[-87.83276,45.3775545],[-87.8327569,45.3774396],[-87.832733,45.3774238],[-87.8327405,45.3766133],[-87.8330842,45.3764282],[-87.8337891,45.3763336],[-87.8340887,45.3763569],[-87.8340592,45.3763716],[-87.8339119,45.3763797],[-87.8339502,45.3764886],[-87.8338206,45.3765305],[-87.8337537,45.3766131],[-87.8336578,45.3768417],[-87.8335757,45.3769426],[-87.8334458,45.3770121],[-87.8333945,45.3771027],[-87.8334236,45.3772161],[-87.8333234,45.3773583],[-87.8333497,45.3774648],[-87.8333447,45.3775602],[-87.8332961,45.3776257],[-87.8333466,45.3776753],[-87.8333794,45.377764],[-87.8333102,45.3778201],[-87.8332532,45.3779261],[-87.8334943,45.3780556],[-87.8335587,45.3781525],[-87.8337309,45.3782151],[-87.8339048,45.3782462],[-87.8341661,45.378218],[-87.8342622,45.3781404],[-87.8344568,45.3780756],[-87.8348552,45.378075],[-87.8353957,45.3779155],[-87.8354607,45.3778642],[-87.8357342,45.377849],[-87.8358263,45.3777876],[-87.8361698,45.3777218],[-87.8365545,45.3777367],[-87.8367289,45.377699],[-87.8369339,45.3776987],[-87.8372176,45.3776373],[-87.8374318,45.3775473],[-87.8376352,45.377517],[-87.8379527,45.3774056],[-87.8384186,45.3774427],[-87.8386694,45.3774352],[-87.8392024,45.3772982],[-87.8393724,45.3772033],[-87.8394769,45.3770793],[-87.8401144,45.3769968],[-87.8404646,45.3768053],[-87.8405581,45.376699],[-87.8405792,45.3765333],[-87.8409464,45.3764366],[-87.8410064,45.3763268],[-87.8411903,45.3761977],[-87.8414737,45.3761493],[-87.8414922,45.3760646],[-87.8415722,45.375903],[-87.8417277,45.3758799],[-87.8420555,45.3756868],[-87.8422899,45.375686],[-87.8424449,45.3756469],[-87.8425731,45.375578],[-87.8427132,45.3756453],[-87.8427608,45.3759458],[-87.8425791,45.3763368],[-87.8425897,45.3768315],[-87.8428964,45.3771051],[-87.8430333,45.3771868],[-87.8431044,45.3773241],[-87.8430246,45.3774924],[-87.8429685,45.3774963]]],[[[-87.8585079,45.3810965],[-87.8584547,45.3811033],[-87.8584509,45.3811469],[-87.8533119,45.3811374],[-87.8532868,45.3811155],[-87.853256,45.3811243],[-87.8531962,45.3883787],[-87.8429666,45.388322],[-87.8429915,45.3811674],[-87.8481397,45.3812074],[-87.8481457,45.3811534],[-87.8481825,45.3811354],[-87.8481823,45.3776101],[-87.8483474,45.3776846],[-87.848741,45.377659],[-87.8490008,45.3777191],[-87.8491434,45.3776863],[-87.8492291,45.3776421],[-87.8492568,45.3776101],[-87.8524343,45.3776101],[-87.8549139,45.3776319],[-87.8549351,45.3776796],[-87.8550781,45.3778183],[-87.855224,45.3778461],[-87.855357,45.3778337],[-87.8555551,45.377759],[-87.8556758,45.3777501],[-87.855796,45.3776972],[-87.8558155,45.3776462],[-87.8584692,45.3776882],[-87.8584858,45.380342],[-87.8585079,45.3810965]]]]}
      }
    ]
  },
  "lastChecked": "2026-12-17"
},
{
  "id": "mi-z1-road-state-forest-dispersed-area",
  "name": "Z-1 Road State Forest — Dispersed Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-boondocking-rule-area-outline",
  "status": "available",
  "sourceName": "Michigan DNR Compartment 33026 review and public land, road and conservation GIS",
  "sourceUrl": "https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/Cmpt_Reviews/Escanaba/2025/esc026_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/faqs/state-parks-and-camping/camping-in-a-state-forest",
  "boundaryRepresents": "Guide outline of about 279 acres of mapped state forest along Z-1 Road south of Shakey Lakes. The dedicated Shakey Lakes Natural Area, private or unverified surface ownership, and the nearby boat launch are not included. Not an exact campsite or a legal survey.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan DNR allows dispersed camping on eligible state forest land subject to its rules and current postings. The compartment review identifies public-road access, not a designated campsite.",
  "caution": "Approach from County Road G-12 / 352 via Z-1 Road. Some interior DNR two-tracks are listed open, but verify signs, gates, mud, snow and vehicle clearance. No usable pull-off, trailer access or winter maintenance is confirmed.",
  "rulesSummary": "Free dispersed camping on eligible state forest land, with a DNR registration card posted at the campsite. No developed facilities.",
  "rulesDetails": [
    "Camp more than one mile from a state forest campground, where camping is not posted closed. Use only eligible public land.",
    "Stay out of the Shakey Lakes Natural Area, private land, road shoulders and the boat launch. The outline does not show a specific overnight spot.",
    "Verify local conditions and fire restrictions. Do not block roads or gates."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Dispersed camping guide area, not a campsite"
        },
        "geometry": {"type":"Polygon","coordinates":[[[-87.842894,45.3920065],[-87.8428101,45.3993336],[-87.8376732,45.3993884],[-87.8376593,45.3994043],[-87.8376237,45.4030808],[-87.8326127,45.4031237],[-87.8326399,45.3994511],[-87.8275893,45.399501],[-87.8277159,45.3921499],[-87.842894,45.3920065]]]}
      }
    ]
  },
  "lastChecked": "2026-12-17"
},
{
  "id": "mi-ross-creek-klatt-road-dispersed-area",
  "name": "Ross Creek Uplands — Klatt Road Dispersed Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-boondocking-rule-area-outline",
  "status": "available",
  "sourceName": "Michigan DNR Compartment 33015 and mapped state surface rights",
  "sourceUrl": "https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/Cmpt_Reviews/Escanaba/2026/esc015_comp_info.pdf#page=4",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/faqs/state-parks-and-camping/camping-in-a-state-forest",
  "boundaryRepresents": "Guide outline of about 110 acres of mapped state forest uplands off Klatt Road. Mapped wetlands and adjacent private land are excluded. Not an exact campsite or a legal survey.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan DNR permits dispersed camping on eligible state forest land under state rules and current postings; this is not a designated campsite.",
  "caution": "Approach from county Zemba Lane onto Klatt Road. Check signs, gates, snow, mud and vehicle clearance on arrival. No parking spot, trailer clearance or winter maintenance is confirmed.",
  "rulesSummary": "Free dispersed camping on eligible state forest land. Post a DNR registration card at the campsite; no developed facilities.",
  "rulesDetails": [
    "Camp more than one mile from a state forest campground and obey current closures and postings.",
    "Stay outside wet areas, private land, the road and its shoulder. Do not block roads or gates.",
    "The outline identifies an area to scout, not an overnight pull-off."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Dispersed camping guide area, not a campsite"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -87.6467249,
                45.5100312
              ],
              [
                -87.6467163,
                45.5101116
              ],
              [
                -87.6465996,
                45.5101548
              ],
              [
                -87.6459727,
                45.5101112
              ],
              [
                -87.6455662,
                45.5104395
              ],
              [
                -87.6455808,
                45.5106487
              ],
              [
                -87.6457832,
                45.5107597
              ],
              [
                -87.6463128,
                45.5112445
              ],
              [
                -87.6463462,
                45.511414
              ],
              [
                -87.646672,
                45.5119326
              ],
              [
                -87.646721,
                45.5122324
              ],
              [
                -87.6468127,
                45.5124695
              ],
              [
                -87.6470012,
                45.5125778
              ],
              [
                -87.6469954,
                45.5127702
              ],
              [
                -87.6468871,
                45.5128736
              ],
              [
                -87.6466201,
                45.5129446
              ],
              [
                -87.6465871,
                45.5131326
              ],
              [
                -87.6468721,
                45.5133023
              ],
              [
                -87.6471159,
                45.5134025
              ],
              [
                -87.6472774,
                45.5135365
              ],
              [
                -87.6473074,
                45.513732
              ],
              [
                -87.6472111,
                45.5139214
              ],
              [
                -87.6470007,
                45.5141936
              ],
              [
                -87.6469651,
                45.5143335
              ],
              [
                -87.6459396,
                45.514335
              ],
              [
                -87.6458823,
                45.5143657
              ],
              [
                -87.6458431,
                45.5167937
              ],
              [
                -87.645777,
                45.5168168
              ],
              [
                -87.6457532,
                45.5169053
              ],
              [
                -87.6454916,
                45.5169839
              ],
              [
                -87.6451065,
                45.5170395
              ],
              [
                -87.6450202,
                45.5171405
              ],
              [
                -87.6448319,
                45.5172131
              ],
              [
                -87.6447305,
                45.5171804
              ],
              [
                -87.6446255,
                45.5170875
              ],
              [
                -87.6444927,
                45.5171057
              ],
              [
                -87.6443725,
                45.5172395
              ],
              [
                -87.6442778,
                45.5171522
              ],
              [
                -87.6441047,
                45.5170639
              ],
              [
                -87.6439123,
                45.5170523
              ],
              [
                -87.6434865,
                45.5171194
              ],
              [
                -87.6425733,
                45.5174665
              ],
              [
                -87.6421268,
                45.5175594
              ],
              [
                -87.6410278,
                45.5179124
              ],
              [
                -87.6406957,
                45.5182597
              ],
              [
                -87.6402658,
                45.5185063
              ],
              [
                -87.640438,
                45.5186907
              ],
              [
                -87.6409292,
                45.5189256
              ],
              [
                -87.641942,
                45.5186934
              ],
              [
                -87.6421011,
                45.5186958
              ],
              [
                -87.6421097,
                45.5189607
              ],
              [
                -87.6419622,
                45.5193472
              ],
              [
                -87.6421189,
                45.5195236
              ],
              [
                -87.6425323,
                45.5195609
              ],
              [
                -87.642632,
                45.5196361
              ],
              [
                -87.6426556,
                45.5196912
              ],
              [
                -87.6426146,
                45.5199036
              ],
              [
                -87.6427042,
                45.5199868
              ],
              [
                -87.6427316,
                45.5200955
              ],
              [
                -87.6427226,
                45.5204107
              ],
              [
                -87.6428996,
                45.5205139
              ],
              [
                -87.6438086,
                45.5202367
              ],
              [
                -87.6438366,
                45.5201376
              ],
              [
                -87.6445345,
                45.5197202
              ],
              [
                -87.6448213,
                45.5196406
              ],
              [
                -87.6452072,
                45.519348
              ],
              [
                -87.6453249,
                45.5192973
              ],
              [
                -87.6455752,
                45.5193137
              ],
              [
                -87.6457066,
                45.5194826
              ],
              [
                -87.6458025,
                45.5195177
              ],
              [
                -87.6457831,
                45.5208206
              ],
              [
                -87.6454718,
                45.520915
              ],
              [
                -87.6452099,
                45.5211837
              ],
              [
                -87.6449332,
                45.521277
              ],
              [
                -87.6446153,
                45.5213315
              ],
              [
                -87.6442009,
                45.5215144
              ],
              [
                -87.6436034,
                45.5219615
              ],
              [
                -87.6434096,
                45.5222586
              ],
              [
                -87.6434299,
                45.5225853
              ],
              [
                -87.643325,
                45.5227407
              ],
              [
                -87.6432067,
                45.5228187
              ],
              [
                -87.6425919,
                45.5230267
              ],
              [
                -87.642432,
                45.5231257
              ],
              [
                -87.6422465,
                45.5238699
              ],
              [
                -87.6419653,
                45.5244351
              ],
              [
                -87.6416507,
                45.5249198
              ],
              [
                -87.6413048,
                45.52503
              ],
              [
                -87.6411153,
                45.5250454
              ],
              [
                -87.6410268,
                45.5248547
              ],
              [
                -87.6408696,
                45.5247418
              ],
              [
                -87.6407042,
                45.5247011
              ],
              [
                -87.6407469,
                45.5215744
              ],
              [
                -87.640691,
                45.5215515
              ],
              [
                -87.6377396,
                45.5215602
              ],
              [
                -87.6377013,
                45.5212308
              ],
              [
                -87.6377612,
                45.520942
              ],
              [
                -87.6378877,
                45.5208884
              ],
              [
                -87.6379921,
                45.5207226
              ],
              [
                -87.6381889,
                45.5206091
              ],
              [
                -87.6381597,
                45.5204438
              ],
              [
                -87.6380933,
                45.52034
              ],
              [
                -87.638225,
                45.5202353
              ],
              [
                -87.6382671,
                45.5200886
              ],
              [
                -87.6384381,
                45.5198489
              ],
              [
                -87.6386517,
                45.5196941
              ],
              [
                -87.6391318,
                45.519556
              ],
              [
                -87.6393194,
                45.5194335
              ],
              [
                -87.6394422,
                45.5192227
              ],
              [
                -87.6394502,
                45.5190579
              ],
              [
                -87.639529,
                45.5189462
              ],
              [
                -87.6395969,
                45.5189129
              ],
              [
                -87.6395971,
                45.5187782
              ],
              [
                -87.6404323,
                45.5183174
              ],
              [
                -87.6406696,
                45.5178238
              ],
              [
                -87.6406888,
                45.5175308
              ],
              [
                -87.6409536,
                45.517215
              ],
              [
                -87.6415887,
                45.5167305
              ],
              [
                -87.641918,
                45.5164119
              ],
              [
                -87.6422122,
                45.5162395
              ],
              [
                -87.6421887,
                45.5158575
              ],
              [
                -87.6420529,
                45.5156786
              ],
              [
                -87.6420699,
                45.5155655
              ],
              [
                -87.6423069,
                45.5153316
              ],
              [
                -87.6423404,
                45.5150659
              ],
              [
                -87.6422828,
                45.51489
              ],
              [
                -87.6423018,
                45.5147968
              ],
              [
                -87.6423665,
                45.514632
              ],
              [
                -87.6425476,
                45.5144599
              ],
              [
                -87.6429223,
                45.5139033
              ],
              [
                -87.6429839,
                45.5135931
              ],
              [
                -87.642947,
                45.5134217
              ],
              [
                -87.6429767,
                45.5132589
              ],
              [
                -87.6433331,
                45.5123689
              ],
              [
                -87.6434932,
                45.5122085
              ],
              [
                -87.6434737,
                45.5121695
              ],
              [
                -87.6433361,
                45.5120994
              ],
              [
                -87.6430896,
                45.5118446
              ],
              [
                -87.6430754,
                45.5117422
              ],
              [
                -87.6431312,
                45.511649
              ],
              [
                -87.643137,
                45.5114307
              ],
              [
                -87.6432169,
                45.5112559
              ],
              [
                -87.6433983,
                45.5111712
              ],
              [
                -87.6437293,
                45.510821
              ],
              [
                -87.6437604,
                45.5106359
              ],
              [
                -87.6436003,
                45.510465
              ],
              [
                -87.6436593,
                45.5100563
              ],
              [
                -87.6435876,
                45.509806
              ],
              [
                -87.6434951,
                45.509676
              ],
              [
                -87.6435243,
                45.5095192
              ],
              [
                -87.6435994,
                45.5093935
              ],
              [
                -87.6436924,
                45.5093129
              ],
              [
                -87.6438493,
                45.5092794
              ],
              [
                -87.6439986,
                45.5093561
              ],
              [
                -87.6441156,
                45.5093677
              ],
              [
                -87.6442176,
                45.5093563
              ],
              [
                -87.6443863,
                45.5092835
              ],
              [
                -87.6444102,
                45.5090372
              ],
              [
                -87.644299,
                45.5089503
              ],
              [
                -87.6443189,
                45.5086238
              ],
              [
                -87.6443491,
                45.5085796
              ],
              [
                -87.6447146,
                45.5086086
              ],
              [
                -87.6447825,
                45.5086229
              ],
              [
                -87.6448119,
                45.5087989
              ],
              [
                -87.6449463,
                45.5089957
              ],
              [
                -87.6451854,
                45.509161
              ],
              [
                -87.6461626,
                45.509315
              ],
              [
                -87.646619,
                45.5092182
              ],
              [
                -87.6466568,
                45.5092666
              ],
              [
                -87.6465741,
                45.5096099
              ],
              [
                -87.6466723,
                45.5099881
              ],
              [
                -87.6467249,
                45.5100312
              ]
            ]
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-17"
},
{
  "id": "mi-detemple-road-uplands-dispersed-area",
  "name": "DeTemple Road Uplands — Dispersed Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-boondocking-rule-area-outline",
  "status": "available",
  "sourceName": "Michigan DNR Compartment 33002 and mapped state surface rights",
  "sourceUrl": "https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/Cmpt_Reviews/Escanaba/2019/esc002_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/faqs/state-parks-and-camping/camping-in-a-state-forest",
  "boundaryRepresents": "Guide outline of about 45 acres of mapped state forest uplands off DeTemple Road. Mapped wetlands and adjacent private land are excluded. Not a campsite or a legal survey.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan DNR permits dispersed camping on eligible state forest land under state rules and current postings. DNR reports dispersed use here but no maintained sites.",
  "caution": "Approach from county DeTemple Road (MDOT spells it Detempie) onto the DNR forest-road fork. Check current signs, gates, surface and clearance on arrival. No overnight parking pad, trailer access or winter maintenance is confirmed.",
  "rulesSummary": "Free dispersed camping on eligible state forest land; post a DNR camp registration card. No developed facilities.",
  "rulesDetails": [
    "Camp more than one mile from a state forest campground and obey closures and current postings.",
    "Stay off adjacent private land, wet ground, the road and its shoulder. Do not block roads or gates.",
    "Scout inside the outline; the road junction is not a campsite."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Dispersed camping guide area, not a campsite"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -87.6737737,
                45.6116128
              ],
              [
                -87.673924,
                45.6115415
              ],
              [
                -87.6740366,
                45.611549
              ],
              [
                -87.6741493,
                45.6116241
              ],
              [
                -87.6743907,
                45.6116053
              ],
              [
                -87.6745409,
                45.6115528
              ],
              [
                -87.6750237,
                45.6116503
              ],
              [
                -87.6752007,
                45.6116241
              ],
              [
                -87.6753348,
                45.6114252
              ],
              [
                -87.6753831,
                45.611215
              ],
              [
                -87.6754421,
                45.6111287
              ],
              [
                -87.6757157,
                45.6110462
              ],
              [
                -87.6757854,
                45.6109974
              ],
              [
                -87.6760268,
                45.6106522
              ],
              [
                -87.6762038,
                45.6105283
              ],
              [
                -87.6763379,
                45.6104795
              ],
              [
                -87.6765203,
                45.6102319
              ],
              [
                -87.6766866,
                45.6100893
              ],
              [
                -87.6771909,
                45.6099504
              ],
              [
                -87.6772177,
                45.6098716
              ],
              [
                -87.6773947,
                45.6097403
              ],
              [
                -87.6773465,
                45.6096502
              ],
              [
                -87.6771802,
                45.6094813
              ],
              [
                -87.6770943,
                45.6094551
              ],
              [
                -87.6769656,
                45.6093012
              ],
              [
                -87.676574,
                45.6091211
              ],
              [
                -87.6764721,
                45.6091061
              ],
              [
                -87.6763916,
                45.6090235
              ],
              [
                -87.6762628,
                45.6089822
              ],
              [
                -87.6761502,
                45.6089972
              ],
              [
                -87.6760858,
                45.6090685
              ],
              [
                -87.6760965,
                45.6091811
              ],
              [
                -87.6760214,
                45.6092749
              ],
              [
                -87.6758712,
                45.6093988
              ],
              [
                -87.675721,
                45.6093875
              ],
              [
                -87.6755869,
                45.6094888
              ],
              [
                -87.6755065,
                45.6095039
              ],
              [
                -87.6752329,
                45.6097253
              ],
              [
                -87.6751041,
                45.6099054
              ],
              [
                -87.6747715,
                45.6100255
              ],
              [
                -87.674616,
                45.6100405
              ],
              [
                -87.6740259,
                45.6103932
              ],
              [
                -87.6738864,
                45.6104232
              ],
              [
                -87.6736014,
                45.6105517
              ],
              [
                -87.6735652,
                45.6101688
              ],
              [
                -87.6732862,
                45.6099416
              ],
              [
                -87.6733809,
                45.6097061
              ],
              [
                -87.6735847,
                45.6095335
              ],
              [
                -87.6737778,
                45.6092708
              ],
              [
                -87.6735451,
                45.6091292
              ],
              [
                -87.6734721,
                45.6092183
              ],
              [
                -87.6733929,
                45.6092299
              ],
              [
                -87.6733661,
                45.6091699
              ],
              [
                -87.6734143,
                45.6090723
              ],
              [
                -87.6733768,
                45.6089522
              ],
              [
                -87.6731944,
                45.6088696
              ],
              [
                -87.6730925,
                45.6087721
              ],
              [
                -87.6729798,
                45.6087458
              ],
              [
                -87.672835,
                45.6087608
              ],
              [
                -87.6725936,
                45.6088734
              ],
              [
                -87.6722717,
                45.6088471
              ],
              [
                -87.6721215,
                45.6087983
              ],
              [
                -87.6723254,
                45.6084869
              ],
              [
                -87.6722701,
                45.6083708
              ],
              [
                -87.672666,
                45.6082387
              ],
              [
                -87.6744879,
                45.6082287
              ],
              [
                -87.6744093,
                45.6083711
              ],
              [
                -87.6744394,
                45.6085126
              ],
              [
                -87.6745626,
                45.6086706
              ],
              [
                -87.6749542,
                45.6088616
              ],
              [
                -87.675377,
                45.6088991
              ],
              [
                -87.6758334,
                45.6087631
              ],
              [
                -87.6764083,
                45.6084851
              ],
              [
                -87.6767129,
                45.6082141
              ],
              [
                -87.6828383,
                45.60816
              ],
              [
                -87.6828383,
                45.6082388
              ],
              [
                -87.6826238,
                45.6087492
              ],
              [
                -87.6825587,
                45.6088099
              ],
              [
                -87.6822771,
                45.6089466
              ],
              [
                -87.6822192,
                45.6090267
              ],
              [
                -87.6819478,
                45.6090194
              ],
              [
                -87.6814436,
                45.6090794
              ],
              [
                -87.6808857,
                45.6092295
              ],
              [
                -87.6807784,
                45.6093271
              ],
              [
                -87.680875,
                45.6096048
              ],
              [
                -87.681229,
                45.6097399
              ],
              [
                -87.6815187,
                45.6097924
              ],
              [
                -87.6818191,
                45.6100326
              ],
              [
                -87.6817428,
                45.6101843
              ],
              [
                -87.6818273,
                45.6102176
              ],
              [
                -87.6817644,
                45.6103144
              ],
              [
                -87.6815874,
                45.6104495
              ],
              [
                -87.681464,
                45.6104533
              ],
              [
                -87.6810563,
                45.6106371
              ],
              [
                -87.6809866,
                45.6107197
              ],
              [
                -87.6808042,
                45.6107769
              ],
              [
                -87.6806915,
                45.610851
              ],
              [
                -87.6804501,
                45.6108886
              ],
              [
                -87.6803536,
                45.6108623
              ],
              [
                -87.6802529,
                45.610929
              ],
              [
                -87.6801765,
                45.6110799
              ],
              [
                -87.680257,
                45.6114214
              ],
              [
                -87.6801873,
                45.6114702
              ],
              [
                -87.6797152,
                45.6114289
              ],
              [
                -87.6796443,
                45.6113584
              ],
              [
                -87.6795207,
                45.6113844
              ],
              [
                -87.6793249,
                45.6110547
              ],
              [
                -87.6788632,
                45.6108026
              ],
              [
                -87.6787464,
                45.6107739
              ],
              [
                -87.6787453,
                45.6105467
              ],
              [
                -87.6785843,
                45.6105242
              ],
              [
                -87.6782196,
                45.6105392
              ],
              [
                -87.6780479,
                45.6106217
              ],
              [
                -87.6779276,
                45.6107303
              ],
              [
                -87.6775766,
                45.6108147
              ],
              [
                -87.6773028,
                45.6110921
              ],
              [
                -87.6771277,
                45.6116104
              ],
              [
                -87.6766639,
                45.6115524
              ],
              [
                -87.6763742,
                45.6116274
              ],
              [
                -87.6758163,
                45.6118676
              ],
              [
                -87.6756661,
                45.6121903
              ],
              [
                -87.6753228,
                45.6123854
              ],
              [
                -87.674958,
                45.612468
              ],
              [
                -87.6742499,
                45.6124455
              ],
              [
                -87.6739924,
                45.6124004
              ],
              [
                -87.6740031,
                45.6122353
              ],
              [
                -87.673819,
                45.6116332
              ],
              [
                -87.6737737,
                45.6116128
              ]
            ]
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-17"
},
{
  "id": "mi-broberg-lane-oak-uplands-dispersed-area",
  "name": "Broberg Lane Oak Uplands — Dispersed Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-boondocking-rule-area-outline",
  "status": "available",
  "sourceName": "Michigan DNR Compartment 33022 and mapped state surface rights",
  "sourceUrl": "https://www2.dnr.state.mi.us/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Escanaba/2028/esc022_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/faqs/state-parks-and-camping/camping-in-a-state-forest",
  "boundaryRepresents": "About 34 acres of mapped state forest oak uplands. Excludes surrounding wetlands, adjacent mapped conservation areas and the Lake Mary launch. A guide outline, not a campsite or legal survey.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "The DNR reports dispersed camping in this forest compartment and no designated or maintained sites. Camp only on eligible state forest land under current rules and postings.",
  "caution": "Approach from County Road 356 onto county 23 Lane and continue via the mapped Broberg forest road. The forest road is unpaved. Check signs, gates, surface and clearance in person. No overnight pull-off, trailer access or winter maintenance is confirmed.",
  "rulesSummary": "Free dispersed camping on eligible state forest land; post a DNR camp registration card. No developed facilities.",
  "rulesDetails": [
    "Camp more than one mile from a state forest campground and obey closures and current postings.",
    "Stay off the road and shoulder, adjacent private land, wet ground, protected areas and the Lake Mary launch.",
    "Scout inside the outline. The road junction is not a campsite."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Dispersed camping guide area, not a campsite"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -87.7784501,
                45.444551
              ],
              [
                -87.7784505,
                45.4448215
              ],
              [
                -87.778608,
                45.4454363
              ],
              [
                -87.7789127,
                45.4458242
              ],
              [
                -87.7792286,
                45.4458924
              ],
              [
                -87.7796846,
                45.4458081
              ],
              [
                -87.7800572,
                45.4456063
              ],
              [
                -87.7810398,
                45.4461341
              ],
              [
                -87.7814535,
                45.4462272
              ],
              [
                -87.7819115,
                45.4461387
              ],
              [
                -87.7822966,
                45.4462062
              ],
              [
                -87.7825097,
                45.4464858
              ],
              [
                -87.7816851,
                45.4471857
              ],
              [
                -87.7812436,
                45.4472264
              ],
              [
                -87.7810845,
                45.4475879
              ],
              [
                -87.7807557,
                45.4477106
              ],
              [
                -87.7808278,
                45.4479769
              ],
              [
                -87.7811804,
                45.4481358
              ],
              [
                -87.7813971,
                45.4483293
              ],
              [
                -87.7814144,
                45.448536
              ],
              [
                -87.7811093,
                45.4486035
              ],
              [
                -87.7806526,
                45.4487866
              ],
              [
                -87.780305,
                45.4490645
              ],
              [
                -87.7795877,
                45.4490111
              ],
              [
                -87.7788921,
                45.4490871
              ],
              [
                -87.778846,
                45.4491121
              ],
              [
                -87.7787762,
                45.4493298
              ],
              [
                -87.7788252,
                45.4494939
              ],
              [
                -87.7790123,
                45.4496596
              ],
              [
                -87.7790213,
                45.4498499
              ],
              [
                -87.77864,
                45.4501165
              ],
              [
                -87.7786254,
                45.4503335
              ],
              [
                -87.7787169,
                45.450535
              ],
              [
                -87.7788775,
                45.4507193
              ],
              [
                -87.7791522,
                45.4508187
              ],
              [
                -87.779413,
                45.4508397
              ],
              [
                -87.77978,
                45.450714
              ],
              [
                -87.7800917,
                45.4504687
              ],
              [
                -87.7801746,
                45.4502219
              ],
              [
                -87.7801479,
                45.4498486
              ],
              [
                -87.7803162,
                45.4497175
              ],
              [
                -87.7804519,
                45.4496714
              ],
              [
                -87.7807328,
                45.4499547
              ],
              [
                -87.7807937,
                45.4503393
              ],
              [
                -87.7802783,
                45.4513647
              ],
              [
                -87.7789628,
                45.4516295
              ],
              [
                -87.7784634,
                45.4514053
              ],
              [
                -87.778021,
                45.4509156
              ],
              [
                -87.7777859,
                45.4505409
              ],
              [
                -87.7775619,
                45.4502671
              ],
              [
                -87.7775371,
                45.4501168
              ],
              [
                -87.7773593,
                45.4499301
              ],
              [
                -87.7771311,
                45.4497801
              ],
              [
                -87.777727,
                45.4497817
              ],
              [
                -87.7778804,
                45.4497493
              ],
              [
                -87.7780859,
                45.4496353
              ],
              [
                -87.7783189,
                45.4493706
              ],
              [
                -87.7784158,
                45.4486576
              ],
              [
                -87.7788899,
                45.4478556
              ],
              [
                -87.7791707,
                45.4476802
              ],
              [
                -87.7791872,
                45.4476364
              ],
              [
                -87.7788037,
                45.447225
              ],
              [
                -87.7769643,
                45.4458166
              ],
              [
                -87.7762182,
                45.4451366
              ],
              [
                -87.776752,
                45.4449988
              ],
              [
                -87.7769338,
                45.4449854
              ],
              [
                -87.7772858,
                45.4450494
              ],
              [
                -87.7774842,
                45.4449833
              ],
              [
                -87.7779207,
                45.4445209
              ],
              [
                -87.7782348,
                45.4446081
              ],
              [
                -87.7784501,
                45.444551
              ]
            ]
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-17"
},
{
  "id": "mi-south-fox-road-uplands-dispersed-area",
  "name": "South Fox Road Uplands — Dispersed Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-boondocking-rule-area-outline",
  "status": "available",
  "sourceName": "Michigan DNR Compartment 33043 and mapped state surface rights",
  "sourceUrl": "https://www2.dnr.state.mi.us/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Escanaba/2028/esc043_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/faqs/state-parks-and-camping/camping-in-a-state-forest",
  "boundaryRepresents": "Guide outline of about 26 acres of mapped state forest uplands. Mapped wetlands and waterways are excluded. Not a campsite or legal survey.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "The DNR reports dispersed camping in this forest compartment and no maintained sites. Camp only on eligible state forest land under current rules and postings.",
  "caution": "Approach via County Road 551 and county South Fox Lane (24.5), then the mapped South Fox forest road. Do not assume Camp K Road is an alternate approach. No marked pull-off, trailer access or winter maintenance is confirmed.",
  "rulesSummary": "Free dispersed camping on eligible state forest land; post a DNR camp registration card. No developed facilities.",
  "rulesDetails": [
    "Camp more than one mile from a state forest campground. Obey current signs and closures.",
    "Stay off roads and shoulders, wet ground and adjacent private land. Check unpaved road surface and clearance before committing.",
    "Scout within the outline only; the road is not a campsite."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Dispersed camping guide area, not a campsite"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -87.3333043,
                45.474704
              ],
              [
                -87.3334564,
                45.4752159
              ],
              [
                -87.3335875,
                45.4754297
              ],
              [
                -87.333618,
                45.4756323
              ],
              [
                -87.3334878,
                45.4756744
              ],
              [
                -87.3333886,
                45.4757617
              ],
              [
                -87.3330826,
                45.4758055
              ],
              [
                -87.3328106,
                45.4762752
              ],
              [
                -87.3328084,
                45.4770417
              ],
              [
                -87.3329138,
                45.4775755
              ],
              [
                -87.3326431,
                45.4780428
              ],
              [
                -87.3317838,
                45.4790826
              ],
              [
                -87.331717,
                45.4795857
              ],
              [
                -87.3308719,
                45.4799585
              ],
              [
                -87.3304107,
                45.4805868
              ],
              [
                -87.3302342,
                45.4811097
              ],
              [
                -87.3300835,
                45.4817589
              ],
              [
                -87.3301131,
                45.481802
              ],
              [
                -87.3297702,
                45.4825781
              ],
              [
                -87.3294592,
                45.4829808
              ],
              [
                -87.3294096,
                45.4832608
              ],
              [
                -87.3292305,
                45.4832596
              ],
              [
                -87.3287205,
                45.4834041
              ],
              [
                -87.3284005,
                45.4835311
              ],
              [
                -87.3281609,
                45.4835778
              ],
              [
                -87.3282187,
                45.4833302
              ],
              [
                -87.3284146,
                45.4830194
              ],
              [
                -87.3288666,
                45.482693
              ],
              [
                -87.3291488,
                45.4823124
              ],
              [
                -87.3293132,
                45.4819971
              ],
              [
                -87.3293903,
                45.4802741
              ],
              [
                -87.3295311,
                45.4797187
              ],
              [
                -87.3305236,
                45.4795155
              ],
              [
                -87.3307882,
                45.4791577
              ],
              [
                -87.3308226,
                45.4787845
              ],
              [
                -87.3308121,
                45.4779796
              ],
              [
                -87.3309888,
                45.4778101
              ],
              [
                -87.3311227,
                45.4775107
              ],
              [
                -87.3311013,
                45.477193
              ],
              [
                -87.3310289,
                45.4770022
              ],
              [
                -87.331095,
                45.4768367
              ],
              [
                -87.3317019,
                45.4763832
              ],
              [
                -87.3316066,
                45.4746044
              ],
              [
                -87.3319076,
                45.4743791
              ],
              [
                -87.3323602,
                45.4741147
              ],
              [
                -87.3325482,
                45.4741686
              ],
              [
                -87.3325952,
                45.4743349
              ],
              [
                -87.3327238,
                45.4744832
              ],
              [
                -87.3330531,
                45.4744913
              ],
              [
                -87.3330888,
                45.4745147
              ],
              [
                -87.3330821,
                45.4746365
              ],
              [
                -87.3333043,
                45.474704
              ]
            ]
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-17"
},
{
  "id": "mi-cr366-aspen-uplands-dispersed-area",
  "name": "County Road 366 Aspen Uplands — Dispersed Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-boondocking-rule-area-outline",
  "status": "available",
  "sourceName": "Michigan DNR Compartment 33042 and mapped state surface rights",
  "sourceUrl": "https://www2.dnr.state.mi.us/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Escanaba/2027/esc042_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/faqs/state-parks-and-camping/camping-in-a-state-forest",
  "boundaryRepresents": "A guide to about 7 acres of mapped state forest uplands. The county road, forest track and mapped wetlands are excluded. Not a campsite, parking area, or property survey.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan DNR reports camping in this compartment. Dispersed camping is allowed only on eligible state forest land under current state rules and postings.",
  "caution": "Use County Road 366 and the mapped open DNR forest access route. Check surface, signs and gates on arrival. No turnaround, overnight vehicle spot, parking or trailer access is verified. This is separate from Cedar River Pathway and Cedar River North State Forest Campground.",
  "rulesSummary": "Free dispersed camping where permitted; post a Michigan DNR camp registration card. No developed facilities.",
  "rulesDetails": [
    "Camp more than one mile from a state forest campground; obey current postings and closures.",
    "Stay away from road shoulders, wetlands, adjoining private land and the forest track.",
    "Use the outline for scouting only. Do not block the road or camp at the junction."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Dispersed camping guide area, not a campsite"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -87.4147998,
                45.5233209
              ],
              [
                -87.4146557,
                45.5233226
              ],
              [
                -87.4146514,
                45.5229331
              ],
              [
                -87.4146019,
                45.5225829
              ],
              [
                -87.4145506,
                45.5224772
              ],
              [
                -87.4144114,
                45.5223689
              ],
              [
                -87.4140774,
                45.5222082
              ],
              [
                -87.4139289,
                45.5221675
              ],
              [
                -87.4133253,
                45.5221629
              ],
              [
                -87.4131438,
                45.5221978
              ],
              [
                -87.4129836,
                45.5222947
              ],
              [
                -87.4128147,
                45.5225188
              ],
              [
                -87.4127073,
                45.5225801
              ],
              [
                -87.4122631,
                45.5226692
              ],
              [
                -87.4118811,
                45.5229455
              ],
              [
                -87.411804,
                45.5221644
              ],
              [
                -87.4118458,
                45.5218131
              ],
              [
                -87.4119791,
                45.5215796
              ],
              [
                -87.4123104,
                45.521447
              ],
              [
                -87.4126535,
                45.5212646
              ],
              [
                -87.4132594,
                45.5211489
              ],
              [
                -87.4134017,
                45.5211948
              ],
              [
                -87.4136895,
                45.5211189
              ],
              [
                -87.4140606,
                45.5210847
              ],
              [
                -87.414203,
                45.5211739
              ],
              [
                -87.4141568,
                45.5212416
              ],
              [
                -87.414213,
                45.5214933
              ],
              [
                -87.4147621,
                45.5216424
              ],
              [
                -87.4149295,
                45.5219097
              ],
              [
                -87.4148129,
                45.5221759
              ],
              [
                -87.414808,
                45.5224206
              ],
              [
                -87.4149758,
                45.5229331
              ],
              [
                -87.4147998,
                45.5233209
              ]
            ]
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-17"
},
{
  "id": "mi-sturgeon-landing-uplands-dispersed-area",
  "name": "Sturgeon Landing Uplands — Dispersed Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-boondocking-rule-area-outline",
  "status": "available",
  "sourceName": "Michigan DNR Compartment 33031 review, state surface ownership and public road inventory",
  "sourceUrl": "https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/Cmpt_Reviews/Escanaba/2023/esc031_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/faqs/state-parks-and-camping/camping-in-a-state-forest",
  "boundaryRepresents": "Scouting outline of about 10 acres of inland state forest near Sturgeon Landing Road. Excludes mapped wetlands, the road and adjoining private land. Not a campsite, parking area, or property survey.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "These inland acres are mapped state forest. Dispersed camping follows Michigan DNR rules and current postings. The Sturgeon Landing boat launch and riverbank are not part of this area.",
  "caution": "From County Road 352 (G-12), take Sturgeon Landing Road (Y-2) south, then follow it west to the mapped DNR forest road. The dirt approach can become very poor in wet weather. Check current signs and gates. No marked pad, parking, turnaround, winter maintenance or trailer clearance is verified.",
  "rulesSummary": "Free dispersed camping where permitted; post a Michigan DNR camp registration card. No developed facilities.",
  "rulesDetails": [
    "Camp more than one mile from any state forest campground. Check signs, closures, fire restrictions and ground conditions.",
    "Post a Michigan DNR camp registration card. Do not camp on the roadway, at the junction or at the boat launch.",
    "The outlined land is for scouting dispersed camping on foot; road access is not a promise of a place to park or sleep in a vehicle."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Dispersed camping guide area, not a campsite"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -87.8414768,
                45.3559557
              ],
              [
                -87.8414718,
                45.356648
              ],
              [
                -87.8412875,
                45.357413
              ],
              [
                -87.8392503,
                45.3567407
              ],
              [
                -87.8383888,
                45.3567341
              ],
              [
                -87.8376775,
                45.3565907
              ],
              [
                -87.8367301,
                45.3562927
              ],
              [
                -87.8362778,
                45.3562104
              ],
              [
                -87.8358623,
                45.3562183
              ],
              [
                -87.8353225,
                45.3561279
              ],
              [
                -87.8353126,
                45.3558415
              ],
              [
                -87.8414768,
                45.3559557
              ]
            ]
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-17"
},
{
  "id": "mi-miscauna-creek-uplands-dispersed-area",
  "name": "Miscauna Creek Uplands — Dispersed Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-boondocking-rule-area-outline",
  "status": "available",
  "sourceName": "Michigan DNR Compartment 33010 review, state surface ownership and public road inventory",
  "sourceUrl": "https://www2.dnr.state.mi.us/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Escanaba/2020/esc010_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/faqs/state-parks-and-camping/camping-in-a-state-forest",
  "boundaryRepresents": "Scouting outline of about 17 acres of inland state forest. Excludes the road, mapped wetlands and adjoining private land. The outlined area is not a campsite, parking area or property survey.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan DNR documents camping in this state forest compartment. Dispersed camping in this guide area is subject to current DNR rules, closures and postings.",
  "caution": "Approach from County Road 374 via the mapped Miscauna Creek Road, not the old railroad grade or unsigned spurs. This is a forest road; check signs and current conditions. No pad, parking, turnaround, winter maintenance or trailer clearance is verified.",
  "rulesSummary": "Free dispersed camping where permitted; post a Michigan DNR camp registration card. No developed facilities.",
  "rulesDetails": [
    "Camp more than one mile from any state forest campground. Check signs, closures, fire restrictions and ground conditions.",
    "Post a Michigan DNR camp registration card. Do not camp on the roadway or at the junction.",
    "The outlined land is an area to scout on foot. A mapped approach is not permission to park or sleep in a vehicle on the road."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Dispersed camping guide area, not a campsite"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -87.7427946,
                45.5700916
              ],
              [
                -87.7427917,
                45.5700981
              ],
              [
                -87.7427158,
                45.570293
              ],
              [
                -87.7426026,
                45.570455
              ],
              [
                -87.7425995,
                45.5704598
              ],
              [
                -87.7425967,
                45.5704646
              ],
              [
                -87.7425943,
                45.5704696
              ],
              [
                -87.7425401,
                45.5705882
              ],
              [
                -87.7424277,
                45.5706795
              ],
              [
                -87.742422,
                45.5706843
              ],
              [
                -87.7424168,
                45.5706894
              ],
              [
                -87.742412,
                45.5706946
              ],
              [
                -87.7424077,
                45.5707001
              ],
              [
                -87.7423105,
                45.5708307
              ],
              [
                -87.742222,
                45.5709409
              ],
              [
                -87.7420986,
                45.5710498
              ],
              [
                -87.7419126,
                45.5711665
              ],
              [
                -87.7419072,
                45.57117
              ],
              [
                -87.7417185,
                45.5713003
              ],
              [
                -87.7417126,
                45.5713046
              ],
              [
                -87.7417072,
                45.571309
              ],
              [
                -87.741702,
                45.5713137
              ],
              [
                -87.7415468,
                45.5714632
              ],
              [
                -87.741208,
                45.5716313
              ],
              [
                -87.7412016,
                45.5716347
              ],
              [
                -87.7411954,
                45.5716383
              ],
              [
                -87.7411894,
                45.5716421
              ],
              [
                -87.7411838,
                45.5716462
              ],
              [
                -87.7411785,
                45.5716504
              ],
              [
                -87.7411735,
                45.5716548
              ],
              [
                -87.7411689,
                45.5716595
              ],
              [
                -87.7411646,
                45.5716642
              ],
              [
                -87.7411607,
                45.5716692
              ],
              [
                -87.7411571,
                45.5716742
              ],
              [
                -87.7411539,
                45.5716794
              ],
              [
                -87.7411511,
                45.5716847
              ],
              [
                -87.7411487,
                45.5716901
              ],
              [
                -87.7411468,
                45.5716956
              ],
              [
                -87.7411452,
                45.5717012
              ],
              [
                -87.741144,
                45.5717068
              ],
              [
                -87.7411433,
                45.5717124
              ],
              [
                -87.741143,
                45.571718
              ],
              [
                -87.7411431,
                45.5717237
              ],
              [
                -87.7411436,
                45.5717293
              ],
              [
                -87.7411446,
                45.571735
              ],
              [
                -87.7411459,
                45.5717405
              ],
              [
                -87.7411477,
                45.571746
              ],
              [
                -87.7411499,
                45.5717515
              ],
              [
                -87.7411525,
                45.5717568
              ],
              [
                -87.7411554,
                45.5717621
              ],
              [
                -87.7411588,
                45.5717672
              ],
              [
                -87.7411626,
                45.5717722
              ],
              [
                -87.7411667,
                45.5717771
              ],
              [
                -87.7411711,
                45.5717818
              ],
              [
                -87.741176,
                45.5717863
              ],
              [
                -87.7411811,
                45.5717907
              ],
              [
                -87.7411866,
                45.5717948
              ],
              [
                -87.7411923,
                45.5717988
              ],
              [
                -87.7411984,
                45.5718025
              ],
              [
                -87.7412047,
                45.571806
              ],
              [
                -87.7412113,
                45.5718093
              ],
              [
                -87.7412181,
                45.5718123
              ],
              [
                -87.7412251,
                45.571815
              ],
              [
                -87.7412323,
                45.5718175
              ],
              [
                -87.7412397,
                45.5718198
              ],
              [
                -87.7412473,
                45.5718217
              ],
              [
                -87.741255,
                45.5718234
              ],
              [
                -87.7412628,
                45.5718248
              ],
              [
                -87.7412707,
                45.5718259
              ],
              [
                -87.7412786,
                45.5718267
              ],
              [
                -87.7412867,
                45.5718272
              ],
              [
                -87.7412947,
                45.5718275
              ],
              [
                -87.7413028,
                45.5718274
              ],
              [
                -87.7413108,
                45.571827
              ],
              [
                -87.7413188,
                45.5718263
              ],
              [
                -87.7413267,
                45.5718254
              ],
              [
                -87.7413346,
                45.5718241
              ],
              [
                -87.7413423,
                45.5718226
              ],
              [
                -87.7413499,
                45.5718208
              ],
              [
                -87.7413574,
                45.5718187
              ],
              [
                -87.7413647,
                45.5718163
              ],
              [
                -87.7413719,
                45.5718137
              ],
              [
                -87.7413788,
                45.5718108
              ],
              [
                -87.7413855,
                45.5718077
              ],
              [
                -87.7417448,
                45.5716293
              ],
              [
                -87.7417515,
                45.5716258
              ],
              [
                -87.7417579,
                45.5716221
              ],
              [
                -87.741764,
                45.5716181
              ],
              [
                -87.7417698,
                45.5716138
              ],
              [
                -87.7417752,
                45.5716094
              ],
              [
                -87.7417803,
                45.5716048
              ],
              [
                -87.741943,
                45.5714482
              ],
              [
                -87.7421201,
                45.5713259
              ],
              [
                -87.7423132,
                45.5712048
              ],
              [
                -87.7423195,
                45.5712006
              ],
              [
                -87.7423255,
                45.5711961
              ],
              [
                -87.7423311,
                45.5711915
              ],
              [
                -87.7424703,
                45.5710686
              ],
              [
                -87.7424751,
                45.5710641
              ],
              [
                -87.7424797,
                45.5710593
              ],
              [
                -87.7424838,
                45.5710544
              ],
              [
                -87.7425795,
                45.5709353
              ],
              [
                -87.7425819,
                45.5709323
              ],
              [
                -87.742672,
                45.5708113
              ],
              [
                -87.7427932,
                45.5707128
              ],
              [
                -87.7427981,
                45.5707086
              ],
              [
                -87.7428027,
                45.5707042
              ],
              [
                -87.742807,
                45.5706997
              ],
              [
                -87.7428109,
                45.5706951
              ],
              [
                -87.7428146,
                45.5706902
              ],
              [
                -87.7428178,
                45.5706853
              ],
              [
                -87.7428207,
                45.5706803
              ],
              [
                -87.7428233,
                45.5706752
              ],
              [
                -87.7428837,
                45.5705431
              ],
              [
                -87.7429983,
                45.5703789
              ],
              [
                -87.7430014,
                45.5703743
              ],
              [
                -87.7430041,
                45.5703695
              ],
              [
                -87.7430065,
                45.5703647
              ],
              [
                -87.7430086,
                45.5703598
              ],
              [
                -87.7430858,
                45.5701617
              ],
              [
                -87.7431964,
                45.5699744
              ],
              [
                -87.7431992,
                45.5699692
              ],
              [
                -87.7432017,
                45.5699639
              ],
              [
                -87.7432038,
                45.5699586
              ],
              [
                -87.7433125,
                45.5696447
              ],
              [
                -87.7433587,
                45.5695182
              ],
              [
                -87.7434659,
                45.5694685
              ],
              [
                -87.7434715,
                45.5694658
              ],
              [
                -87.743477,
                45.5694629
              ],
              [
                -87.7434926,
                45.5694542
              ],
              [
                -87.7434355,
                45.5696075
              ],
              [
                -87.7434333,
                45.5696144
              ],
              [
                -87.7434317,
                45.5696213
              ],
              [
                -87.7433903,
                45.5698524
              ],
              [
                -87.7433895,
                45.5698584
              ],
              [
                -87.7433891,
                45.5698645
              ],
              [
                -87.7433892,
                45.5698705
              ],
              [
                -87.7433898,
                45.5698765
              ],
              [
                -87.7433909,
                45.569884
              ],
              [
                -87.7434167,
                45.570348
              ],
              [
                -87.7434166,
                45.5703595
              ],
              [
                -87.7434167,
                45.5703653
              ],
              [
                -87.7434173,
                45.5703711
              ],
              [
                -87.7434184,
                45.5703769
              ],
              [
                -87.7434783,
                45.5706515
              ],
              [
                -87.7434796,
                45.5706566
              ],
              [
                -87.7434812,
                45.5706617
              ],
              [
                -87.7434832,
                45.5706668
              ],
              [
                -87.7434856,
                45.5706717
              ],
              [
                -87.7434883,
                45.5706766
              ],
              [
                -87.7434885,
                45.5706771
              ],
              [
                -87.7436988,
                45.5710558
              ],
              [
                -87.743699,
                45.5710562
              ],
              [
                -87.7437017,
                45.5710614
              ],
              [
                -87.7437047,
                45.5710665
              ],
              [
                -87.7437082,
                45.5710714
              ],
              [
                -87.7437119,
                45.5710763
              ],
              [
                -87.7437161,
                45.571081
              ],
              [
                -87.7437205,
                45.5710855
              ],
              [
                -87.7437253,
                45.5710899
              ],
              [
                -87.7437255,
                45.5710901
              ],
              [
                -87.743944,
                45.5713383
              ],
              [
                -87.743944,
                45.5713383
              ],
              [
                -87.7437083,
                45.571761
              ],
              [
                -87.7428843,
                45.5721202
              ],
              [
                -87.7428133,
                45.5722813
              ],
              [
                -87.7430253,
                45.5723847
              ],
              [
                -87.7440825,
                45.572184
              ],
              [
                -87.744073,
                45.5722411
              ],
              [
                -87.7440723,
                45.5722466
              ],
              [
                -87.7440719,
                45.5722522
              ],
              [
                -87.744072,
                45.5722577
              ],
              [
                -87.7440725,
                45.5722632
              ],
              [
                -87.7440734,
                45.5722687
              ],
              [
                -87.7440747,
                45.5722742
              ],
              [
                -87.7440764,
                45.5722796
              ],
              [
                -87.7440785,
                45.5722849
              ],
              [
                -87.7441297,
                45.5724038
              ],
              [
                -87.7441322,
                45.5724091
              ],
              [
                -87.7441351,
                45.5724143
              ],
              [
                -87.7441383,
                45.5724193
              ],
              [
                -87.7441415,
                45.572424
              ],
              [
                -87.7443846,
                45.5727914
              ],
              [
                -87.7444044,
                45.5728223
              ],
              [
                -87.7444079,
                45.5728274
              ],
              [
                -87.7444117,
                45.5728324
              ],
              [
                -87.7444159,
                45.5728372
              ],
              [
                -87.7444205,
                45.5728418
              ],
              [
                -87.7445897,
                45.5730045
              ],
              [
                -87.7445943,
                45.5730088
              ],
              [
                -87.7445993,
                45.5730129
              ],
              [
                -87.7446045,
                45.5730168
              ],
              [
                -87.74461,
                45.5730205
              ],
              [
                -87.7446114,
                45.5730213
              ],
              [
                -87.7444539,
                45.5731018
              ],
              [
                -87.7441512,
                45.5731865
              ],
              [
                -87.7441445,
                45.5731885
              ],
              [
                -87.744138,
                45.5731907
              ],
              [
                -87.7441316,
                45.5731931
              ],
              [
                -87.7437937,
                45.573329
              ],
              [
                -87.7436442,
                45.5733814
              ],
              [
                -87.7435221,
                45.5734131
              ],
              [
                -87.7433093,
                45.5734322
              ],
              [
                -87.7433087,
                45.5734322
              ],
              [
                -87.7430416,
                45.5734568
              ],
              [
                -87.7427793,
                45.5734486
              ],
              [
                -87.7422963,
                45.5734238
              ],
              [
                -87.7418766,
                45.5733866
              ],
              [
                -87.7418687,
                45.5733861
              ],
              [
                -87.7415441,
                45.5733692
              ],
              [
                -87.7415321,
                45.5733689
              ],
              [
                -87.7409366,
                45.5733707
              ],
              [
                -87.7409246,
                45.5733711
              ],
              [
                -87.7407183,
                45.5733831
              ],
              [
                -87.740651,
                45.5733088
              ],
              [
                -87.7405378,
                45.5732494
              ],
              [
                -87.7403994,
                45.5732221
              ],
              [
                -87.7406447,
                45.5731637
              ],
              [
                -87.7408656,
                45.5730495
              ],
              [
                -87.7410699,
                45.5728201
              ],
              [
                -87.7410474,
                45.5725137
              ],
              [
                -87.7407961,
                45.5721382
              ],
              [
                -87.7408362,
                45.5719058
              ],
              [
                -87.7409875,
                45.5715767
              ],
              [
                -87.7410836,
                45.5711634
              ],
              [
                -87.7412365,
                45.5711234
              ],
              [
                -87.7413562,
                45.5710502
              ],
              [
                -87.742686,
                45.5697371
              ],
              [
                -87.7428837,
                45.569796
              ],
              [
                -87.7429427,
                45.5697986
              ],
              [
                -87.7429078,
                45.5698994
              ],
              [
                -87.742798,
                45.5700852
              ],
              [
                -87.7427946,
                45.5700916
              ]
            ]
          ]
        }
      }
    ]
  }
},
{
  "id": "mi-g18-pemenee-uplands-dispersed-area",
  "name": "County Road G-18 Uplands — Dispersed Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-boondocking-rule-area-outline",
  "status": "available",
  "sourceName": "Michigan DNR Compartment 33009 and state forest public GIS",
  "sourceUrl": "https://www2.dnr.state.mi.us/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Escanaba/2019/esc009_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/faqs/state-parks-and-camping/camping-in-a-state-forest",
  "boundaryRepresents": "About 6.6 acres of inland state forest north of County Road 374 (G-18). Roads, mapped wetlands and adjoining private land are excluded. This is a scouting outline, not a campsite or parking location.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan state forest dispersed camping rules apply to eligible ground, subject to current signs, restrictions and closures. This forest review documents access and uplands, not a designated campsite.",
  "caution": "Scout from County Road 374 (G-18), using only legal parking and posted access. The mapped dirt state forest spur is not a verified overnight parking spot or a winter route.",
  "rulesSummary": "No facilities. Check postings and closures and post a DNR camp registration card.",
  "rulesDetails": [
    "Camp more than one mile from a state forest campground and outside the Pemene Falls and township campground half-mile restriction.",
    "Use only eligible state forest ground; do not camp on the road, at the junction or on private property.",
    "The outline does not establish a parking place, turnaround, trailer clearance or road condition."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Dispersed camping guide area, not a campsite"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -87.75068,
                45.5804311
              ],
              [
                -87.7505595,
                45.580548
              ],
              [
                -87.7504363,
                45.5809549
              ],
              [
                -87.7503674,
                45.5810044
              ],
              [
                -87.7499893,
                45.5811982
              ],
              [
                -87.7489065,
                45.5816517
              ],
              [
                -87.7485261,
                45.581676
              ],
              [
                -87.7485142,
                45.579779
              ],
              [
                -87.7501544,
                45.579781
              ],
              [
                -87.7504047,
                45.5803346
              ],
              [
                -87.75068,
                45.5804311
              ]
            ]
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-18"
},
{
  "id": "mi-cr551-cedar-river-east-uplands-dispersed-area",
  "name": "Cedar River East Uplands — Dispersed Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-boondocking-rule-area-outline",
  "status": "available",
  "sourceName": "Michigan DNR Compartment 33045 review and state forest GIS",
  "sourceUrl": "https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/Cmpt_Reviews/Escanaba/2026/esc045_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/faqs/state-parks-and-camping/camping-in-a-state-forest",
  "boundaryRepresents": "About 12.8 acres of upland state forest east of County Road 551. This is a scouting outline, not a campsite, parking area or driving destination.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan state forest dispersed camping rules apply to eligible ground. The DNR compartment review describes access, not a designated campsite. Check current postings and closures.",
  "caution": "Scout on foot from legally parked access off County Road 551. The publicly mapped dirt approach crosses about 1 km of mapped wetland; driving, parking, trailer clearance and winter access are not verified.",
  "rulesSummary": "Free dispersed camping where permitted. No facilities; post the Michigan DNR camp registration card.",
  "rulesDetails": [
    "Camp more than one mile from any state forest campground. This guide area is separate from Cedar River North campground and Cedar River Pathway.",
    "Do not camp on the road, at trailheads, in wetland or on private property.",
    "Verify restrictions, signs, gates and road conditions. Do not count on driving to the polygon."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Dispersed camping guide area, not a campsite"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -87.3713584,
                45.4937265
              ],
              [
                -87.3716734,
                45.4929024
              ],
              [
                -87.3716674,
                45.4926957
              ],
              [
                -87.3716146,
                45.4926212
              ],
              [
                -87.3714765,
                45.4925858
              ],
              [
                -87.3713433,
                45.4926389
              ],
              [
                -87.3713112,
                45.4927001
              ],
              [
                -87.3713052,
                45.4929153
              ],
              [
                -87.3710462,
                45.4929582
              ],
              [
                -87.370774,
                45.4929474
              ],
              [
                -87.3705191,
                45.4927979
              ],
              [
                -87.3702331,
                45.4925714
              ],
              [
                -87.3700035,
                45.4922346
              ],
              [
                -87.3696745,
                45.4918303
              ],
              [
                -87.3695098,
                45.4916844
              ],
              [
                -87.369263,
                45.4915592
              ],
              [
                -87.3691372,
                45.4916823
              ],
              [
                -87.3690499,
                45.4918805
              ],
              [
                -87.3690299,
                45.4921119
              ],
              [
                -87.3692886,
                45.4922233
              ],
              [
                -87.3695416,
                45.4924191
              ],
              [
                -87.3697393,
                45.4926663
              ],
              [
                -87.3698758,
                45.4927889
              ],
              [
                -87.3701391,
                45.4929029
              ],
              [
                -87.3702531,
                45.4930383
              ],
              [
                -87.3699827,
                45.4937097
              ],
              [
                -87.36995,
                45.4938689
              ],
              [
                -87.3700064,
                45.4939822
              ],
              [
                -87.3698857,
                45.4941289
              ],
              [
                -87.3698915,
                45.494488
              ],
              [
                -87.3700326,
                45.4945838
              ],
              [
                -87.3700692,
                45.4947089
              ],
              [
                -87.36994,
                45.4947468
              ],
              [
                -87.3699175,
                45.4951314
              ],
              [
                -87.3698835,
                45.4951561
              ],
              [
                -87.3698363,
                45.4951331
              ],
              [
                -87.3697093,
                45.4950175
              ],
              [
                -87.3695057,
                45.4949
              ],
              [
                -87.3688055,
                45.4946349
              ],
              [
                -87.3688662,
                45.4906722
              ],
              [
                -87.3698944,
                45.4906991
              ],
              [
                -87.3701246,
                45.4913164
              ],
              [
                -87.3709333,
                45.492049
              ],
              [
                -87.3716568,
                45.492643
              ],
              [
                -87.3718938,
                45.4930064
              ],
              [
                -87.3714195,
                45.4940958
              ],
              [
                -87.3712888,
                45.4950335
              ],
              [
                -87.3712427,
                45.4947725
              ],
              [
                -87.3713126,
                45.4945463
              ],
              [
                -87.3713584,
                45.4937265
              ]
            ]
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-18"
},
  {
  "id": "mi-d4-road-uplands-dispersed-area",
  "name": "County Road D-4 Uplands — Dispersed Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-boondocking-rule-area-outline",
  "status": "available",
  "sourceName": "Michigan DNR Compartment 33042 and mapped state surface rights",
  "sourceUrl": "https://www2.dnr.state.mi.us/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Escanaba/2027/esc042_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/faqs/state-parks-and-camping/camping-in-a-state-forest",
  "boundaryRepresents": "About 16 acres of mapped state forest uplands east of the existing County Road 366 guide, excluding mapped wetlands and roads. Not a campsite, parking area, or property survey.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan DNR reports camping in this compartment. Dispersed camping is allowed only on eligible state forest land under current state rules and postings.",
  "caution": "Approach from County Road 366 to County Road D-4. Scout on foot from a legal parking location; parking, turnarounds, trailer access and overnight vehicle spots have not been verified. Check current gates and postings.",
  "rulesSummary": "Free dispersed camping where permitted; post a Michigan DNR camp registration card. No developed facilities.",
  "rulesDetails": [
    "Camp more than one mile from a state forest campground; obey current postings and closures.",
    "Stay away from road shoulders, wetlands, adjoining private land and the forest track.",
    "Use the outline for scouting only. Do not block the road or camp at the junction."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Dispersed camping guide area, not a campsite"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -87.4061218,
                45.5292678
              ],
              [
                -87.4063915,
                45.528849
              ],
              [
                -87.4063989,
                45.5285042
              ],
              [
                -87.4064739,
                45.5280818
              ],
              [
                -87.406827,
                45.5275512
              ],
              [
                -87.406961,
                45.5264689
              ],
              [
                -87.4070974,
                45.5260413
              ],
              [
                -87.4079127,
                45.5252555
              ],
              [
                -87.4090833,
                45.5244246
              ],
              [
                -87.4094725,
                45.5239088
              ],
              [
                -87.4097209,
                45.5236584
              ],
              [
                -87.4104796,
                45.5236563
              ],
              [
                -87.4089341,
                45.5257433
              ],
              [
                -87.4080761,
                45.5270666
              ],
              [
                -87.4079065,
                45.527692
              ],
              [
                -87.4072224,
                45.528783
              ],
              [
                -87.4072128,
                45.5288611
              ],
              [
                -87.4073793,
                45.5297317
              ],
              [
                -87.4075402,
                45.5300447
              ],
              [
                -87.4065326,
                45.5301453
              ],
              [
                -87.4064165,
                45.5299738
              ],
              [
                -87.4061218,
                45.5292678
              ]
            ]
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-18"
},
{
  "id": "mi-dickinson-camp-nine-road-dispersed-area",
  "name": "Camp Nine Road Uplands — Dispersed Camping Area",
  "stateCode": "MI",
  "category": "State / Local Areas · Dispersed camping",
  "campingLayer": "boondocking",
  "opportunityKind": "official-boondocking-rule-area-outline",
  "status": "available",
  "sourceName": "Michigan DNR Crystal Falls Compartment 12064 and mapped state-owned surface",
  "sourceUrl": "https://www2.dnr.state.mi.us/PUBLICATIONS/pdfs/ForestsLandWater/Cmpt_Reviews/Crystal_Falls/2026/cry064_comp_info.pdf#page=2",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/faqs/state-parks-and-camping/camping-in-a-state-forest",
  "boundaryRepresents": "About 57 acres of mapped state forest uplands outside buffered wetlands and mapped roads. A scouting outline, not an individual campsite or property survey.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan DNR documents dispersed camping in this forest compartment. General state forest dispersed-camping rules still govern eligible land; obey all signs and current closures.",
  "caution": "Camp Nine Road is seasonal. Use the mapped open forest spur as a reference and scout on foot from a lawful place to park. Wet sections may be impassable. No parking, turnaround, rig clearance or overnight vehicle spot is verified. This is within a deer wintering complex; give wintering deer space.",
  "rulesSummary": "Free dispersed camping only on eligible state forest land. Post the registration card; there are no campground amenities.",
  "rulesDetails": [
    "Camp more than one mile from a state forest campground. Observe state signs and current closures.",
    "Avoid roadsides, private land, streams and wetlands. Use the outline to scout, not as a driving destination.",
    "Do not block the road or camp in a road junction."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Dispersed camping guide area, not a campsite"
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [
            [
              [
                -87.6760353,
                46.0748304
              ],
              [
                -87.6756007,
                46.0746407
              ],
              [
                -87.6755095,
                46.0745848
              ],
              [
                -87.675295,
                46.0745104
              ],
              [
                -87.6750804,
                46.0743318
              ],
              [
                -87.6746941,
                46.074209
              ],
              [
                -87.6744313,
                46.0740862
              ],
              [
                -87.6743884,
                46.0740824
              ],
              [
                -87.6741953,
                46.0738443
              ],
              [
                -87.6739109,
                46.0736991
              ],
              [
                -87.6737715,
                46.07358
              ],
              [
                -87.6734335,
                46.0733902
              ],
              [
                -87.6731921,
                46.073353
              ],
              [
                -87.6728595,
                46.0733381
              ],
              [
                -87.6723874,
                46.0733605
              ],
              [
                -87.6721997,
                46.0733605
              ],
              [
                -87.6721041,
                46.0733412
              ],
              [
                -87.6719718,
                46.0733704
              ],
              [
                -87.6719414,
                46.0733455
              ],
              [
                -87.6717276,
                46.0733121
              ],
              [
                -87.671556,
                46.0732377
              ],
              [
                -87.6713843,
                46.0730888
              ],
              [
                -87.6712341,
                46.0729102
              ],
              [
                -87.6712287,
                46.0728209
              ],
              [
                -87.671277,
                46.0726385
              ],
              [
                -87.671395,
                46.0724115
              ],
              [
                -87.6713736,
                46.0722366
              ],
              [
                -87.6712388,
                46.0720989
              ],
              [
                -87.6709927,
                46.07211
              ],
              [
                -87.6706977,
                46.072084
              ],
              [
                -87.6705099,
                46.0719798
              ],
              [
                -87.6703382,
                46.0719388
              ],
              [
                -87.6698125,
                46.0719649
              ],
              [
                -87.6697696,
                46.0719723
              ],
              [
                -87.6697213,
                46.0720319
              ],
              [
                -87.6696355,
                46.0720728
              ],
              [
                -87.6695014,
                46.0721026
              ],
              [
                -87.6693726,
                46.0720989
              ],
              [
                -87.6692868,
                46.0720579
              ],
              [
                -87.6690454,
                46.0718607
              ],
              [
                -87.6689006,
                46.0718049
              ],
              [
                -87.6684446,
                46.0716821
              ],
              [
                -87.6679779,
                46.0716113
              ],
              [
                -87.6678921,
                46.0716151
              ],
              [
                -87.6678277,
                46.0717118
              ],
              [
                -87.6675702,
                46.0717156
              ],
              [
                -87.6672859,
                46.0717453
              ],
              [
                -87.6663203,
                46.0716039
              ],
              [
                -87.6659823,
                46.0716374
              ],
              [
                -87.6656873,
                46.0715965
              ],
              [
                -87.6655264,
                46.0716634
              ],
              [
                -87.6651587,
                46.0716689
              ],
              [
                -87.6648987,
                46.0718681
              ],
              [
                -87.664711,
                46.0718942
              ],
              [
                -87.6645983,
                46.0718272
              ],
              [
                -87.6644267,
                46.0716634
              ],
              [
                -87.6641745,
                46.0716188
              ],
              [
                -87.663917,
                46.071522
              ],
              [
                -87.6635599,
                46.0714334
              ],
              [
                -87.663539,
                46.0691954
              ],
              [
                -87.6643502,
                46.0691649
              ],
              [
                -87.6646916,
                46.0692088
              ],
              [
                -87.6656702,
                46.069232
              ],
              [
                -87.665916,
                46.0693066
              ],
              [
                -87.6663647,
                46.0695722
              ],
              [
                -87.6667526,
                46.0697234
              ],
              [
                -87.6669231,
                46.0697708
              ],
              [
                -87.6678934,
                46.0698809
              ],
              [
                -87.668226,
                46.070027
              ],
              [
                -87.6685277,
                46.0700935
              ],
              [
                -87.6694043,
                46.0700968
              ],
              [
                -87.6696953,
                46.0702482
              ],
              [
                -87.6701696,
                46.0703971
              ],
              [
                -87.6703613,
                46.0704245
              ],
              [
                -87.6710135,
                46.0704553
              ],
              [
                -87.6712162,
                46.0706077
              ],
              [
                -87.6711187,
                46.0706259
              ],
              [
                -87.6709119,
                46.0706093
              ],
              [
                -87.6709649,
                46.070764
              ],
              [
                -87.6708384,
                46.0708678
              ],
              [
                -87.6709351,
                46.0708826
              ],
              [
                -87.6710222,
                46.0711134
              ],
              [
                -87.6711778,
                46.0711916
              ],
              [
                -87.6714567,
                46.07124
              ],
              [
                -87.6718108,
                46.071199
              ],
              [
                -87.6721648,
                46.0710985
              ],
              [
                -87.6722558,
                46.0709422
              ],
              [
                -87.6727772,
                46.0709346
              ],
              [
                -87.6729699,
                46.071134
              ],
              [
                -87.6734494,
                46.0714656
              ],
              [
                -87.6736978,
                46.0715751
              ],
              [
                -87.6740422,
                46.0716642
              ],
              [
                -87.6743066,
                46.072259
              ],
              [
                -87.6747519,
                46.0727215
              ],
              [
                -87.6753264,
                46.0730524
              ],
              [
                -87.6756726,
                46.0731709
              ],
              [
                -87.6759261,
                46.0732038
              ],
              [
                -87.6765772,
                46.0732319
              ],
              [
                -87.67714,
                46.0733945
              ],
              [
                -87.6774649,
                46.0735272
              ],
              [
                -87.6778225,
                46.073522
              ],
              [
                -87.6781619,
                46.0731928
              ],
              [
                -87.6779671,
                46.0729781
              ],
              [
                -87.677813,
                46.0729736
              ],
              [
                -87.6779878,
                46.0728832
              ],
              [
                -87.6783131,
                46.0726556
              ],
              [
                -87.6784256,
                46.0725529
              ],
              [
                -87.6785485,
                46.0723937
              ],
              [
                -87.6787216,
                46.0728442
              ],
              [
                -87.6782104,
                46.0732266
              ],
              [
                -87.6781557,
                46.0732898
              ],
              [
                -87.6779525,
                46.0737743
              ],
              [
                -87.6778736,
                46.0740319
              ],
              [
                -87.6779339,
                46.0743452
              ],
              [
                -87.6779336,
                46.0745151
              ],
              [
                -87.6774847,
                46.0745294
              ],
              [
                -87.6767732,
                46.0745965
              ],
              [
                -87.6763422,
                46.0747323
              ],
              [
                -87.6760764,
                46.0748851
              ],
              [
                -87.6760353,
                46.0748304
              ]
            ]
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-18"
},
{
    "id": "wi-iron-county-forest-outline-v23124",
    "name": "Iron County Forest",
    "stateCode": "WI",
    "category": "County forest boondocking/dispersed context",
    "campingLayer": "boondocking",
    "opportunityKind": "official-boondocking-rule-area-outline",
    "status": "available",
    "type": "arcgis-query",
    "sourceName": "Wisconsin DNR County Forests FeatureServer and Iron County Forest rules",
    "sourceUrl": "https://services5.arcgis.com/Ul9AyFFeFTjf08DW/ArcGIS/rest/services/County_Forests/FeatureServer/0",
    "layerUrl": "https://services5.arcgis.com/Ul9AyFFeFTjf08DW/ArcGIS/rest/services/County_Forests/FeatureServer/0",
    "where": "PROP_NAME = 'Iron County Forest'",
    "outFields": "FID,FR_PROP_CO,PROP_NAME,CHANGE_DT,CHANGE_BY,COLL_CODE,COLL_TEXT",
    "outSR": 4326,
    "boundaryRepresents": "Iron County Forest land polygon from official Wisconsin DNR county-forest data; not the whole county and not private registration locations.",
    "exactCampingBoundary": false,
    "officialCampingLegality": "Iron County allows camping anywhere within eligible County Forest land for up to two weeks at no charge, with county registration. Named developed/rustic sites remain separate.",
    "caution": "Official county-forest boundary only, not a campsite. Remote camping is allowed for up to two weeks at no charge with registration, but verify county ownership, legal-road access, gates, timber activity, postings and current restrictions. Do not use private registration submissions as public campsite pins.",
    "recommendedUse": "context-only",
    "rulesSummary": "Remote camping is allowed on eligible Iron County Forest land for up to two weeks at no charge, with county registration.",
    "rulesDetails": [
      "Camp only on Iron County Forest land with legal access.",
      "County registration is required; private registrant locations are not a public campsite inventory.",
      "Potato River Falls, Foster Falls, Wren Falls and Shay Dam remain separate named records.",
      "The outline does not encode private inholdings, roads, gates, timber operations or temporary closures."
    ],
    "labelPlacement": "one label per major separated polygon part; tiny fragments suppressed to avoid clutter",
    "lastChecked": "2026-07-23",
    "dataCorrectionVersion": "v23.1.124",
    "dataCorrectionFile": "data/area-outlines-v23.1.124.js"
  }
];

  function clean(v){ return String(v == null ? '' : v).trim().toLowerCase(); }
  Object.keys(PATCHES).forEach(id => {
    const row = window.CAMPING_AREA_OUTLINES.find(x => clean(x.id) === clean(id));
    if(row) Object.assign(row, PATCHES[id]);
  });
  ADDITIONS.forEach(row => {
    if(!window.CAMPING_AREA_OUTLINES.some(x => clean(x.id) === clean(row.id))) window.CAMPING_AREA_OUTLINES.push(row);
  });
})();

/* v23.1.306: named federal no-fee camping area references, not site pins or drive-in routes. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const order='https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest';
  const catalog='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/';
  const rows=[
    ['mi-alger-halfmoon-lake-nofee-camping-area','Halfmoon Lake',5087112,-86.65878005,46.25256992,835],
    ['mi-alger-rock-lake-nofee-camping-area','Rock Lake',5089688,-86.65897205,46.25005272,599],
    ['mi-alger-hike-lake-nofee-camping-area','Hike Lake',5092473,-86.66054295,46.24797362,352]
  ];
  for(const [id,name,objectId,lng,lat,metres] of rows){
    if(window.CAMPING_AREA_OUTLINES.some(row=>row.id===id)) continue;
    window.CAMPING_AREA_OUTLINES.push({id,name:name+' — No-fee Camping Area',stateCode:'MI',
      category:'Federal Areas · Backpack camping',campingLayer:'boat-backpack',
      opportunityKind:'official-no-fee-camping-area-reference',status:'available',
      sourceName:'Forest Service recreation inventory and surface ownership, NWI and signed motor-vehicle map',
      sourceUrl:catalog+objectId,rulesSourceUrl:order,
      boundaryRepresents:'Forest Service inventory-area reference on public forest land, not a campsite, an entrance, a vehicle destination or a legal boundary.',
      exactCampingBoundary:false,
      officialCampingLegality:'Agency lists this named camping area as open and no fee. Use eligible forest land and obey current posted restrictions.',
      caution:'Nonmotor planning only. No confirmed marked summer trail, parking, boat launch or legal vehicle route to this marker. Nearby wetlands and water can block a direct approach; verify a safe walk-in route and authorized parking before travel.',
      recommendedUse:'context-only',rulesSummary:'No fee listed. Camp at least 50 feet from water unless posted otherwise; never camp at the reference dot just because it is mapped.',
      rulesDetails:[
        'Nearest mapped public motor segment is FR 2269F (high clearance), approximately '+metres+' m away in a straight line, not a walking distance or recommended approach.',
        'Stay on eligible Forest Service land; avoid private land, wetland crossings, fire restrictions and signed closures.',
        'Council Lake’s nearby permit-required camps are a separate area. No drive-in camping or winter road access is implied.'
      ],
      geojson:{type:'FeatureCollection',features:[{type:'Feature',properties:{label:'Approximate camping-area reference only'},geometry:{type:'Point',coordinates:[lng,lat]}}]},
      lastChecked:'2026-12-18',dataCorrectionVersion:'v23.1.306',dataCorrectionFile:'data/area-outlines-v23.1.124.js'});
  }
})();

/* v23.1.308: two named Chippewa federal area references, not routing pins. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const additions=[
  {
    "id": "mi-chippewa-little-soldier-lake-nofee-camping-area",
    "name": "Little Soldier Lake — No-fee Camping Area",
    "stateCode": "MI",
    "category": "Federal Areas · Backpack camping",
    "campingLayer": "boat-backpack",
    "opportunityKind": "official-no-fee-camping-area-reference",
    "status": "available",
    "sourceName": "US Forest Service recreation inventory, surface ownership, MVUM and National Wetlands Inventory",
    "sourceUrl": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/5098855",
    "rulesSourceUrl": "https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest",
    "boundaryRepresents": "Agency inventory-area reference, not a campsite pad, parking location, legal boundary or route.",
    "exactCampingBoundary": false,
    "officialCampingLegality": "Agency lists this named camping area as open and no fee. Use eligible federal land and obey posted closures.",
    "caution": "The inventory dot is next to the roadside and mapped wetland; never camp or park on it. Verify legal parking and a suitable inland route. No confirmed site-specific summer foot trail or vehicle pad.",
    "recommendedUse": "context-only",
    "rulesSummary": "No fee listed; obey the 50-foot water setback unless a signed exception applies.",
    "rulesDetails": [
      "FR 3600 East Soldiers is a high-clearance road mapped for year-round use; no winter plowing, vehicle fit or open gate is established. The named paid Soldier Lake Campground is a different place.",
      "Check actual access, closures, wet ground and posted fire restrictions. Do not use this dot as a camping or turn-by-turn destination."
    ],
    "geojson": {
      "type": "FeatureCollection",
      "features": [
        {
          "type": "Feature",
          "properties": {
            "label": "Camping-area planning reference only"
          },
          "geometry": {
            "type": "Point",
            "coordinates": [
              -84.8567424,
              46.34799174
            ]
          }
        }
      ]
    },
    "lastChecked": "2026-12-18",
    "dataCorrectionVersion": "v23.1.308",
    "dataCorrectionFile": "data/area-outlines-v23.1.124.js"
  },
  {
    "id": "mi-chippewa-salt-lake-nofee-camping-area",
    "name": "Salt Lake — No-fee Camping Area",
    "stateCode": "MI",
    "category": "Federal Areas · Backpack camping",
    "campingLayer": "boat-backpack",
    "opportunityKind": "official-no-fee-camping-area-reference",
    "status": "available",
    "sourceName": "US Forest Service recreation inventory, surface ownership, MVUM and National Wetlands Inventory",
    "sourceUrl": "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/5093213",
    "rulesSourceUrl": "https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest",
    "boundaryRepresents": "Agency inventory-area reference, not a campsite pad, parking location, legal boundary or route.",
    "exactCampingBoundary": false,
    "officialCampingLegality": "Agency lists this named camping area as open and no fee. Use eligible federal land and obey posted closures.",
    "caution": "Nearest public road is 58 m away across federal ground, not an authorized drive-up connection. No confirmed marked foot trail or legal parking at the dot.",
    "recommendedUse": "context-only",
    "rulesSummary": "No fee listed; obey the 50-foot water setback unless a signed exception applies.",
    "rulesDetails": [
      "FR 3566 is a high-clearance road mapped for passenger vehicle use April 1–November 30 only. Check signs and conditions. Three Lakes Campground is a different fee campground.",
      "Check actual access, closures, wet ground and posted fire restrictions. Do not use this dot as a camping or turn-by-turn destination."
    ],
    "geojson": {
      "type": "FeatureCollection",
      "features": [
        {
          "type": "Feature",
          "properties": {
            "label": "Camping-area planning reference only"
          },
          "geometry": {
            "type": "Point",
            "coordinates": [
              -84.99210944,
              46.33280773
            ]
          }
        }
      ]
    },
    "lastChecked": "2026-12-18",
    "dataCorrectionVersion": "v23.1.308",
    "dataCorrectionFile": "data/area-outlines-v23.1.124.js"
  }
];
  for(const r of additions)if(!window.CAMPING_AREA_OUTLINES.some(x=>x.id===r.id))window.CAMPING_AREA_OUTLINES.push(r);
})();

/* v23.1.312: a donation-supported reserved tent area, not a vehicle camping pin. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={
  "id": "mi-baraga-lightfoot-bay-reserved-camping-area",
  "name": "Lightfoot Bay — Reserved Tent Camping",
  "stateCode": "MI",
  "category": "State / Local Areas · Reserved tent camping",
  "campingLayer": "boat-backpack",
  "opportunityKind": "land-trust-reserved-camping-area-reference",
  "status": "available",
  "sourceName": "Keweenaw Land Trust: property rules, reservable properties and trail map",
  "sourceUrl": "https://keweenawlandtrust.org/protected-lands/lightfoot-bay-cooperative-coastal-wetlands-nature-area",
  "rulesSourceUrl": "https://keweenawlandtrust.org/protected-lands/lightfoot-bay-cooperative-coastal-wetlands-nature-area",
  "boundaryRepresents": "Approximate cabin-area reference estimated from the land trust trail map, not a tent pad, parking waypoint, legal boundary or route.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Keweenaw Land Trust allows tent camping and overnight stays in two rustic cabins by advance reservation only.",
  "caution": "Ask the land trust where to pitch your tent and where to park. No vehicle camping, open dispersed camping or guaranteed winter road access. Use the current directions on the land trust page.",
  "recommendedUse": "context-only",
  "rulesSummary": "Advance reservation required even for tents. The land trust describes reservations as supported by free-will, after-use donations.",
  "rulesDetails": [
    "The existing trail map labels cabins and outhouses but does not designate tent pads. Follow the host’s instructions on where to camp. No outside fires under the published cabin-use rules.",
    "The historic cabin is available in three seasons; the smaller winter cabin is offered year-round. The road may not be plowed past the cemetery; confirm winter arrangements directly. Expect weak or no cell service."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Approximate reserved camping vicinity only"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [
            -88.2011,
            46.8932
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-18",
  "dataCorrectionVersion": "v23.1.312",
  "dataCorrectionFile": "data/area-outlines-v23.1.124.js"
};
  if(!window.CAMPING_AREA_OUTLINES.some(row=>row.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();

/* v23.1.314: reviewed official forest dispersed camping context (not a launch). */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={
  "id": "mi-iron-block-house-dispersed-camping-area",
  "name": "Block House — Paint River Dispersed Camping Area",
  "stateCode": "MI",
  "category": "Federal Areas · Dispersed camping",
  "campingLayer": "boat-backpack",
  "opportunityKind": "official-dispersed-camping-area-reference",
  "status": "available",
  "sourceName": "Ottawa National Forest environmental assessment, agency-owned surface and motor vehicle use map",
  "sourceUrl": "https://bridgemi.com/wp-content/uploads/2026/02/Silver-Branch-Environmental-Assessment.pdf#page=17",
  "rulesSourceUrl": "https://www.fs.usda.gov/r09/ottawa/alerts",
  "sourceUrls": [
    "https://bridgemi.com/wp-content/uploads/2026/02/Silver-Branch-Environmental-Assessment.pdf#page=17",
    "https://www.fs.usda.gov/r09/ottawa/alerts",
    "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1/22400136",
    "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/64747",
    "https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/5108197"
  ],
  "boundaryRepresents": "Inland planning reference on verified Forest Service land next to the old campground, not an individual campsite, overnight parking place, boat launch, route or legal boundary.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "The Forest Service describes ongoing and welcome dispersed camping around the former Block House Campground. Its facility inventory separately lists the nearby canoe access, not a reopened campground. Current forest orders and signs apply.",
  "caution": "Do not camp or park at the canoe launch or at this reference dot. The Forest Service has planned work to separate parking from dispersed recreation; posted construction or closures may change access. No specific drive-in pad, direct shoreline access or winter maintenance has been verified.",
  "recommendedUse": "context-only",
  "rulesSummary": "Ordinary no-fee dispersed tent camping on eligible national forest ground; no designated campsite or overnight parking privileges implied.",
  "rulesDetails": [
    "Published current MVUM classifies FDR 2180 and 2189 as open to highway-legal vehicles yearlong. That is not evidence of plowing, a legally usable spur or a camp pad on the route. Observe current signs and restrictions.",
    "Use lawful existing parking and established low-impact camping areas away from the carry-in access and follow forest orders. Do not assume the designated river corridor allows camping everywhere."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Approximate dispersed camping vicinity; no navigation"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [
            -88.6327,
            46.24245
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-18",
  "dataCorrectionVersion": "v23.1.314",
  "dataCorrectionFile": "data/area-outlines-v23.1.124.js"
};
  if(!window.CAMPING_AREA_OUTLINES.some(row=>row.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();

/* v23.1.315: reserve exact campsites and road directions for verified locations. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={
  "id": "mi-marquette-republic-beach-tent-area",
  "name": "Republic Township Beach — Rustic Tent Camping",
  "stateCode": "MI",
  "category": "State / Local Areas · Designated tent camping",
  "campingLayer": "boat-backpack",
  "opportunityKind": "official-designated-tent-camping-area-reference",
  "status": "available",
  "sourceUrl": "https://www.republicmichigan.com/organizations/campgrounds/republic-township-beach-camping/",
  "rulesSourceUrl": "https://www.republicmichigan.com/organizations/campgrounds/republic-township-beach-camping/",
  "sourceName": "Republic Township public camping rules and Michigan aerial",
  "recommendedUse": "context-only",
  "exactCampingBoundary": false,
  "boundaryRepresents": "Township beach tenting-area vicinity only; not a campsite, launch, vehicle overnight site or a legal boundary.",
  "officialCampingLegality": "Republic Township explicitly allows paid rustic tenting behind the beach changing room.",
  "caution": "Camp only in the township’s signed tent area. Do not sleep at the ramp, beach or in the roadside lot; no RV camping or exact tent pad established here.",
  "rulesSummary": "$10/night for rustic tents; township gives a 24-hour deposit location at its office, not the beach.",
  "rulesDetails": [
    "Follow current Republic Township instructions and posted restrictions. This is separate from Northern Lights Campground. Small fires only in designated fire rings under township rules."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Approximate beach tenting vicinity only"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [
            -87.99306,
            46.41154
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-18",
  "dataCorrectionVersion": "v23.1.315",
  "dataCorrectionFile": "data/area-outlines-v23.1.124.js"
};
  if(!window.CAMPING_AREA_OUTLINES.some(row=>row.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();

/* v23.1.316: verified state upland outside the Groveland wildlife area; no route. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={"id":"mi-dickinson-groveland-east-uplands-dispersed-area","name":"Groveland Mine Ponds — East State Forest Dispersed Area","stateCode":"MI","category":"State / Local Areas · Walk-in dispersed camping","campingLayer":"boat-backpack","opportunityKind":"state-forest-dispersed-area-planning-outline","status":"available","sourceName":"Felch Township, DNR Crystal Falls Compartment 113, state surface rights, wildlife boundary, and NWI","sourceUrl":"https://felchtownship.gov/recreation/","rulesSourceUrl":"https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","sourceUrls":["https://felchtownship.gov/recreation/","https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/Cmpt_Reviews/Crystal_Falls/2025/cry113_comp_info.pdf#page=1","https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRWILDLandsOPENDATA/FeatureServer/2/103","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/4","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNR_ROADS/FeatureServer/0/49334","https://www2.dnr.state.mi.us/Publications/PDFS/HuntingWildlifeHabitat/SGA/Groveland_Mine_Flooding_SWMA_map.pdf"],"boundaryRepresents":"A small filtered upland state-forest planning area, approximately 6.8 acres. It is not a surveyed campsite boundary or a parking/directions destination.","exactCampingBoundary":false,"officialCampingLegality":"Felch Township identifies no-fee camping around Groveland on eligible state land; use ordinary state-forest dispersed camping only on land outside the wildlife-management boundary.","caution":"Walk-in planning only. Do not enter old mine or tailings areas, assume permission within the wildlife unit, cross private land, camp at launches or treat secondary two-tracks as a verified drive-in route. Find legal turnout or parking before considering this area.","recommendedUse":"context-only","rulesSummary":"Free dispersed camping on eligible state-forest land; display a current Michigan DNR camp registration card. Obey all posted limits and closures, and remain more than one mile from a state forest campground.","rulesDetails":["Only a portion of the wooded upland east of South Pond is shown. It was screened against the current DNR wildlife property, mapped wetlands with a 50-metre planning buffer, closed route listings and public state surface ownership. The buffer is an audit screen, not a claim about the legal water setback.","Do not assume access to the old West Pond route. No campsite surface, parking space, plowing, 2WD/towability or final signed walk-in route was verified. Verify conditions and avoid former mine land or closed gates."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Eligible state-forest planning area, not a campground"},"geometry":{"type":"Polygon","coordinates":[[[-87.94598608227403,45.958985361364846],[-87.94687094758626,45.95907762678423],[-87.9476773474127,45.9593367002431],[-87.9478423698816,45.95978364165173],[-87.947851350619,45.95980563443817],[-87.94786192186434,45.95982728060851],[-87.94787405631556,45.959848524253985],[-87.94788772263286,45.95986931050539],[-87.94790288551985,45.95988958567493],[-87.9479195058146,45.959909297394645],[-87.94793754059066,45.95992839475191],[-87.94795694326812,45.959946828420904],[-87.94797766373381,45.95996455078994],[-87.94799964847068,45.95998151608446],[-87.9480494549825,45.96001804073966],[-87.9478246971726,45.960368301040354],[-87.94781169242339,45.960390081657614],[-87.94780034256021,45.96041230774638],[-87.94779067879128,45.96043491819661],[-87.94778272768895,45.96045785084135],[-87.94777651111681,45.96048104262774],[-87.94777204616943,45.96050442979039],[-87.94776934512535,45.960527948026545],[-87.94776841541334,45.960551532673016],[-87.94776925959187,45.96057511888396],[-87.9477718753422,45.96059864180914],[-87.94777625547452,45.960622036772264],[-87.94779024091409,45.9606840278482],[-87.94708033369862,45.96042494356845],[-87.94646098409564,45.960187403160546],[-87.94644658153241,45.960182203725616],[-87.94643182248379,45.96017751569107],[-87.94641674425338,45.960173350905926],[-87.94640138495151,45.96016971989671],[-87.9463857833989,45.96016663184081],[-87.94636997902846,45.960164094543266],[-87.9463540117858,45.96016211441714],[-87.9463379220281,45.96016069646717],[-87.94632175042224,45.96015984427723],[-87.94630553784195,45.96015956000126],[-87.94559410769318,45.9601595595386],[-87.94547538934589,45.96013892775339],[-87.94535182122497,45.95980607073704],[-87.94534739835228,45.959795274589105],[-87.94534220865333,45.9597846457869],[-87.94533626505518,45.95977421080494],[-87.94532958236258,45.959763995634745],[-87.94532217722133,45.959754025720414],[-87.9453140680766,45.95974432589515],[-87.94530527512711,45.959734920319356],[-87.9452958202748,45.95972583242056],[-87.94500598690458,45.95946138921038],[-87.94494533650277,45.95910922059039],[-87.94598608227403,45.958985361364846]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.316","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!window.CAMPING_AREA_OUTLINES.some(row=>row.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();

/* v23.1.317: the museum confirms paid camping but not the exact tent/pad location. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={
  "id": "mi-luce-tahquamenon-logging-museum-paid-camping-area",
  "name": "Tahquamenon Logging Museum — Property Camping",
  "stateCode": "MI",
  "category": "State / Local Areas · Paid tent camping",
  "campingLayer": "boat-backpack",
  "opportunityKind": "operator-confirmed-camping-area-reference",
  "status": "available",
  "sourceName": "Tahquamenon Logging Museum camping and event information; inspected museum property on state aerial",
  "sourceUrl": "https://www.loggingmuseum.com/index.php",
  "rulesSourceUrl": "https://www.loggingmuseum.com/index.php",
  "sourceUrls": [
    "https://www.loggingmuseum.com/index.php",
    "https://www.loggingmuseum.com/index.php?page=Book_Your_Event",
    "https://www.loggingmuseum.com/index.php?page=Our_Location",
    "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
  ],
  "boundaryRepresents": "Museum camping-property planning reference only. It is not a location to pitch your tent, park overnight or choose an RV pad.",
  "recommendedUse": "context-only",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Museum advertises public paid onsite camping. Call the museum to arrange placement. No need to book an event simply to inquire about camping.",
  "caution": "This is not the museum lot or a Tahquamenon Falls State Park campground. The exact campground entrance, placement and RV fit were not published; follow staff instructions.",
  "rulesSummary": "Museum publishes $10 plus tax for tent without electric, $20 plus tax per night for rustic camping with electric. Ask operator for rates and access.",
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Approximate paid overnight camping property only"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [
            -85.51031,
            46.37069
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-18",
  "dataCorrectionVersion": "v23.1.317",
  "dataCorrectionFile": "data/area-outlines-v23.1.124.js"
};
  if(!window.CAMPING_AREA_OUTLINES.some(row=>row.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();

/* v23.1.320: distinguish nearby walk-in upland areas from directory pins. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={"id":"mi-alger-hickey-creek-mosquito-pond-uplands","name":"Hickey Creek & Mosquito Pond — Dispersed Camping Uplands","stateCode":"MI","category":"Federal Areas · Walk-in dispersed camping","campingLayer":"boat-backpack","opportunityKind":"forest-dispersed-camping-upland-planning","status":"available","sourceName":"Current Hiawatha Forest order, Forest Service owned surface and signed road GIS, National Wetlands Inventory","sourceUrl":"https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0","rulesSourceUrl":"https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest","sourceUrls":["https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/65032","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/61191","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1/22344600","https://thedyrt.com/camping/michigan/hickey-creek-dispersed-hiawatha-nf","https://thedyrt.com/camping/michigan/mosquito-pond-dispersed-hiawatha-nf"],"boundaryRepresents":"Two small planning outlines on Forest Service land, away from the Hickey Creek fork and the Mosquito Pond shore. Not a campsite, parking spot, legal boundary, trail, or route.","exactCampingBoundary":false,"officialCampingLegality":"Current Hiawatha forest order governs ordinary no-fee dispersed camping here. Use only eligible federal ground and obey closures and posted limits. No independently verified campsite or motorized overnight spot at either directory point.","caution":"Have a legal parking plan and check for wet ground and posted restrictions before setting out. No verified final footpaths, parking or trailer access. The pond edge, road forks, marked day-use locations and established trails are not campsites.","recommendedUse":"context-only","rulesSummary":"No fee for ordinary dispersed camping. Keep at least 50 feet from water unless otherwise posted; current official restrictions take precedence over directory listings.","rulesDetails":["Two separated screened uplands: about 8 acres inland of Hickey Creek / FR 2509A and 4.6 acres south of Mosquito Pond / M38C. Map uses 30 m screening buffers for wetlands and mapped forest roads. These are planning buffers, not guarantees of dry ground, access or legal camp spots.","FR 2509 and M38C are mapped for year-round travel and part of FR 2509A has a seasonal designation. Do not infer winter passability, overnight parking or lawful off-road driving. This is roughly 2.1 km from the existing Hickey Marsh M-28 community guide; that guide remains separate.","No toilets, hookups, potable water or other campsite facilities verified. No evidence of permission to sleep in a vehicle at these outlines."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Hickey Creek upland"},"geometry":{"type":"Polygon","coordinates":[[[-86.51527261035545,46.36982481610172],[-86.51538495130136,46.36980561620065],[-86.5154985898589,46.36979051235773],[-86.51561321457736,46.369779545968115],[-86.51572851130388,46.369772747087524],[-86.51584416404427,46.36977013434967],[-86.51595985582888,46.36977171491534],[-86.51607526958108,46.369777484452676],[-86.51619008898602,46.369787427149106],[-86.51630399935739,46.36980151575467],[-86.51641668849965,46.369819711656646],[-86.51652784756348,46.36984196498537],[-86.51663717189199,46.36986821475083],[-86.51674436185561,46.369898389009954],[-86.51676036024804,46.369903583680355],[-86.51681085605375,46.370063173087246],[-86.51682301794727,46.37010472101616],[-86.51686467604848,46.370259481118055],[-86.51696839165186,46.370302764498916],[-86.51705630554997,46.370341710895055],[-86.51714108347933,46.370383857246026],[-86.51725065861586,46.37044146912894],[-86.5173166374852,46.37047774113795],[-86.51738029153763,46.37051595192294],[-86.51751029116797,46.37059746045442],[-86.5175906761065,46.37065083155488],[-86.51766652825684,46.37070729222223],[-86.51777585083464,46.37079347584295],[-86.5178039889346,46.370816160051255],[-86.51792010875842,46.370911897558784],[-86.51801236972628,46.37099421641776],[-86.5180275322268,46.371008880202005],[-86.5180392085129,46.37105096630173],[-86.51805505494697,46.371130310929274],[-86.51806488058553,46.37121012088237],[-86.51806865847098,46.371290177409],[-86.51806637822199,46.37137026108037],[-86.51805804606204,46.37145015239232],[-86.51804368480276,46.37152963236701],[-86.51802333378167,46.37160848315307],[-86.51799704875462,46.37168648862283],[-86.51796490174331,46.371763434964635],[-86.51792698083801,46.37183911126909],[-86.51788338995648,46.37191331010704],[-86.51783424855935,46.371985828098275],[-86.51777969132283,46.37205646646902],[-86.51771986776978,46.372125031596816],[-86.51768709257317,46.37215850246293],[-86.51755342240064,46.37211490614996],[-86.51744612223158,46.372076548637835],[-86.51737359647714,46.372046249268344],[-86.51729760069968,46.37201071516561],[-86.51721478015897,46.37196780001419],[-86.51713360630939,46.37191957073392],[-86.51700951992581,46.371835475513365],[-86.51690042740769,46.37176123716965],[-86.51683057266092,46.371706847640574],[-86.51674364283191,46.37162277531743],[-86.51672519078635,46.37160631134911],[-86.51660907158276,46.37151057264174],[-86.51660344398873,46.37150603574244],[-86.51649412183711,46.37141985101327],[-86.5164789514394,46.371408558729925],[-86.51646287443397,46.37139788435969],[-86.51633287446717,46.371316374649915],[-86.51632014361012,46.37130873238032],[-86.5163069477615,46.37130147786771],[-86.51619737190103,46.371243865089546],[-86.51618041618433,46.37123543568581],[-86.51616283323298,46.371227646278534],[-86.51603866023362,46.37117582513175],[-86.51594697200734,46.37113617977075],[-86.51574229825097,46.371024820670925],[-86.51552710410404,46.370887376132174],[-86.51545062743659,46.37082475170562],[-86.51537620387313,46.37062565293998],[-86.51528923609462,46.37030253454027],[-86.51528680393825,46.37029422492252],[-86.51519016384663,46.369988771198926],[-86.51518681094625,46.369979039892016],[-86.51514000070316,46.36985353131219],[-86.51516187491642,46.369848059439455],[-86.51527261035545,46.36982481610172]]]}},{"type":"Feature","properties":{"label":"Mosquito Pond upland"},"geometry":{"type":"Polygon","coordinates":[[[-86.509236147961,46.372413617646245],[-86.50933749116513,46.37237495051815],[-86.50944161897218,46.37234000754807],[-86.5095482459915,46.37230888450517],[-86.5096570799844,46.372281666689],[-86.50976782266488,46.37225842869597],[-86.50988017051704,46.37223923421476],[-86.50999381562671,46.37222413585183],[-86.51010844652521,46.37221317498753],[-86.51022374904272,46.372206381662295],[-86.51033940716921,46.372203774494686],[-86.51045510392028,46.3722053606302],[-86.51057052220567,46.37221113572169],[-86.5105779081541,46.37221177563822],[-86.51057677969061,46.37222298580675],[-86.51057590899933,46.37223653846036],[-86.51055216902509,46.373087201563294],[-86.51052520936108,46.37349147254158],[-86.51043989430534,46.37349198953587],[-86.51041994231362,46.373492464057534],[-86.51040005152808,46.37349364452913],[-86.51038027405033,46.37349552785852],[-86.51036066168513,46.373498109112546],[-86.51034126580477,46.37350138152993],[-86.51032213721459,46.373505336538955],[-86.51030332601975,46.37350996377994],[-86.51028488149406,46.37351525113236],[-86.51026685195096,46.373521184746565],[-86.5102492846169,46.37352774908013],[-86.51023222550772,46.37353492693859],[-86.51007987283995,46.37360278668044],[-86.5100629948375,46.37361074433243],[-86.51004674165306,46.373619302485395],[-86.51003115783526,46.37362843768231],[-86.5100162860981,46.37363812488447],[-86.51000216720398,46.37364833754026],[-86.50998883985179,46.37365904765777],[-86.50997634057103,46.37367022588159],[-86.50996470362153,46.37368184157323],[-86.5099539608997,46.373693862895195],[-86.50994918974274,46.37369988524445],[-86.5098827184751,46.37366350009941],[-86.50986639159895,46.37365503381533],[-86.50984944756827,46.37364716993865],[-86.50983193272896,46.37363992997883],[-86.50981389498811,46.37363333373872],[-86.50979538368306,46.37362739926044],[-86.50977644944629,46.37362214277609],[-86.50975714406717,46.373617578663286],[-86.50973752035006,46.373613719405846],[-86.50971763197009,46.37361057555964],[-86.50969753332626,46.37360815572379],[-86.50922559511328,46.373560097945926],[-86.50880752475997,46.373450763400925],[-86.50850638330735,46.37328580764901],[-86.50851255765383,46.37327561091214],[-86.50855690121388,46.373211947887185],[-86.50860599753665,46.37314997845444],[-86.50865971204142,46.37308987246181],[-86.5087178974913,46.373031794649336],[-86.50878039439677,46.37297590419759],[-86.50884703145304,46.37292235429158],[-86.50891762600952,46.372871291700925],[-86.50899198457059,46.372822856377496],[-86.50899912059455,46.37281867330691],[-86.50900744251662,46.37252078192648],[-86.50904291801214,46.37250169055473],[-86.50913786712029,46.372455902956084],[-86.509236147961,46.372413617646245]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.320","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!window.CAMPING_AREA_OUTLINES.some(row=>row.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();

/* v23.1.321: confirmed Area 1 vicinity; no guessed camp or boat launch pin. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={
  "id": "mi-menominee-wilderness-shores-1-reservoir-camping-area",
  "name": "Wilderness Shores Area 1 — Rosebush Lake Camping",
  "stateCode": "MI",
  "category": "State / Local Areas · Paid designated camping",
  "campingLayer": "private",
  "opportunityKind": "operator-designated-camping-vicinity",
  "status": "available",
  "sourceName": "We Energies designated camping map and rules, firsthand Area 1 camping and map screenshot, Michigan aerial and road GIS",
  "sourceUrl": "https://www.we-energies.com/environment/wilderness-shores",
  "rulesSourceUrl": "https://www.we-energies.com/environment/wilderness-shores",
  "sourceUrls": [
    "https://www.we-energies.com/environment/wilderness-shores",
    "https://www.we-energies.com/environment/pdf/wilderness-shores-se-area-map.pdf",
    "https://kareninthewoods-kareninthewoods.blogspot.com/2020/08/campground-review-we-energies-rec-site.html",
    "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer",
    "https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/NonDNR_Roads/FeatureServer/0/383288"
  ],
  "boundaryRepresents": "Representative camping vicinity below Chalk Hill Dam on the Michigan bank. It is not a campsite, launch, road waypoint or legal boundary.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "We Energies lists four paid designated rustic sites in Recreation Area 1. Camp only at the signed numbered sites.",
  "caution": "Use the operator’s current directions from County Road 356. The map point is not a route or safe place to stop. Do not cross a dam, camp on the gravel crossing or confuse the campground with a nearby boat launch, Area 3, Area 4 or the private Chalk Hills Campground.",
  "recommendedUse": "context-only",
  "rulesSummary": "$15/night standard campsite; register and pay onsite. Season typically opens by Memorial Day and closes September 30.",
  "rulesDetails": [
    "Utility map shows four campsites and toilets. Bring drinking water; no verified hookups. Posted access and conditions control; do not assume year-round driving.",
    "An overnight visitor’s identifiable map places Area 1 on the Michigan side of Rosebush Lake, near the boat-access road but not as a campsite on the road or at the landing. No surveyed site coordinate or motor instructions included."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Approximate Area 1 camping vicinity, no navigation"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [
            -87.79143,
            45.48516
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-18",
  "dataCorrectionVersion": "v23.1.321",
  "dataCorrectionFile": "data/area-outlines-v23.1.124.js"
};
  if(!window.CAMPING_AREA_OUTLINES.some(row=>row.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();


/* v23.1.322: delineate the detached Wells rustic cluster without exact pad pins. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={
  "id": "mi-menominee-wells-rustic-camping-vicinity",
  "name": "J.W. Wells State Park — North Rustic Campsites",
  "stateCode": "MI",
  "category": "State / Local Areas · Paid designated rustic camping",
  "campingLayer": "rustic",
  "opportunityKind": "operator-designated-camping-vicinity",
  "status": "available",
  "sourceName": "Michigan DNR state park maps and 2027 rates, matched to aerial imagery",
  "sourceUrl": "https://www.michigan.gov/recsearch/parks/JWWells",
  "rulesSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
  "sourceUrls": [
    "https://www.michigan.gov/recsearch/parks/JWWells",
    "https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsT-Z/wells_map.pdf?rev=1f08dff755d94828a1ca39dc18e45b2b",
    "https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsT-Z/wells_camp_map.pdf?rev=8c0db525da1749a9a2cd9420bae09bb2",
    "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
    "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer"
  ],
  "boundaryRepresents": "Approximate campground vicinity south of Washington Cabin. Not an individual campsite, a driving waypoint or a legal boundary.",
  "exactCampingBoundary": false,
  "officialCampingLegality": "Michigan DNR marks three designated rustic campsites north of the modern campground. Camp only in the assigned or signed sites.",
  "caution": "Check with the park for specific site access, availability and equipment limits. Do not route to this dot, camp at a cabin or stop on M-35. A Recreation Passport is required for vehicle entry.",
  "recommendedUse": "context-only",
  "rulesSummary": "DNR lists 2027 rustic camping at $20/night. The published Wells campground reservation window is May 1 to October 31; check the individual site before travel.",
  "rulesDetails": [
    "The rustic cluster is distinct from the modern electric loops. The park overview marks all three near the Cedar River Trail, just south of Washington Cabin. No hookups or private cabin facilities assumed."
  ],
  "geojson": {
    "type": "FeatureCollection",
    "features": [
      {
        "type": "Feature",
        "properties": {
          "label": "Approximate north rustic campsite cluster, no navigation"
        },
        "geometry": {
          "type": "Point",
          "coordinates": [
            -87.36181,
            45.39849
          ]
        }
      }
    ]
  },
  "lastChecked": "2026-12-18",
  "dataCorrectionVersion": "v23.1.322",
  "dataCorrectionFile": "data/area-outlines-v23.1.124.js"
};
  if(!window.CAMPING_AREA_OUTLINES.some(row=>row.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();


/* v23.1.324: hike-in state forest uplands on two Marquette NCT sections. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const areas=[{"id":"mi-marquette-levasseur-nct-dispersed-uplands","name":"Lake LeVasseur North Country Trail — Dispersed Uplands","county":"Marquette","stateCode":"MI","category":"State / Local Areas · Boat / Backpack","campingLayer":"boat-backpack","opportunityKind":"state-forest-hike-in-dispersed-area","status":"available","sourceName":"North Country Trail Association chapter guide and current trail track, with Michigan DNR surface and upland inventory","sourceUrl":"https://northcountrytrail.org/files/chapters/mac/Segment%20Guide_NCTA%20Marquette%20Area%20Chapter-2023.pdf#page=12","rulesSourceUrl":"https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","boundarySourceUrl":"https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/2","sourceUrls":["https://northcountrytrail.org/files/chapters/mac/Segment%20Guide_NCTA%20Marquette%20Area%20Chapter-2023.pdf#page=12","https://northcountrytrail.org/maps/nct_mi_up_gpx.zip","https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/2","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/Michigan_DNR_Public_Forest_Inventory_Data/FeatureServer/3","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRWILDLandsOPENDATA/FeatureServer/2/124","https://fwspublicservices.wim.usgs.gov/wetlandsmapservice/rest/services/Wetlands/MapServer/0","https://hydro.nationalmap.gov/arcgis/rest/services/nhd/MapServer"],"boundaryRepresents":"Small planning subsets of eligible state-forest uplands near the North Country Trail. Not a surveyed legal boundary, individual campsite or vehicle route.","exactCampingBoundary":false,"officialCampingLegality":"Michigan DNR allows no-fee dispersed camping on eligible state forest land where not posted against camping, and more than one mile from a state forest campground. These uplands exclude mapped wildlife management parcels.","caution":"Do not camp at the boat launch, in the wildlife management area, on the lakeshore or on adjacent private land. No specific camping pad, pull-off, overnight parking or vehicle approach is verified. Walk in from legal North Country Trail access and obey signs.","recommendedUse":"context-only","rulesSummary":"No fee. Display the DNR dispersed camping registration card at your campsite. Keep to eligible state forest and leave the trail, adjacent wetlands and waterways clear.","rulesDetails":["The local North Country Trail chapter confirms that eligible state forest land on this segment can be used for dispersed camping. The outlined parts are deliberately narrower than the forest or trail corridor.","Do not assume public access on adjoining commercial forest is permission to camp. DNR state forest rules, current postings and ground conditions control."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"segment":"west","label":"Eligible state-forest upland planning subset (22.8 acres before simplification)","sourceIds":[72838,72836,72834,72837]},"geometry":{"type":"Polygon","coordinates":[[[-87.20563418491798,46.481516637644766],[-87.20541934173887,46.48199666619838],[-87.20201873838786,46.48191984294298],[-87.20086947987785,46.481921961066284],[-87.2008405970462,46.48202350423035],[-87.20074167136913,46.48207009422],[-87.20069607261264,46.48214751696507],[-87.20070419184748,46.48315282537047],[-87.20042217466064,46.483234768639576],[-87.20003352286581,46.483292650280916],[-87.19890302436818,46.48325482646045],[-87.19858914472303,46.48337338859998],[-87.19827133744049,46.48344956656355],[-87.19791545399038,46.48368384611818],[-87.19670017536713,46.48423658851525],[-87.19650387780183,46.4844704803534],[-87.19628055846046,46.48465073524094],[-87.19594315291756,46.4850123442572],[-87.19564252039842,46.48519812674512],[-87.19512769652617,46.485409036847926],[-87.19315211164141,46.48539639746841],[-87.19363211732177,46.48510022915035],[-87.19402010598166,46.48502782152694],[-87.19441393568286,46.48477807817744],[-87.19499678051942,46.48453796381737],[-87.19534769048475,46.484186530826676],[-87.19552117747418,46.483839078220925],[-87.19562019686799,46.48375921941266],[-87.19607526174121,46.48364753645068],[-87.19665532738368,46.48341406005576],[-87.1974420934765,46.48290342944682],[-87.19766894804219,46.482587675530574],[-87.19794568154798,46.48256609728537],[-87.19812515929682,46.482516828589624],[-87.1983918785125,46.48235740849907],[-87.19851520922194,46.48224224949959],[-87.19897688605151,46.48220350921829],[-87.19934365276754,46.48224992511005],[-87.19991862446825,46.48220530011049],[-87.20011213901425,46.48214211671324],[-87.20043517788513,46.48195890255828],[-87.20063175807536,46.481738417605655],[-87.20075509435577,46.48170959827001],[-87.20110849031988,46.48182180610301],[-87.20145785964445,46.481805846189715],[-87.2017915045754,46.481693711598155],[-87.20221557688161,46.48147976002128],[-87.2029592660643,46.48150117025942],[-87.2033440849625,46.48137836979017],[-87.20353240348935,46.481253433919385],[-87.20395209520889,46.48138888008051],[-87.20420869834676,46.48141150322425],[-87.20455145387994,46.48137759619324],[-87.2047735872291,46.48127059841353],[-87.20489572083687,46.48114270528578],[-87.20491790631968,46.48103780912647],[-87.20497958905025,46.481018681359096],[-87.20533706753343,46.481036598576296],[-87.20569874320438,46.481223960012265],[-87.20605876548967,46.481484792964054],[-87.20563418491798,46.481516637644766]]]}},{"type":"Feature","properties":{"segment":"west","label":"Eligible state-forest upland planning subset (3.0 acres before simplification)","sourceIds":[72831]},"geometry":{"type":"Polygon","coordinates":[[[-87.22059190888109,46.47916992536236],[-87.22110577026343,46.47913259780592],[-87.22093002838467,46.47965699873061],[-87.22066400026674,46.480125144584086],[-87.22060371390549,46.48011886962729],[-87.22038459510298,46.479947375208795],[-87.22006107724607,46.47986958701611],[-87.21959383983662,46.47981951143276],[-87.21925567476777,46.47973562537992],[-87.218758812672,46.47973826081538],[-87.21867774487794,46.4797117331244],[-87.21839940828626,46.47977000490513],[-87.2182403569992,46.47970937663766],[-87.21819388684696,46.47959823481812],[-87.21844837007127,46.47965954779086],[-87.2188723414599,46.4796639053879],[-87.21947667840672,46.479540857777366],[-87.21965930284583,46.47945818475835],[-87.22013505677761,46.479115367682304],[-87.22059190888109,46.47916992536236]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.324","dataCorrectionFile":"data/area-outlines-v23.1.124.js"},{"id":"mi-marquette-mangum-nct-dispersed-uplands","name":"Mangum Road North Country Trail — Sand River Uplands","county":"Marquette","stateCode":"MI","category":"State / Local Areas · Boat / Backpack","campingLayer":"boat-backpack","opportunityKind":"state-forest-hike-in-dispersed-area","status":"available","sourceName":"North Country Trail Association chapter guide and current trail track, with Michigan DNR surface and upland inventory","sourceUrl":"https://northcountrytrail.org/files/chapters/mac/Segment%20Guide_NCTA%20Marquette%20Area%20Chapter-2023.pdf#page=11","rulesSourceUrl":"https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","boundarySourceUrl":"https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/2","sourceUrls":["https://northcountrytrail.org/files/chapters/mac/Segment%20Guide_NCTA%20Marquette%20Area%20Chapter-2023.pdf#page=11","https://northcountrytrail.org/maps/nct_mi_up_gpx.zip","https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/2","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/Michigan_DNR_Public_Forest_Inventory_Data/FeatureServer/3","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRWILDLandsOPENDATA/FeatureServer/2/193","https://fwspublicservices.wim.usgs.gov/wetlandsmapservice/rest/services/Wetlands/MapServer/0","https://hydro.nationalmap.gov/arcgis/rest/services/nhd/MapServer"],"boundaryRepresents":"Small planning subsets of eligible state-forest uplands near the North Country Trail. Not a surveyed legal boundary, individual campsite or vehicle route.","exactCampingBoundary":false,"officialCampingLegality":"Michigan DNR allows no-fee dispersed camping on eligible state forest land where not posted against camping, and more than one mile from a state forest campground. These uplands exclude mapped wildlife management parcels.","caution":"The lowlands and Jeske Flooding wildlife area are outside this guide. Do not assume permission to camp at the shelter, on Lakenenland grounds or on adjacent private land. No specific camping pad, pull-off, overnight parking or vehicle approach is verified. Walk in from legal North Country Trail access and obey signs.","recommendedUse":"context-only","rulesSummary":"No fee. Display the DNR dispersed camping registration card at your campsite. Keep to eligible state forest and leave the trail, adjacent wetlands and waterways clear.","rulesDetails":["The local North Country Trail chapter confirms that eligible state forest land on this segment can be used for dispersed camping. The outlined parts are deliberately narrower than the forest or trail corridor.","Do not assume public access on adjoining commercial forest is permission to camp. DNR state forest rules, current postings and ground conditions control."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"segment":"east","label":"Eligible state-forest upland planning subset (10.5 acres before simplification)","sourceIds":[72984,72985]},"geometry":{"type":"Polygon","coordinates":[[[-87.12170120472071,46.46358313365919],[-87.12140945840052,46.46347797260733],[-87.1208416237033,46.463172460364206],[-87.12088095817354,46.46297451301797],[-87.12078961516485,46.46268204105908],[-87.12040689951503,46.46230535459431],[-87.12000865067567,46.46200947538549],[-87.12023302358757,46.46172005585939],[-87.12034281093584,46.461476075938904],[-87.12039537813827,46.46106899257912],[-87.12035536388008,46.46085141743566],[-87.12182596890673,46.46072107338842],[-87.12189090320051,46.461353262853095],[-87.12183772049781,46.46163679259299],[-87.1217258888839,46.461906226430045],[-87.12194000296881,46.46218770648447],[-87.12215162802485,46.46257673168175],[-87.12251341304642,46.462818874583355],[-87.12279012240153,46.46310876074818],[-87.12290779871827,46.46330266315629],[-87.12299062179494,46.463567333139906],[-87.12170120472071,46.46358313365919]]]}},{"type":"Feature","properties":{"segment":"east","label":"Eligible state-forest upland planning subset (2.0 acres before simplification)","sourceIds":[72984]},"geometry":{"type":"Polygon","coordinates":[[[-87.11888279491818,46.46128829529019],[-87.11874095495936,46.46142818618113],[-87.11856645388197,46.46176388529398],[-87.11839627578668,46.46199545683632],[-87.11834796928933,46.46193484616062],[-87.11829472191552,46.46192639960161],[-87.11807920494138,46.46207390748013],[-87.11782884781358,46.46213081162357],[-87.117775852793,46.46245897342087],[-87.11768884052381,46.46214242006557],[-87.11768774960471,46.46187782924642],[-87.11776301779933,46.4615948872068],[-87.1179284900769,46.46130362323045],[-87.11890871838553,46.461090843311894],[-87.11888279491818,46.46128829529019]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.324","dataCorrectionFile":"data/area-outlines-v23.1.124.js"}];
  const ids=new Set(window.CAMPING_AREA_OUTLINES.map(x=>x.id));
  window.CAMPING_AREA_OUTLINES.push(...areas.filter(x=>!ids.has(x.id)));
})();


/* v23.1.326: Brill Brook / Seven Mile Marsh Road public forest uplands. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={"id":"mi-seven-mile-marsh-road-uplands-dispersed-area","name":"Seven Mile Marsh Road — Brill Brook Dispersed Uplands","stateCode":"MI","county":"Menominee","category":"State / Local Areas · Dispersed camping","campingLayer":"boondocking","opportunityKind":"state-forest-dispersed-planning-subsets","status":"available","sourceName":"Michigan DNR forest compartment 33035, current surface ownership and public road data; NWI and NHD","sourceUrl":"https://www2.dnr.state.mi.us/PUBLICATIONS/pdfs/ForestsLandWater/Cmpt_Reviews/Escanaba/2020/esc035_comp_info.pdf#page=2","rulesSourceUrl":"https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","boundarySourceUrl":"https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/2","sourceUrls":["https://www2.dnr.state.mi.us/PUBLICATIONS/pdfs/ForestsLandWater/Cmpt_Reviews/Escanaba/2020/esc035_comp_info.pdf#page=2","https://www2.dnr.state.mi.us/PUBLICATIONS/pdfs/ForestsLandWater/Cmpt_Reviews/Escanaba/2020/esc035_comp_info.pdf#page=23","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/Michigan_DNR_Public_Forest_Inventory_Data/FeatureServer/3/20176","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/2/47745","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/NonDNR_Roads/FeatureServer/0/484795","https://fwspublicservices.wim.usgs.gov/wetlandsmapservice/rest/services/Wetlands/MapServer/0","https://hydro.nationalmap.gov/arcgis/rest/services/nhd/MapServer/6","https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer"],"boundaryRepresents":"Two small eligible state-forest planning subsets east of the Cedar River. These are not exact pads, road routes, a parking area or legal boundaries.","exactCampingBoundary":false,"officialCampingLegality":"The DNR documents dispersed camping east of the river in this forest compartment and records historical fall camping in one grass opening. General no-fee state forest camping is allowed on eligible ground where not posted against it.","caution":"Reach the vicinity from public County Road 551 and Seven Mile Marsh Road, then scout on foot from legal parking. No pull-off, vehicle overnight spot, current condition or timber road permission has been verified. Avoid marshland, private roads, the stream margin and signed work closures.","recommendedUse":"context-only","rulesSummary":"Free state forest camping. Display the registration card and camp more than one mile from a state forest campground. Follow site postings.","rulesDetails":["The state forest block on the east side is distinct from private approaches on the west riverbank. The upland and grass opening shown were clipped away from mapped waters, wetlands and roads.","The forest inventory describes past fall use at the opening, not a designated drive-in campsite. Do not establish a camp on the road shoulder, at a gate or in wetland."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"State forest upland, plan walk-in access only","areaAcres":3.15},"geometry":{"type":"Polygon","coordinates":[[[-87.37599066054982,45.557648981289674],[-87.37570900944729,45.55822061780672],[-87.37523809794395,45.55821931433663],[-87.37513038169847,45.55804008021917],[-87.3753658437202,45.55802092300857],[-87.37539370606797,45.55797219372511],[-87.37528792407467,45.55781800527612],[-87.37503507857457,45.55773836445364],[-87.37453840505181,45.55715114287889],[-87.37374361338595,45.557257379979845],[-87.37358047724723,45.557111334145304],[-87.37416568062434,45.55700970583979],[-87.37467426801615,45.55678124419256],[-87.37488481618003,45.55673117703206],[-87.37536229530804,45.55700137011585],[-87.37598808122068,45.55717670248388],[-87.37599066054982,45.557648981289674]]]}},{"type":"Feature","properties":{"label":"Portion of a historically used grass opening, not a designated pad","areaAcres":0.29},"geometry":{"type":"Polygon","coordinates":[[[-87.37018180673384,45.556220146305606],[-87.37050774231902,45.556348040197605],[-87.37065540560096,45.55640924428976],[-87.37061970516571,45.55644768797394],[-87.37047268972405,45.55646879095278],[-87.37047214071119,45.55646887269705],[-87.37045386957392,45.5564716912214],[-87.37045332231853,45.55647177858858],[-87.37045119961661,45.556472128938616],[-87.37045035242555,45.55647227591584],[-87.37042219552463,45.55647739972867],[-87.3704205164811,45.55647773402358],[-87.37039271969091,45.556483750501954],[-87.37039188870402,45.5564839376473],[-87.3703872767874,45.556485017002565],[-87.3703861263706,45.55648530056006],[-87.37034800215012,45.55649517731871],[-87.37034686511366,45.55649548636672],[-87.37025534757305,45.55652154065555],[-87.37018489402746,45.55651186943201],[-87.37018393269352,45.5565117463602],[-87.37015181918225,45.55650793077887],[-87.37014988470982,45.556507736330104],[-87.3701175366478,45.556505072381356],[-87.37011559060733,45.55650494725954],[-87.37008309161902,45.55650344183004],[-87.37008113904133,45.55650338635865],[-87.37004857314145,45.55650304334019],[-87.3700466190742,45.55650305766266],[-87.37001407045035,45.556503877942],[-87.37001211994513,45.556503962021246],[-87.36997967274031,45.55650594347787],[-87.36997773083941,45.55650609709656],[-87.36994546893445,45.556509234608164],[-87.36994354065797,45.55650945736917],[-87.36991154745466,45.55651374282478],[-87.36990963778756,45.55651403415225],[-87.3699091336313,45.556514120547455],[-87.369858935801,45.556473246037754],[-87.36985752924531,45.55647216173134],[-87.3698560409368,45.556471132693396],[-87.36985447526904,45.556470161961684],[-87.36985283686394,45.55646925240186],[-87.36985113055813,45.55646840669896],[-87.36984936138867,45.5564676273495],[-87.3698475345782,45.55646691665416],[-87.36984565551953,45.55646627671095],[-87.36984372975971,45.55646570940895],[-87.36984176298364,45.55646521642292],[-87.36983976099725,45.55646479920816],[-87.36973825807014,45.55644573746006],[-87.36976077959187,45.55643748494075],[-87.37007944450835,45.556335562882154],[-87.37008124038303,45.55633494841498],[-87.37008298838816,45.556334269227825],[-87.37008468380193,45.55633352715529],[-87.3700863220446,45.55633272420188],[-87.37008789869085,45.556331862536645],[-87.3700894094817,45.55633094448716],[-87.37009085033613,45.55632997253331],[-87.37009221736201,45.556328949300564],[-87.37009350686664,45.55632787755301],[-87.37009471536676,45.55632676018568],[-87.37009583959784,45.55632560021687],[-87.37009687652312,45.55632440078001],[-87.37018180673384,45.556220146305606]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.326","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!window.CAMPING_AREA_OUTLINES.some(x=>x.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();


/* v23.1.328: one Baraga upland, one Houghton nonmotor land-trust option. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const list=[{"stateCode":"MI","status":"available","exactCampingBoundary":false,"recommendedUse":"context-only","lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.328","dataCorrectionFile":"data/area-outlines-v23.1.124.js","id":"mi-baraga-abbaye-camp-ground-road-forest-uplands","name":"Camp Ground Road — Huron Bay State Forest Uplands","county":"Baraga","category":"State / Local Areas · Dispersed camping","campingLayer":"boondocking","opportunityKind":"state-forest-dispersed-planning-subset","sourceName":"Michigan DNR Baraga compartment review, active Forestry parcels, upland inventory, public county road GIS and mapped wetland exclusions","sourceUrl":"https://www2.dnr.state.mi.us/PUBLICATIONS/pdfs/ForestsLandWater/Cmpt_Reviews/Baraga/2022/bar001_comp_info.pdf#page=2","rulesSourceUrl":"https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","boundarySourceUrl":"https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/2","sourceUrls":["https://www2.dnr.state.mi.us/PUBLICATIONS/pdfs/ForestsLandWater/Cmpt_Reviews/Baraga/2022/bar001_comp_info.pdf#page=2","https://keweenawbay.org/wp-content/uploads/BaragaRecPlan2023-27.pdf#page=41","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/2","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/NonDNR_Roads/FeatureServer/0/848343","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/HCVA_Data_Public/FeatureServer/0","https://fwspublicservices.wim.usgs.gov/wetlandsmapservice/rest/services/Wetlands/MapServer/0","https://hydro.nationalmap.gov/arcgis/rest/services/nhd/MapServer/6"],"boundaryRepresents":"A planning subset of public state-forest uplands near Camp Ground Road, inland from Huron Bay. Not the beach or a campground, parking area, individual pad or legal boundary.","officialCampingLegality":"General DNR dispersed camping rules apply on eligible public state forest where not posted against it. The old proposed campground near Huron Bay was never built; the road name does not make it a campground.","caution":"County GIS connects Camp Ground Road to Point Abbaye Road. The latter is seasonal. Use legal parking, then scout on foot. No verified campsite pull-off, vehicle overnight spot or public access across adjoining parcels.","rulesSummary":"No charge for dispersed camping on eligible state forest. Display the registration card at camp; stay away from shore, wet ground, nearby private property, signed closures and active logging.","rulesDetails":["This upland is separate from Finlander Bay, the Point Abbaye County Park tip and the Point of View cabin. Those properties have their own rules.","The screened area excludes protected habitat and wet terrain mapped within the focus. Do not assume a winter vehicle route or overnight beach access."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"State-forest upland planning subset; no camp pad","areaAcres":62.88},"geometry":{"type":"Polygon","coordinates":[[[-88.17132748062035,46.93429726429185],[-88.1713869380574,46.934613689215645],[-88.17099066036187,46.93486164749156],[-88.17052386116126,46.93507607394423],[-88.16951298023052,46.93540223732995],[-88.16591449207486,46.93685934788255],[-88.16433188425411,46.93766564946021],[-88.1642661560902,46.93775942824292],[-88.16418715492372,46.93850789280965],[-88.1639678915673,46.93900000345587],[-88.16033872461313,46.93900477990207],[-88.16035411069207,46.93874341478438],[-88.16042436562428,46.938604873165495],[-88.16094158072372,46.93805904676558],[-88.16095185352445,46.93779496307954],[-88.16077488473664,46.93712337223107],[-88.16236245063894,46.93623280413253],[-88.16329939689774,46.935424215213274],[-88.16369301450631,46.93515795536317],[-88.16810972052828,46.933336332029114],[-88.16892637377089,46.93308847337046],[-88.170142535165,46.932116509302816],[-88.17166740777816,46.93208676945692],[-88.17166329703426,46.933566152946916],[-88.1715179547621,46.93374176863291],[-88.17132748062035,46.93429726429185]],[[-88.16243760035131,46.938181664080645],[-88.16244080105852,46.938241833419745],[-88.16269098755562,46.9383575567522],[-88.16276435644983,46.93834906579443],[-88.16276583432338,46.938285448700135],[-88.16252463165836,46.938173194338844],[-88.16243760035131,46.938181664080645]],[[-88.16797003841123,46.934623478166976],[-88.16794507658656,46.93455614146946],[-88.16785388920003,46.934567970729304],[-88.16787075612682,46.93463101307772],[-88.16797003841123,46.934623478166976]]]}}]}},{"stateCode":"MI","status":"available","exactCampingBoundary":false,"recommendedUse":"context-only","lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.328","dataCorrectionFile":"data/area-outlines-v23.1.124.js","id":"mi-houghton-le-chance-creek-rustic-camping-area","name":"Le Chance Creek Nature Area — Paddle or Hike-In Camping","county":"Houghton","category":"State / Local Areas · Boat / Backpack","campingLayer":"boat-backpack","opportunityKind":"land-trust-designated-nonmotor-camping-area","sourceName":"Keweenaw Land Trust current visitor rules, approach map and published campground locator","sourceUrl":"https://keweenawlandtrust.org/protected-lands/le-chance-creek-nature-area","rulesSourceUrl":"https://keweenawlandtrust.org/leave-no-trace-visit-responsibly","sourceUrls":["https://keweenawlandtrust.org/protected-lands/le-chance-creek-nature-area","https://keweenawlandtrust.org/sites/default/files/2019-11/LeChanceCreekNatureAreaDirections.pdf","https://keweenawlandtrust.org/sites/default/files/2020-02/2017%20August%20Newsletter%20Final%20Blank%20new%20address.pdf#page=6","https://keweenawlandtrust.org/leave-no-trace-visit-responsibly"],"boundaryRepresents":"Owner-published location of a small rustic camping area inland from the cobble beach, not a drive-in destination, legal boundary or current individual tent pad.","officialCampingLegality":"Keweenaw Land Trust explicitly allows rustic shoreline camping here. It previously identified a first-come opening for 2–3 tents; verify the current booking or fee policy with the land trust before a trip.","caution":"No road or marked trail reaches the nature area. KLT describes roughly 0.75–1 mile of off-trail walking from state land to the south, or a paddle along a remote Lake Superior coast with few safe landings. Check winds and wave conditions.","rulesSummary":"Rustic tent camping only; no motor travel or hookups. Bring water and equipment, use existing low-impact areas and follow current KLT rules.","rulesDetails":["KLT distinguishes the campsite location (47.036532, −88.361738) from the cobble beach reference about 20 m away. The approach instructions are in the land trust’s directions PDF.","The access road to the state land is seasonal and not plowed. Nearby private parcels, sensitive wetlands and no guaranteed overnight parking are not represented as camping."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Keweenaw Land Trust shoreline camping vicinity, no road routing"},"geometry":{"type":"Point","coordinates":[-88.361738,47.036532]}}]}}];
  const ids=new Set(window.CAMPING_AREA_OUTLINES.map(x=>x.id));
  window.CAMPING_AREA_OUTLINES.push(...list.filter(x=>!ids.has(x.id)));
})();


/* v23.1.330: convert the stable Sturgeon upland ID from a misleading legacy pin to an area. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={"id":"s887","name":"FR 2200 Sturgeon River Uplands — Dispersed Camping Area","stateCode":"MI","county":"Baraga","category":"Federal Areas · Dispersed camping","campingLayer":"boondocking","opportunityKind":"national-forest-dispersed-planning-area","status":"available","sourceName":"Ottawa National Forest camping rules, USFS surface ownership and motor-use layers, NWI and USGS hydrography","sourceUrl":"https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/112086","rulesSourceUrl":"https://www.fs.usda.gov/r09/ottawa/recreation/camping-cabins","boundarySourceUrl":"https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/112086","sourceUrls":["https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/112086","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_02/MapServer/1/22400506","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_Wilderness_02/MapServer/0/383","https://fwspublicservices.wim.usgs.gov/wetlandsmapservice/rest/services/Wetlands/MapServer/0","https://hydro.nationalmap.gov/arcgis/rest/services/nhd/MapServer/6","https://www.fs.usda.gov/r09/ottawa/recreation/camping-cabins","https://www.fs.usda.gov/r09/ottawa/recreation/sturgeon-river-campground"],"boundaryRepresents":"Forested planning area on acquired Ottawa National Forest surface near FR 2200. Not an individual campsite, road waypoint, legal boundary or an invitation to camp at the original dot.","exactCampingBoundary":false,"officialCampingLegality":"Ottawa permits limited-stay dispersed camping on eligible general National Forest land away from developed campgrounds, roads and trails. This inland subset is outside both the wilderness boundary and the separate managed campground.","caution":"FR 2200 is a mapped road open to passenger vehicles. This does not verify an overnight pull-off, off-road travel, vehicle camping pad, winter plowing or a campsite. Scout on foot from authorized access and follow postings.","recommendedUse":"context-only","rulesSummary":"No campground fee on eligible dispersed ground. Ottawa’s published limit is 16 days in one place, then move at least five miles or leave the forest; follow current signs.","rulesDetails":["The former “Sturgeon Gorge Boondocking” point was about 22 m from mapped wetland. This nearby screened upland replaces that precise-looking dot; the official Sturgeon River Campground is a different, paid facility.","Stay away from waterways, developed camp areas and the wilderness edge. Bring water and pack out waste. No clearing, parking lot or actual overnight track was verified."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"FR 2200 eligible upland planning subset","areaAcres":19.03},"geometry":{"type":"Polygon","coordinates":[[[-88.66660086152142,46.57454150342203],[-88.66647174716176,46.57493073220329],[-88.66628984198937,46.57530485907424],[-88.66603085335606,46.575492854076415],[-88.66589942882011,46.57565785706231],[-88.66574982310284,46.57626154935809],[-88.66580139421707,46.576641394586034],[-88.66589338392265,46.57684118228625],[-88.66620133338627,46.577207374501775],[-88.66666506228262,46.577535180414955],[-88.66599128780517,46.5777666804406],[-88.66552441430939,46.57788657557522],[-88.66546924722792,46.57778379315079],[-88.66535474264874,46.57769018634836],[-88.66509144682124,46.577614641373586],[-88.66479871852901,46.577612286814364],[-88.66403173595977,46.57771070918532],[-88.66383947501203,46.57770557243433],[-88.66367741452193,46.57766480725587],[-88.66360343912059,46.57762737845744],[-88.66352432892097,46.577525188860946],[-88.66321295220853,46.576926335745675],[-88.66319929316518,46.57529272142484],[-88.66355513966568,46.574592079005065],[-88.66377511044007,46.574466540037776],[-88.66449944024328,46.57459715491394],[-88.66532441211565,46.57461152514534],[-88.66555117494048,46.574592401669264],[-88.66589849822223,46.57448838595843],[-88.66666894193001,46.574081413290976],[-88.66660086152142,46.57454150342203]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.330","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!window.CAMPING_AREA_OUTLINES.some(x=>x.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();

/* v23.1.335: Schoolcraft-owned national forest eligibility, not an exact campsite. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={"id":"mi-schoolcraft-fr2613-thunspur-dispersed-area","name":"FR 2613 Thunspur Uplands — Dispersed Camping Area","stateCode":"MI","county":"Schoolcraft","category":"Federal Areas · Dispersed camping","campingLayer":"boondocking","opportunityKind":"national-forest-dispersed-planning-area","status":"available","sourceName":"Hiawatha National Forest occupancy order, current MVUM/land ownership, Michigan road inventory and national water and wetland layers","sourceUrl":"https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/43828","rulesSourceUrl":"https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest","boundarySourceUrl":"https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/43828","sourceUrls":["https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_02/MapServer/1/22344926","https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/NonDNR_Roads/FeatureServer/0/479292","https://hydro.nationalmap.gov/arcgis/rest/services/nhd/MapServer/6","https://fwspublicservices.wim.usgs.gov/wetlandsmapservice/rest/services/Wetlands/MapServer/0","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/43828","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/49937","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/63516","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/65130","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/112165"],"boundaryRepresents":"Two screened, USFS-owned upland planning areas adjacent to the Thunspur forest road, not legal survey boundaries or specific campsites.","exactCampingBoundary":false,"officialCampingLegality":"General dispersed camping is available on eligible Hiawatha land, except where posted or permitted separately. These two inland subsets avoid mapped water, wetland, roads and wilderness. They are not designated permit sites.","caution":"Take the signed approach from CR 437 and verify closures. Thunspur is a native-surface, high-clearance forest road. Open on the map is not a passability, winter maintenance, campsite clearing, RV or overnight parking guarantee. Enter the shaded uplands on foot only.","recommendedUse":"context-only","rulesSummary":"No campground fee for ordinary eligible dispersed camping. Stay away from shore and posted closures. After 16 days, leave National Forest land or move at least five miles.","rulesDetails":["The outlined polygons are separate from roadside pull-outs and have no verified previous overnight stay. Camp only where physically suitable and allowed by signs.","The signed Forest Order ordinarily excludes camping within 50 feet of water. Clearings were not established; keep vehicles on legal roads and obey the current local posting."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Verified public-forest planning subset, 33.22 acres","areaAcres":33.22},"geometry":{"type":"Polygon","coordinates":[[[-86.47018486167578,46.03705113753692],[-86.46974702085738,46.03696293055973],[-86.4693898316508,46.036852727242334],[-86.46906365481225,46.036706382925495],[-86.46864481932303,46.036446958939095],[-86.4682268594039,46.0361026019192],[-86.46790754850807,46.03578534159492],[-86.46736765597123,46.03563506745239],[-86.4669441793316,46.03545995520975],[-86.46683827491492,46.03544960016762],[-86.46645685183921,46.03551066954452],[-86.46598792969587,46.03553344762232],[-86.46538181723189,46.03547932353389],[-86.46441312669737,46.035251892538035],[-86.46400034332345,46.035087607886865],[-86.46367313793533,46.034909986598585],[-86.46331270818445,46.03462167819818],[-86.46275559023614,46.034019741437874],[-86.46258593567971,46.03377255152497],[-86.46244986416468,46.033420054708614],[-86.46243130942386,46.03331793731751],[-86.46266895692852,46.03299386103825],[-86.46273296347343,46.03281677317395],[-86.46272564264132,46.03262658881287],[-86.46263584959662,46.03243470780525],[-86.4628219281145,46.03219575399533],[-86.46306112414561,46.03197824810396],[-86.46345027508126,46.03173377226555],[-86.46381769133363,46.03157969434141],[-86.4635670048826,46.031967430669546],[-86.46351056267584,46.032142443252425],[-86.4635191780229,46.03231265951255],[-86.46366645747847,46.03284123346211],[-86.4638252499942,46.03302547649395],[-86.46429655168556,46.03337354560555],[-86.46450582028346,46.03348066169294],[-86.46487734200106,46.03360134008051],[-86.4650246567733,46.0338133769352],[-86.4652141472009,46.033919889025874],[-86.46558416382898,46.03398437216438],[-86.4657631545504,46.0340588437152],[-86.46597850966604,46.03409286482722],[-86.46688908776845,46.03407462276034],[-86.46709811205228,46.03403169030578],[-86.46733210346002,46.03394099258081],[-86.46757018679953,46.034024432650945],[-86.46794666470586,46.03408150017589],[-86.46805015799822,46.034205536787965],[-86.46822223547674,46.03432165883483],[-86.468424063297,46.034377868934094],[-86.46873165444195,46.034393534961225],[-86.46912315816792,46.03465819527864],[-86.46958098393075,46.03480424976876],[-86.46966864437711,46.03500391368593],[-86.46977403679028,46.0351362572547],[-86.47003437099495,46.03537346343594],[-86.47033405751068,46.03556955438405],[-86.47060643013302,46.03564087404875],[-86.47146303007105,46.03568045618458],[-86.47144743685588,46.036405191085294],[-86.47151572268595,46.03712007098671],[-86.47018486167578,46.03705113753692]]]}},{"type":"Feature","properties":{"label":"Verified public-forest planning subset, 4.26 acres","areaAcres":4.26},"geometry":{"type":"Polygon","coordinates":[[[-86.47417486769821,46.03620734404294],[-86.47367163042755,46.03613710007504],[-86.47295613213335,46.03576898558453],[-86.47267150462903,46.03555145978884],[-86.47257520731924,46.035370630940044],[-86.47239745421109,46.035277163614474],[-86.47275874154911,46.03382795943288],[-86.47299519097919,46.034196970800025],[-86.47344151013488,46.03457622911459],[-86.47363231417901,46.03518615358764],[-86.4739020288426,46.035566023442],[-86.4740842831866,46.03573562663581],[-86.4743659025247,46.03588355118255],[-86.47417486769821,46.03620734404294]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.335","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!window.CAMPING_AREA_OUTLINES.some(x=>x.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();

/* v23.1.337: Fox River Pathway dispersed walk-in planning areas. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={"id":"mi-schoolcraft-fox-river-pathway-backpack-area","name":"Fox River Pathway Uplands — Backpack Dispersed Camping","stateCode":"MI","county":"Schoolcraft","category":"State / Local Areas · Backpack camping","campingLayer":"boat-backpack","opportunityKind":"state-forest-backpack-dispersed-planning-area","status":"available","sourceName":"Official Michigan Fox River Pathway camping guidance, DNR trail/forest and wildlife ownership, Natural River plan, and National Wetland Inventory","sourceUrl":"https://www.michigan.org/property/fox-river-pathway","rulesSourceUrl":"https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","boundarySourceUrl":"https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/2","sourceUrls":["https://www.michigan.org/property/fox-river-pathway","https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","https://gisagoegle.state.mi.us/arcgis/rest/services/DNR/DNRTrailsOPENDATA/FeatureServer/2","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/2","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/Michigan_DNR_Public_Forest_Inventory_Data/FeatureServer/3","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRWILDLandsOPENDATA/FeatureServer/2/131","https://www.michigan.gov/dnr/-/media/Project/Websites/dnr/Documents/Fisheries/NaturalRivers/Archive/Plan_FoxRiver.pdf?rev=e3da0f80b5644a6d983b22adde755685#page=40","https://fwspublicservices.wim.usgs.gov/wetlandsmapservice/rest/services/Wetlands/MapServer/0"],"boundaryRepresents":"Two conservative walk-in areas near the middle of the signed Fox River Pathway, not an official camping survey boundary or designated campsites.","exactCampingBoundary":false,"officialCampingLegality":"Michigan identifies the Fox River Pathway as allowing backpack dispersed camping on eligible state forest. These selected dry forest areas remain outside the wildlife management area and well beyond the one-mile state forest campground separation.","caution":"Hike in on the official pathway. The highlighted forest areas are not marked sites, clearings, a trailhead or a vehicle route; no overnight parking or offseason access is guaranteed. Follow all signs, obtain a DNR camp registration card, and obey the current conservation restrictions.","recommendedUse":"context-only","rulesSummary":"Free walk-in dispersed camping on eligible state forest only. Keep at least a mile from state forest campgrounds, avoid water margins and posted closures, and use the required registration card.","rulesDetails":["The two highlighted nearby inland areas preserve extra separation from wetland and the Fox River Natural River corridor. They exclude Little Fox River/Stanley Lake Flooding State Wildlife Management Area.","Carry water or filter it well away from camp, pack out waste, and do not leave the signed corridor through private property. Use the state’s current trail guidance, not the outline center, for movement."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Fox River Pathway eligible dry upland subset","areaAcres":51.92,"dnrTrailId":7356},"geometry":{"type":"Polygon","coordinates":[[[-86.10315971245761,46.45379508575811],[-86.10327149113834,46.45417590922699],[-86.10318966942145,46.45478206145115],[-86.10300940262825,46.45502308726505],[-86.10257300611332,46.45535999738346],[-86.10243286423008,46.45559098484022],[-86.10244887276805,46.45582120971537],[-86.1022892128576,46.456022684919304],[-86.10219347593434,46.45622227735209],[-86.10178961070704,46.45615960108589],[-86.10144301127848,46.45616693453604],[-86.10101094993402,46.45624694201189],[-86.1005068054593,46.45644136925045],[-86.10059813782229,46.4559990554847],[-86.10079891497888,46.45556696117046],[-86.1008982902819,46.45520767347624],[-86.10118518069144,46.454769854161476],[-86.10158977551865,46.45441561871859],[-86.10162056653724,46.454255957270995],[-86.10152987160717,46.453915940088834],[-86.10110342422954,46.4535848606686],[-86.10082754696346,46.453174427046996],[-86.10104014902056,46.45317064334797],[-86.10123396166692,46.45309920197928],[-86.10133157816274,46.453009843297075],[-86.10147271380934,46.45264275418771],[-86.10150575908897,46.45240122451797],[-86.10148106710301,46.451763241252806],[-86.10110557518124,46.45126170562646],[-86.1009887607439,46.451230334579556],[-86.10081576988321,46.451237262872326],[-86.10047440020689,46.45116387209597],[-86.10034590686315,46.451169440498944],[-86.10024149484421,46.45131295185071],[-86.10023851030994,46.4513880701987],[-86.10042081335921,46.45169436790079],[-86.10039017881496,46.45222426524017],[-86.1002958096217,46.451905098015175],[-86.1002811834066,46.45152568130668],[-86.10007264726684,46.45107168408692],[-86.09994382986146,46.450679580601985],[-86.09995959648174,46.45032092332448],[-86.10007297004466,46.45004229877351],[-86.100340611174,46.44966554494762],[-86.1007385713397,46.449358112086415],[-86.100791582315,46.44916189253602],[-86.10058410155054,46.44872642359033],[-86.10046549107994,46.448287737344224],[-86.10049160877766,46.447536238059115],[-86.10059446142024,46.447039111142786],[-86.10042445067296,46.446006899169674],[-86.10010865252701,46.445678977810026],[-86.09986679569268,46.44530194843827],[-86.0993289717905,46.44466524470045],[-86.09912397461258,46.444331327791964],[-86.09901355977948,46.44405213111649],[-86.09891819365205,46.44334536065396],[-86.09835807114412,46.443027621544836],[-86.09814090711703,46.44278509817816],[-86.09771163218109,46.442042062481256],[-86.09673113543079,46.440982078449174],[-86.095870000449,46.44031391034043],[-86.09542998217796,46.43980303936143],[-86.09497923661145,46.43939317195087],[-86.09449061612126,46.439165076205114],[-86.09398220427418,46.438776328847666],[-86.09379651362454,46.43853895358079],[-86.09366500634916,46.43823971269669],[-86.09341037234113,46.43783961106178],[-86.0926915248162,46.43741014614567],[-86.0923788364309,46.43712721015795],[-86.09224754547152,46.43693335600457],[-86.09208004600815,46.43655975143206],[-86.09170330788022,46.43614445058367],[-86.0915039677267,46.43580480433706],[-86.09132181381268,46.43569640103959],[-86.09080967845784,46.43555146208207],[-86.08992235989341,46.43516779673413],[-86.08982783546487,46.43458547602054],[-86.08987575540196,46.433980531045364],[-86.09039057852169,46.43455252960495],[-86.09074497222903,46.43478360322506],[-86.09104318209697,46.43489361406923],[-86.09133455645652,46.434956815179746],[-86.09166257426493,46.43498629141178],[-86.09205754456812,46.434976496634356],[-86.09237528946016,46.43513193535295],[-86.09232446725787,46.43531577916788],[-86.09230566181161,46.43582843804062],[-86.09244961002243,46.43623473865746],[-86.09266702412795,46.436503539672465],[-86.09292798928291,46.4369276797919],[-86.09308767508803,46.43708761343379],[-86.09328473282021,46.43723103948169],[-86.09362445655465,46.43739997153045],[-86.09422078524172,46.43762583827366],[-86.09424583733546,46.43799570046025],[-86.09439401880095,46.4384273957041],[-86.0945245831411,46.43861919808138],[-86.09476032644443,46.43880061135078],[-86.09535070538988,46.4390948625947],[-86.09548887692156,46.43934459117469],[-86.09566357990192,46.439537808278246],[-86.09585961682195,46.439679598738714],[-86.096217685741,46.4398501867661],[-86.09634550205675,46.440051916545265],[-86.09653529446221,46.44021855766601],[-86.0969031923694,46.44041597625605],[-86.09728698554024,46.44050530780232],[-86.09746952415786,46.44065891518523],[-86.09767785877219,46.44094878274492],[-86.09789209865274,46.441116324006614],[-86.09800734537411,46.44137043633926],[-86.0982088697785,46.44158695819551],[-86.09831451329913,46.44187764647097],[-86.098494921529,46.44209330915093],[-86.09869711431405,46.44225263173583],[-86.09897684074154,46.442405749995125],[-86.09935488830301,46.44272559363839],[-86.09986398986491,46.443023603215664],[-86.09976210597776,46.44329278771838],[-86.09976669314509,46.44360221609144],[-86.09988604615204,46.44387501504388],[-86.100122175167,46.44413555792234],[-86.10014533684033,46.444339497314026],[-86.10024007116581,46.44457047920793],[-86.10060115552422,46.445002498123955],[-86.10101520445461,46.445286096610204],[-86.1010917672736,46.445526986501456],[-86.10128257365116,46.445784364079984],[-86.10165769381886,46.44604622329397],[-86.10167485073606,46.446381122813065],[-86.10176226788667,46.44663317406585],[-86.10157077481878,46.446820788243485],[-86.1014442939937,46.44703325845955],[-86.10138332081891,46.447317079662184],[-86.10118152792,46.447752276931325],[-86.10116174339959,46.44803510808252],[-86.10120230977908,46.44824685164749],[-86.10131536952707,46.448490480768136],[-86.10144722093217,46.44866412386665],[-86.10164031422161,46.44883015518756],[-86.1017724643536,46.44921577094541],[-86.1020484009177,46.44952904535393],[-86.10219022699573,46.45000776225936],[-86.10169545963745,46.45028957262161],[-86.10157611143129,46.45047486818769],[-86.10156424085177,46.45057184773632],[-86.10188178580849,46.4512692867839],[-86.10191374765236,46.45178324190706],[-86.10202188910665,46.45211328154965],[-86.10228960122453,46.45243643434516],[-86.10238854655263,46.45285669401378],[-86.10251577852833,46.45300329909457],[-86.10275364911952,46.453062938319135],[-86.10316019703305,46.453619228526726],[-86.10315971245761,46.45379508575811]]]}},{"type":"Feature","properties":{"label":"Fox River Pathway eligible dry upland subset","areaAcres":47.42,"dnrTrailId":7161},"geometry":{"type":"Polygon","coordinates":[[[-86.11775136763036,46.476187324830875],[-86.1167319583563,46.476180562991864],[-86.11615979389052,46.47593678288464],[-86.11566901629789,46.475678602871916],[-86.11511513428968,46.475295920627765],[-86.11491261504608,46.47505048509423],[-86.11476229830996,46.47474071105526],[-86.11419814571889,46.47433589767148],[-86.11390605876566,46.47398256376773],[-86.11373391170717,46.47353529736987],[-86.11361153525866,46.47289293215045],[-86.11330354697539,46.47248598087037],[-86.11316254934994,46.471996729341186],[-86.11283489985229,46.47162328438801],[-86.11256648195258,46.47116158954671],[-86.11241439079991,46.47074722785762],[-86.11199153269345,46.47039248712515],[-86.11170139805644,46.47008442022069],[-86.11154839845248,46.46985360643374],[-86.111168979163,46.469582899765655],[-86.1107931047822,46.469172541793384],[-86.11065820782812,46.46889271262027],[-86.11057157744834,46.46834760348859],[-86.11048634864241,46.46820473321688],[-86.11040317785097,46.468148675832595],[-86.10998193176313,46.46803023837167],[-86.10965923460368,46.46789106940145],[-86.10925395686965,46.46763385971965],[-86.10893420587558,46.46734938641317],[-86.10851400534476,46.46717284128602],[-86.10798626720833,46.46684288294539],[-86.10762861458537,46.466734698522174],[-86.10737678627856,46.46662263040671],[-86.10702237164016,46.4663805654261],[-86.10681111531157,46.46614662425195],[-86.10670102025993,46.465954138527316],[-86.10659605687134,46.46561754993256],[-86.10648094857365,46.46495979592932],[-86.10629444124632,46.464644581684084],[-86.10649319883697,46.464608039527356],[-86.10724739003741,46.464335606290724],[-86.10764555695707,46.46415809314477],[-86.10805818125469,46.464933090394865],[-86.10807626711403,46.46529712512311],[-86.1080117781869,46.465493890891764],[-86.10810466182284,46.46566110814397],[-86.10964615223534,46.46646621042657],[-86.10993948874213,46.46657718195411],[-86.11041145610093,46.46699251715047],[-86.11087512770953,46.46719312902248],[-86.11123063714204,46.46725159322807],[-86.11160221172936,46.46740740520133],[-86.11185394915852,46.46765023676677],[-86.11204962525063,46.467970352243384],[-86.11228354910061,46.468109733956126],[-86.11226958916129,46.46819492419857],[-86.11215476641506,46.46831192390856],[-86.11211482660843,46.46841041143931],[-86.11221036945862,46.46880810184586],[-86.11258753477091,46.469123167971304],[-86.11308655668613,46.46928491416858],[-86.11309321693473,46.46946942474054],[-86.11313684968242,46.46955275961615],[-86.11345854404415,46.469870037649684],[-86.11389420462314,46.47015597621],[-86.11401425560221,46.47078661253089],[-86.11425262764985,46.47125710077952],[-86.11434635520438,46.47135835355213],[-86.11476166038709,46.47161296455688],[-86.11467877835389,46.47185214812958],[-86.11469051959413,46.47196559903575],[-86.11485938544668,46.472287622023316],[-86.11515052013345,46.47248224265973],[-86.11524601640545,46.47347804166515],[-86.11546250079316,46.47379406969395],[-86.11565505459313,46.473964233974314],[-86.11577518323362,46.474022298007164],[-86.11617924361116,46.474076939127556],[-86.1163588481107,46.47406701014572],[-86.11624568606722,46.47441708507471],[-86.11642780664786,46.474700605920965],[-86.11702951361818,46.47501364925441],[-86.11739117046142,46.47512608196923],[-86.11764478717183,46.47525861640564],[-86.11831055323903,46.47593335950439],[-86.11863579820499,46.476153558765375],[-86.11775136763036,46.476187324830875]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.337","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!window.CAMPING_AREA_OUTLINES.some(x=>x.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();

/* v23.1.338: seasonal permit rule reference, not a camping boundary. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={"id":"mi-schoolcraft-seney-refuge-seasonal-hunter-camp-rules","name":"Seney Refuge — Permit-Only Deer-Season Camping Rules","stateCode":"MI","county":"Schoolcraft","category":"Federal Areas · Hunting-season permit only","campingLayer":"info","opportunityKind":"federal-refuge-conditional-camping-rule-guide","status":"available","sourceName":"U.S. Fish and Wildlife Service refuge rules, camping permit instructions, 2026 hunt area map, federal ownership and wilderness boundaries","sourceUrl":"https://www.fws.gov/sites/default/files/documents/2026-08/seney-hunt26-online.pdf#page=4","rulesSourceUrl":"https://www.fws.gov/locations/seney-national-wildlife-refuge/rules-and-policies","boundarySourceUrl":"https://services.arcgis.com/QVENGdaPbd4LUkLV/arcgis/rest/services/FWSInterest_Simplified_Authoritative/FeatureServer/0/5352","sourceUrls":["https://www.fws.gov/locations/seney-national-wildlife-refuge/rules-and-policies","https://www.fws.gov/refuge/seney/visit-us/activities/camping","https://www.fws.gov/sites/default/files/documents/2026-08/seney-hunt26-online.pdf#page=4","https://services.arcgis.com/QVENGdaPbd4LUkLV/arcgis/rest/services/FWSInterest_Simplified_Authoritative/FeatureServer/0/5352","https://services.arcgis.com/QVENGdaPbd4LUkLV/arcgis/rest/services/FWSWilderness/FeatureServer/0/1"],"boundaryRepresents":"Orientation only: a small western-refuge reference near the seasonal Walsh Farm Road approach, excluding mapped wilderness. The outline is not the approved roadside strip, an exact campsite, or the full camping area.","exactCampingBoundary":false,"officialCampingLegality":"No general camping or overnight parking. FWS offers free permits only to qualifying deer hunters during the regular firearms season, west of the Driggs River and within 10 yards of the approved road, outside Wilderness and Natural Areas.","caution":"Closed now: the published 2026 permit period November 13–December 1 has ended. Do not camp here unless the refuge confirms current dates and your permit identifies allowed access and roadside placement. No overnight camping during muzzleloader season. No unmarked roadside clearance or route is verified.","recommendedUse":"context-only","rulesSummary":"Free seasonal refuge permit required. Use the FWS permit map and instructions, not this reference shape, to select a site.","rulesDetails":["Most refuge land does not allow camping at all. The arrow or center of this reference is not a road destination. Day access, hunting-area shading and being west of the river do not by themselves confer permission.","Check the current season and eligibility with the refuge before going; no current 2027 dates or future camping conditions assumed."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Seasonal refuge permit rule orientation only"},"geometry":{"type":"Polygon","coordinates":[[[-86.17257881337703,46.34492921013068],[-86.16226689828875,46.34488164454208],[-86.16150397933896,46.34487830481063],[-86.15300000118819,46.34483848973273],[-86.153,46.328],[-86.16663683206986,46.32800174767829],[-86.16661804583666,46.33121893421732],[-86.1666176723451,46.33128312344335],[-86.16661833839427,46.33130415038224],[-86.16662057941618,46.33132512501393],[-86.16662438936864,46.331345990769904],[-86.16662975797796,46.33136669137533],[-86.1666366707668,46.33138717100063],[-86.16664510909304,46.331407374412194],[-86.1666550502001,46.33142724712127],[-86.16666646727839,46.331446735531],[-86.16667932953742,46.331465787080866],[-86.16669360228896,46.331484350388564],[-86.16670924704059,46.331502375388574],[-86.16672622159938,46.33151981346701],[-86.1667444801858,46.33153661759303],[-86.16676397355714,46.33155274244544],[-86.16678464914028,46.331568144535105],[-86.16727233136126,46.33191302682781],[-86.1674521838428,46.33204021461333],[-86.167474567805,46.332055222442264],[-86.1674980740135,46.33206938308733],[-86.16752263573215,46.33208265634474],[-86.16754818322788,46.332095004529975],[-86.16757464396875,46.33210639258502],[-86.16760194282983,46.33211678817772],[-86.16763000230655,46.332126161793624],[-86.16765874273472,46.332134486819804],[-86.16869003488283,46.33241108602652],[-86.17005752258736,46.33296563596398],[-86.17008741968189,46.3329769625763],[-86.17011821865243,46.33298706343042],[-86.17014981487152,46.33299590421244],[-86.17018210100319,46.333003454889145],[-86.17110381333907,46.3331984753332],[-86.17259165175606,46.33510239033071],[-86.17269134394004,46.33524416906657],[-86.17270699385155,46.33526488447751],[-86.17272434354504,46.33528493982415],[-86.17274333519784,46.33530426826438],[-86.17276390551457,46.33532280537875],[-86.1734299307619,46.33588841923989],[-86.17344980860156,46.33590442905613],[-86.17347086417934,46.33591969947316],[-86.1734930402546,46.33593418897692],[-86.17351627654037,46.3359478581763],[-86.17354050986727,46.33596066991019],[-86.1735656743552,46.335972589348664],[-86.17479346398606,46.33652215416102],[-86.17554184927793,46.33701370530201],[-86.17562505954885,46.337416350415474],[-86.17542841794823,46.33814354172501],[-86.17542368110396,46.338163914173855],[-86.17542044860876,46.338184427288766],[-86.1754187288562,46.338205027815306],[-86.17541852631267,46.33822566227202],[-86.17541984150573,46.338246277089375],[-86.17542267102263,46.33826681874875],[-86.17542700751936,46.33828723392131],[-86.17543283973937,46.33830746960661],[-86.17544015254319,46.33832747327012],[-86.17544892694731,46.33834719297962],[-86.17545914017376,46.338366577539944],[-86.17547076570905,46.33838557662609],[-86.17566918834736,46.338688151151665],[-86.17593260259245,46.33908982650106],[-86.17594695074665,46.33911017461755],[-86.17596291859223,46.33912993546871],[-86.17669247460766,46.339976342705796],[-86.17670465045242,46.339989857275974],[-86.17713924079595,46.340451743970554],[-86.17698444704983,46.3412601068161],[-86.17693538757257,46.34141096048524],[-86.17692943758209,46.341431789143215],[-86.17692507193321,46.34145280514581],[-86.17692230262732,46.34147395072785],[-86.17692113727807,46.34149516776802],[-86.1769215790904,46.3415163979484],[-86.17692362685185,46.341537582914995],[-86.17692727493566,46.341558664437905],[-86.17693251331642,46.341579584571626],[-86.17693932759742,46.34160028581406],[-86.17694769905047,46.34162071126482],[-86.17695760466702,46.3416408047814],[-86.17696901722161,46.34166051113367],[-86.17698190534664,46.34167977615564],[-86.17699623361857,46.34169854689424],[-86.17701196265524,46.34171677175512],[-86.17702904922416,46.34173440064411],[-86.1770474463613,46.3417513851053],[-86.17706710350012,46.34176767845394],[-86.17755514332178,46.342151296723124],[-86.17745788354992,46.34215032854365],[-86.17282848471574,46.342104256782456],[-86.17281472291359,46.34210437195036],[-86.17280098921027,46.342104991497656],[-86.17278732211882,46.342106113686896],[-86.17277375996544,46.342107735371215],[-86.17276034078209,46.34210985200293],[-86.17274710219985,46.34211245764645],[-86.17273408134332,46.342115544994826],[-86.1727213147266,46.34211910539031],[-86.17270883815077,46.34212312884855],[-86.17269668660363,46.3421276040867],[-86.17268489416156,46.34213251855495],[-86.17267349389388,46.34213785847174],[-86.17266251777023,46.342143608862536],[-86.17265199657079,46.342149753601625],[-86.17264195980012,46.34215627545744],[-86.17263243560424,46.3421631561409],[-86.17262345069193,46.3421703763566],[-86.17261503025954,46.342177915857135],[-86.1726071979206,46.342185753499486],[-86.17259997563949,46.342193867304786],[-86.17259338366974,46.34220223451957],[-86.17258744049744,46.3422108316798],[-86.17258216278928,46.3422196346766],[-86.17257756534576,46.34222861882374],[-86.17257366105981,46.34223775892722],[-86.17257046088048,46.342247029355406],[-86.17256797378239,46.34225640411136],[-86.17256620674047,46.34226585690555],[-86.17256516471039,46.342275361229504],[-86.17256485061469,46.34228489043028],[-86.17257881337703,46.34492921013068]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.338","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!window.CAMPING_AREA_OUTLINES.some(x=>x.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();

/* v23.1.342: Ottawa Ponozzo Road dispersed uplands. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={"id":"mi-iron-ponozzo-road-dispersed-uplands","name":"Ponozzo Road / FR 2130 — Dispersed Forest Uplands","stateCode":"MI","county":"Iron","category":"Federal Areas · Dispersed camping","campingLayer":"boondocking","opportunityKind":"national-forest-dispersed-planning-area","status":"available","sourceName":"Ottawa public camping rules, National Forest surface ownership, FR 2130 motor-use map, Michigan fisheries hydrography and national wetlands","sourceUrl":"https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_02/MapServer/1/22400200","rulesSourceUrl":"https://www.fs.usda.gov/r09/ottawa/recreation/camping-cabins","boundarySourceUrl":"https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0","sourceUrls":["https://www.fs.usda.gov/r09/ottawa/recreation/camping-cabins","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_02/MapServer/1/22400200","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/FISHHydrographyOPENDATA/FeatureServer","https://fwspublicservices.wim.usgs.gov/wetlandsmapservice/rest/services/Wetlands/MapServer/0","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/61644","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/64354","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/64402"],"boundaryRepresents":"Two eligible general forest planning subsets alongside FR 2130 on the Iron County side, outside marked campground areas and mapped wetland/stream buffers. Not parking lots, cleared campsites or legal survey boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Ottawa National Forest allows ordinary limited-stay dispersed camping on eligible forest land away from roads, trails and developments. The shaded ground has no verified overnight parking or motor-vehicle permission.","caution":"Approach via FR 2130 (Ponozzo Road) and use only currently open public roads and legal parking. Leave the road on foot. No campsite pad, winter plowing or conditions on side spurs verified. Not the retired Block House campground label or a shoreline boat ramp.","recommendedUse":"context-only","rulesSummary":"No campground fee on eligible dispersed forest ground. The Ottawa limit is 16 days, then exit the forest or move at least five miles. Follow postings and leave no trace.","rulesDetails":["The available ordinary Forest Service rules and spatial screening identify possible ground for walk-in camping; no firsthand overnight stay in these exact polygons is confirmed.","Do not enter residential frontage or rely on an order from an old directory. This is not one of the managed Lake Ste. Kathryn or Norway Lake campgrounds."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"FR 2130 eligible forest planning subset","areaAcres":49.04},"geometry":{"type":"Polygon","coordinates":[[[-88.71480691789063,46.379323659299565],[-88.71421493466323,46.379912127574684],[-88.71365738233041,46.380305521006974],[-88.71276746301379,46.380744672038176],[-88.71229905698914,46.38092395779057],[-88.70698314547451,46.3825785243812],[-88.70396645780303,46.38346366547818],[-88.70382408522848,46.38349752115423],[-88.70372207413301,46.38341175911343],[-88.70221213714612,46.38190907005459],[-88.70390763536034,46.38149287816662],[-88.71118206421231,46.379238954522734],[-88.71196893945901,46.37886689884108],[-88.71220115864269,46.378690266989445],[-88.71264785174027,46.37820145789374],[-88.71289673462863,46.37783668269987],[-88.71294221085907,46.378086650564974],[-88.71313781965306,46.37840240365455],[-88.71370602201898,46.37878855892547],[-88.71402818161614,46.378873747160725],[-88.71455893281136,46.37891768539894],[-88.7149064629732,46.37886733772008],[-88.71524966498932,46.378729205582275],[-88.71480691789063,46.379323659299565]]]}},{"type":"Feature","properties":{"label":"FR 2130 eligible forest planning subset","areaAcres":21.55},"geometry":{"type":"Polygon","coordinates":[[[-88.70331625177054,46.38080620912223],[-88.70232246972417,46.381084118858496],[-88.70162764550373,46.38122121435164],[-88.70101602342748,46.38040992707694],[-88.70043571418022,46.37951489070284],[-88.70131857258676,46.37949920072508],[-88.70224193949099,46.37928112347413],[-88.70321210587184,46.378990235190194],[-88.70350048946366,46.37909422906714],[-88.70379803177708,46.3791367624064],[-88.7047745619778,46.37906184118722],[-88.70503896659609,46.3789659913973],[-88.70528634941722,46.378800866471416],[-88.70562033089169,46.37847871610847],[-88.70574621147924,46.378201563080374],[-88.70638474517344,46.37799952947865],[-88.70681509422414,46.37812715788184],[-88.70719711951534,46.37905230680727],[-88.707650096713,46.379474790727365],[-88.70331625177054,46.38080620912223]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.342","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!window.CAMPING_AREA_OUTLINES.some(x=>x.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();

/* v23.1.343: Camp Christine licensed call-ahead camping property guide. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={"id":"mi-iron-camp-christine-lake-mary-camping-guide","name":"Camp Christine — Lake Mary Camping by Arrangement","stateCode":"MI","county":"Iron","category":"State / Local Areas · Call-ahead camping","campingLayer":"private","opportunityKind":"licensed-campground-property-context","status":"available","sourceName":"Dickinson-Iron Health Department campground roster, current Iron County visitor guide, published address, Census road match and aerial context","sourceUrl":"https://www.iron.org/wp-content/uploads/2026/01/2026-Iron-County-Visitors-Guide.pdf#page=22","rulesSourceUrl":"https://didhd.org/campgrounds","boundarySourceUrl":"https://skibrule.com/wp-content/uploads/2013/09/Trip3.pdf#page=7","sourceUrls":["https://www.iron.org/wp-content/uploads/2026/01/2026-Iron-County-Visitors-Guide.pdf#page=22","https://didhd.org/campgrounds","https://skibrule.com/wp-content/uploads/2013/09/Trip3.pdf#page=7","https://geocoding.geo.census.gov/geocoder/locations/onelineaddress","https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer"],"boundaryRepresents":"Approximate developed property area on the west side of Lake Mary, checked against aerial imagery and the listed street address. Not a parcel, campsite boundary, exact tent pad, parking spot, or boat launch.","exactCampingBoundary":false,"officialCampingLegality":"Camp Christine is listed as a licensed campground. The local 2026 visitor guide directs campers to call 906-875-6456 to register. Camp only with an arrangement confirmed by the host; no general dispersed access.","caution":"The historic operator address is 423 Lake Mary Road, Crystal Falls. Confirm that the host is taking your party, camping format, price, season, and where to arrive. Do not camp at the state boat launch or confuse this with nearby Glidden Lake State Forest Campground.","recommendedUse":"context-only","rulesSummary":"Call to register; current prices, site count and guest eligibility are not published. No claimed hookups or unguided walk-up.","rulesDetails":["This outline is for context and does not imply public access to the lakeshore, adjacent forest or private property. Use the host’s actual directions.","The independent public health roster and 2026 visitor guide confirm a named camping destination; older visit material identifies a camp property with both camping and other lodging."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Developed property orientation, not exact campsite"},"geometry":{"type":"Polygon","coordinates":[[[-88.2334073,46.0603782],[-88.2323745,46.0604364],[-88.23188,46.0599855],[-88.23188,46.0593018],[-88.2323164,46.0588509],[-88.2330145,46.0589236],[-88.2334655,46.0591418],[-88.2335818,46.05968],[-88.2334073,46.0603782]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.343","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!window.CAMPING_AREA_OUTLINES.some(x=>x.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();

/* v23.1.344: Marsin tent camping is available with scheduled retreat use only. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={"id":"mi-houghton-marsin-retreat-reserved-tent-area","name":"Marsin Nature Retreat — Tent Camping with Reservation","stateCode":"MI","county":"Houghton","category":"State / Local Areas · Reserved retreat camping","campingLayer":"private","opportunityKind":"land-trust-retreat-reserved-overnight-tent-area","status":"available","sourceName":"Keweenaw Land Trust Marsin property reservation instructions and official retreat location, plus aerial campus context","sourceUrl":"https://keweenawlandtrust.org/protected-lands/marsin-nature-retreat","rulesSourceUrl":"https://keweenawlandtrust.org/protected-lands/marsin-nature-retreat","boundarySourceUrl":"https://keweenawlandtrust.org/sites/default/files/2019-11/MarsinDrivingDirections.pdf#page=1","sourceUrls":["https://keweenawlandtrust.org/protected-lands/marsin-nature-retreat","https://keweenawlandtrust.org/sites/default/files/2019-11/MarsinDrivingDirections.pdf#page=1","https://keweenawlandtrust.org/reservable-properties","https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer"],"boundaryRepresents":"Orientation near the developed lakeshore retreat at 52864 Red Brick Road, not the full land-trust property, parking envelope, designated tent pads, or the daytime-only nature trails.","exactCampingBoundary":false,"officialCampingLegality":"Keweenaw Land Trust allows tent camping in conjunction with reserved, scheduled use of the Marsin Retreat. General public daytime access does not authorize overnight camping or car camping.","caution":"Reserve the retreat first and confirm permission and where to set up your tent with the operator. This is not free drop-in boondocking, an RV site, or a tent site booked by itself. Do not sleep at the separate trailhead.","recommendedUse":"context-only","rulesSummary":"Schedule the retreat through the operator’s booking calendar/form, then confirm camping conditions and any fee or donation; no individual overnight rate verified.","rulesDetails":["The separate public nature area is open for eligible daytime use, not general overnight parking. This guide shows the retreat grounds only.","Use the trust’s current directions. The displayed shape is not a precise or guaranteed setup location. Do not assume camps are allowed next to the shore or on the trails."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Reserved retreat property orientation only"},"geometry":{"type":"Polygon","coordinates":[[[-88.6353667,47.1815067],[-88.6348667,47.18156],[-88.63458,47.18144],[-88.63442,47.18128],[-88.63458,47.1810733],[-88.6348667,47.1809333],[-88.6351933,47.1809933],[-88.6353933,47.1812067],[-88.6353667,47.1815067]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.344","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!window.CAMPING_AREA_OUTLINES.some(x=>x.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();

/* v23.1.346: Victoria NCT backpack dispersed uplands, no water crossing directions. */
(function(){
  if(!Array.isArray(window.CAMPING_AREA_OUTLINES))return;
  const area={"id":"mi-ontonagon-victoria-nct-backpack-uplands","name":"Victoria Highlands — North Country Trail Backpack Camping","stateCode":"MI","county":"Ontonagon","category":"Federal Areas · Backpack camping","campingLayer":"boat-backpack","opportunityKind":"national-forest-walk-in-dispersed-planning-area","status":"available","sourceName":"North Country Trail Peter Wolfe Section 19 guidance and Ottawa National Forest ownership, motor use and camping rules","sourceUrl":"https://northcountrytrail.org/files/chapters/pwc/PWC_16-32_May2026.pdf#page=9","rulesSourceUrl":"https://www.fs.usda.gov/r09/ottawa/recreation/camping-cabins","boundarySourceUrl":"https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0","sourceUrls":["https://northcountrytrail.org/files/chapters/pwc/PWC_16-32_May2026.pdf#page=9","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_02/MapServer/1/22398224","https://www.fs.usda.gov/r09/ottawa/recreation/camping-cabins","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/FISHHydrographyOPENDATA/FeatureServer","https://fwspublicservices.wim.usgs.gov/wetlandsmapservice/rest/services/Wetlands/MapServer/0","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/112260","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/61644","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/62206","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/62323","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/64969","https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/133"],"boundaryRepresents":"Screened public-forest upland beside Segment 19 on the FR 733-F side. Not a reserved campsite, the Victoria dam, a ford, or the privately owned Dempsey Reserve/Old Victoria historic grounds.","exactCampingBoundary":false,"officialCampingLegality":"General walk-in dispersed camping is allowed on eligible Ottawa Forest ground. The North Country Trail chapter notes dispersed options in this segment; the highlighted upland is public Forest Service ground, excluding private property, mapped water and the river crossing.","caution":"Walk in from the signed approach on the FR 733-F side. Do not use the ford as your approach or drive off-road. The Forest Service road is rough and seasonal with no verified parking lot, snowplowing, or accessible campsite. Check current steward closures.","recommendedUse":"context-only","rulesSummary":"No campground fee for eligible walk-in dispersed camping; Ottawa stay limits apply. Follow official trail directions and posting. This is not the separately mapped Old Victoria shelter.","rulesDetails":["The camping guide covers a screened general public-forest area only. It does not allow camping on any nearby preserve, riverbanks, or the dam access.","Use the official trail guide. This polygon is not a waypoint, exact tent pad, or safe-river-crossing marker."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Public forest interior example, never a crossing or vehicle location","areaAcres":86.51},"geometry":{"type":"Polygon","coordinates":[[[-89.22463549482335,46.679163139368036],[-89.22453584721292,46.67899061976194],[-89.22442370239892,46.678937821602275],[-89.2242900514329,46.678920981910856],[-89.22415800352424,46.678943012393965],[-89.22405039071657,46.67900010382753],[-89.22386291268583,46.67925644692208],[-89.22376633536341,46.67947047750667],[-89.22336475894159,46.67969471148863],[-89.22263781108971,46.679827426189476],[-89.22234819284003,46.67992507835018],[-89.22199549805451,46.67998242102504],[-89.221756931687,46.68006862239961],[-89.22118294155118,46.68018697624207],[-89.22078329491063,46.680347534058285],[-89.22010591516748,46.68047726763555],[-89.21945678112243,46.6807283549494],[-89.21905803535655,46.68081039935449],[-89.21840469459153,46.68101052833443],[-89.21660984926832,46.68139910534063],[-89.21587759674551,46.68152745433338],[-89.2155341799249,46.681647795804466],[-89.21527743249518,46.68182928993068],[-89.21460650141174,46.68255173918456],[-89.21401544580883,46.68306331041144],[-89.2136184839352,46.683494776334754],[-89.21300792776707,46.68403435016577],[-89.21266291727655,46.68444840990434],[-89.21242525983598,46.684668116791016],[-89.212291624946,46.68489271443067],[-89.21204397606908,46.685064299665214],[-89.21119121230959,46.68605369398158],[-89.21103923848787,46.68581717666209],[-89.21079694933124,46.68560923435325],[-89.21048595855194,46.685452338161],[-89.21009365676491,46.68535116541599],[-89.21072205667393,46.684617273629726],[-89.2110394710194,46.684319418035464],[-89.21180938365855,46.68345566951819],[-89.21241407992076,46.68291959397163],[-89.21282737713042,46.68247460609766],[-89.21338048458503,46.681995071675246],[-89.21413092610842,46.681202250156176],[-89.21451208799475,46.68092391410613],[-89.2148294298177,46.68076298036736],[-89.21532779091515,46.68059325074461],[-89.21788530092822,46.6800646135276],[-89.21851149444363,46.67987566868829],[-89.2189161671913,46.67978604680267],[-89.21956619054332,46.67954071148722],[-89.22021325650033,46.679405060081294],[-89.22062775896201,46.679254703700515],[-89.22249506607582,46.67880696290047],[-89.22259711186977,46.67874668082722],[-89.22282671819288,46.67844463919368],[-89.22307070112346,46.67824923520337],[-89.22344970620891,46.678060923842146],[-89.22388660777015,46.67794654270261],[-89.22416425822723,46.67791687107262],[-89.22453843516409,46.677924397867],[-89.2249021623849,46.677985303895376],[-89.22523954425759,46.67809692743194],[-89.22553583628465,46.678254390279214],[-89.22577808938607,46.67845081091925],[-89.22595571578351,46.67867760520589],[-89.22605176235176,46.67888557269476],[-89.22609823215751,46.67921362804527],[-89.2260431015263,46.679474860400894],[-89.22561058306673,46.68019113824314],[-89.22526093227408,46.680506024362174],[-89.22443354344048,46.68095439292434],[-89.22395471580397,46.681106614488684],[-89.22337580436417,46.68120291749304],[-89.22203645446967,46.68153250608134],[-89.22158518715676,46.68169905223335],[-89.22093205862559,46.68184330075979],[-89.22032656967318,46.68205796790061],[-89.21975675632453,46.682187715304],[-89.21910371638776,46.68238682549621],[-89.21871554775657,46.68246547404366],[-89.2182842461815,46.68238307423674],[-89.21782247164336,46.68239545944336],[-89.21745577812541,46.68248120948449],[-89.21708746436781,46.682659084597304],[-89.2167712395602,46.68290857895281],[-89.21634412804605,46.68338563693511],[-89.21573518753843,46.68391774501126],[-89.21535730532983,46.684327002831814],[-89.21476047285927,46.684852831686875],[-89.21428598688806,46.68539055422973],[-89.21409681396759,46.68566022277969],[-89.21369224441143,46.68600669241555],[-89.21263739325114,46.68723147693035],[-89.21185763391142,46.687963159533275],[-89.21157040584949,46.68829994908385],[-89.21096172833968,46.68877344754945],[-89.21058765085995,46.688996452782504],[-89.21029288381949,46.689125228767004],[-89.20947424675417,46.689404328013396],[-89.20950182295948,46.68862194438484],[-89.2098774895398,46.68853145588777],[-89.2101929444868,46.68838434994619],[-89.21054238601884,46.68812557817774],[-89.21087769328912,46.68781606913385],[-89.21117568894623,46.68743376082865],[-89.2113073650122,46.68704364379329],[-89.21132555912367,46.68676609563631],[-89.21251221907595,46.68539590470865],[-89.21285947625323,46.68512164091902],[-89.21298771637082,46.68489889737232],[-89.2132204074417,46.684685187548595],[-89.21354756090079,46.68428817557789],[-89.21415447862213,46.68375261217351],[-89.21454468850088,46.6833278704354],[-89.21514552153901,46.68280710863629],[-89.21563430129403,46.68226474995612],[-89.21592311301741,46.682013141254316],[-89.21609999226288,46.681951363873644],[-89.21678268053316,46.68183318133493],[-89.21862783451382,46.68143400566459],[-89.21928667444071,46.68123191959839],[-89.21971428241093,46.68114277926749],[-89.22035216035893,46.680899745616486],[-89.2210332497845,46.680765863212066],[-89.22143710934809,46.68060320207846],[-89.22199446657969,46.680488887305685],[-89.2222191737787,46.68040725095035],[-89.22256527699663,46.68035103986958],[-89.2228589981067,46.68025161838258],[-89.22343994403293,46.680163431008864],[-89.22372572069348,46.680070536581034],[-89.22431917644998,46.679716646094334],[-89.22463549482335,46.679163139368036]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.346","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!window.CAMPING_AREA_OUTLINES.some(x=>x.id===area.id))window.CAMPING_AREA_OUTLINES.push(area);
})();

/* v23.1.349: Keweenaw county-owned paddle-in camping islands only. */
(function(){
  const rows=window.CAMPING_AREA_OUTLINES;
  if(!Array.isArray(rows))return;
  const add=[{"id":"mi-keweenaw-lake-bailey-island-primitive-camping","name":"Lake Bailey Island — Paddle-in Primitive Camping","stateCode":"MI","county":"Keweenaw","category":"State / Local Areas · Boat camping","campingLayer":"boat-backpack","opportunityKind":"county-island-primitive-camping-planning-area","status":"available","sourceName":"Keweenaw County adopted 2025–2029 recreation plan, public county parcel data and DNR boating access","sourceUrl":"https://keweenawcountyonline.org/docs/RecreationPlan.pdf#page=17","rulesSourceUrl":"https://keweenawcountyonline.org/docs/RecreationPlan.pdf#page=17","boundarySourceUrl":"https://portal1-geo.sabu.mtu.edu/server/rest/services/Hosted/Keweenaw_MI_Parcels/FeatureServer/0","sourceUrls":["https://keweenawcountyonline.org/docs/RecreationPlan.pdf#page=17","https://portal1-geo.sabu.mtu.edu/server/rest/services/Hosted/Keweenaw_MI_Parcels/FeatureServer/0","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/PRDBASPublicView/FeatureServer/0/540","https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=-88.1015,47.4572,-88.0938,47.4598&bboxSR=4326&imageSR=4326&f=image"],"boundaryRepresents":"County island interior, buffered inside the mapped parcel and visually checked. The outline is not a camp pad, parking site or marked landing.","exactCampingBoundary":false,"officialCampingLegality":"Current county plan identifies primitive camping on county-owned island land. Follow current signs and county restrictions; no individually designated pads, campsite fee or season verified.","caution":"Use the public DNR boat launch on M-26 on the north shore. DNR lists a Recreation Passport for the launch. No camping in the launch lot, roadside parking, mainland or private islands. No landing, motor route, ice or weather conditions are assured.","recommendedUse":"context-only","rulesSummary":"Undeveloped boat/paddle-in camping only on listed county island land, subject to current posting. No facilities or exact tent sites established.","rulesDetails":["Use the official DNR access point and assess conditions yourself; this outline is not a navigational route or a landing.","The county recreation plan lists primitive camping. Respect local signs; if it is signed closed or day-use only on arrival, do not camp."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Screened county-owned island interior; not a pad","areaAcres":6.371},"geometry":{"type":"Polygon","coordinates":[[[-88.099216,47.4580312],[-88.1000274,47.4580003],[-88.0999579,47.4582036],[-88.0999558,47.4584402],[-88.0999104,47.4585888],[-88.0990484,47.4588947],[-88.0987309,47.4589134],[-88.0983594,47.4590198],[-88.0976047,47.459019],[-88.0969802,47.4589823],[-88.0962883,47.4587678],[-88.0953375,47.4587307],[-88.0951716,47.4586329],[-88.0951717,47.4585401],[-88.0953679,47.4584376],[-88.0956891,47.4583877],[-88.0960177,47.4583876],[-88.0965215,47.4582805],[-88.0971415,47.4582816],[-88.0974042,47.4583172],[-88.0977708,47.4582228],[-88.097926,47.4581549],[-88.09863,47.4581377],[-88.0989102,47.458065],[-88.099216,47.4580312]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.349","dataCorrectionFile":"data/area-outlines-v23.1.124.js"},{"id":"mi-keweenaw-lake-medora-island-primitive-camping","name":"Lake Medora County Islands — Paddle-in Primitive Camping","stateCode":"MI","county":"Keweenaw","category":"State / Local Areas · Boat camping","campingLayer":"boat-backpack","opportunityKind":"county-island-primitive-camping-planning-area","status":"available","sourceName":"Keweenaw County adopted 2025–2029 recreation plan, public county parcel data and DNR boating access","sourceUrl":"https://keweenawcountyonline.org/docs/RecreationPlan.pdf#page=17","rulesSourceUrl":"https://keweenawcountyonline.org/docs/RecreationPlan.pdf#page=17","boundarySourceUrl":"https://portal1-geo.sabu.mtu.edu/server/rest/services/Hosted/Keweenaw_MI_Parcels/FeatureServer/0","sourceUrls":["https://keweenawcountyonline.org/docs/RecreationPlan.pdf#page=17","https://portal1-geo.sabu.mtu.edu/server/rest/services/Hosted/Keweenaw_MI_Parcels/FeatureServer/0","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/PRDBASPublicView/FeatureServer/0/538","https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=-87.9795,47.4387,-87.9716,47.4450&bboxSR=4326&imageSR=4326&f=image"],"boundaryRepresents":"Three visibly detached county-owned island interiors; fourth tax-parcel piece near mainland land bridge excluded. Not campsites on private shoreline, the launch or all lake islands.","exactCampingBoundary":false,"officialCampingLegality":"Current county plan identifies primitive camping on county-owned island land. Follow current signs and county restrictions; no individually designated pads, campsite fee or season verified.","caution":"Use the public DNR launch off US-41 on the east shore. DNR lists a Recreation Passport for the launch. No camping in the launch lot, roadside parking, mainland or private islands. No landing, motor route, ice or weather conditions are assured.","recommendedUse":"context-only","rulesSummary":"Undeveloped boat/paddle-in camping only on listed county island land, subject to current posting. No facilities or exact tent sites established.","rulesDetails":["Use the official DNR access point and assess conditions yourself; this outline is not a navigational route or a landing.","The county recreation plan lists primitive camping. Respect local signs; if it is signed closed or day-use only on arrival, do not camp."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Screened county-owned island interior; not a pad","areaAcres":1.803},"geometry":{"type":"Polygon","coordinates":[[[-87.9726653,47.4414897],[-87.9727246,47.441365],[-87.9729891,47.4411299],[-87.9732219,47.441051],[-87.9735767,47.4410423],[-87.9737395,47.4410084],[-87.9740223,47.4408287],[-87.974138,47.4407985],[-87.9744133,47.4413118],[-87.9743626,47.4414533],[-87.9742917,47.4415122],[-87.9739675,47.4416217],[-87.9737636,47.4416247],[-87.9734726,47.4415952],[-87.9730747,47.4415102],[-87.9728743,47.4415099],[-87.9727187,47.4415465],[-87.9726653,47.4414897]]]}},{"type":"Feature","properties":{"label":"Screened county-owned island interior; not a pad","areaAcres":0.16},"geometry":{"type":"Polygon","coordinates":[[[-87.9751227,47.4414609],[-87.9753191,47.4413961],[-87.9753533,47.4413083],[-87.9754468,47.4412852],[-87.9755345,47.4413202],[-87.975644,47.4414796],[-87.9755935,47.4415379],[-87.975435,47.4415449],[-87.9751315,47.4414814],[-87.9751227,47.4414609]]]}},{"type":"Feature","properties":{"label":"Screened county-owned island interior; not a pad","areaAcres":0.143},"geometry":{"type":"Polygon","coordinates":[[[-87.9740801,47.4396541],[-87.9744078,47.4395008],[-87.9746209,47.4395573],[-87.9746697,47.4396641],[-87.9746459,47.4396885],[-87.9745257,47.4396982],[-87.9740801,47.4396541]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.349","dataCorrectionFile":"data/area-outlines-v23.1.124.js"}];
  for(const x of add)if(!rows.some(y=>x.id===y.id))rows.push(x);
})();

/* v23.1.350: separate reserved Keweenaw retreat/program camping. */
(function(){
  const rows=window.CAMPING_AREA_OUTLINES;
  if(!Array.isArray(rows))return;
  const x={"id":"mi-keweenaw-gitche-gumee-reserved-program-camping","name":"Gitche Gumee Bible Camp — Reserved Program Camping","stateCode":"MI","county":"Keweenaw","category":"State / Local Areas · Reserved retreat camping","campingLayer":"private","opportunityKind":"program-retreat-reserved-overnight-area","status":"available","sourceName":"Gitche Gumee public accommodation and program registration, named campsite plan and matched parcel","sourceUrl":"https://www.gitche.net/cabin-tours","rulesSourceUrl":"https://www.gitche.net/general-clean","boundarySourceUrl":"https://9bca9396-9060-400a-a80d-51bab5057040.filesusr.com/ugd/0337c2_1cf80a3816734f63b57688bcfce7c257.pdf#page=1","sourceUrls":["https://www.gitche.net/cabin-tours","https://www.gitche.net/copy-of-family-camp-2026","https://www.gitche.net/general-clean","https://9bca9396-9060-400a-a80d-51bab5057040.filesusr.com/ugd/0337c2_1cf80a3816734f63b57688bcfce7c257.pdf#page=1","https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=-88.298,47.4115,-88.2832,47.4187&bboxSR=4326&imageSR=4326&size=1450,800&f=image","https://portal1-geo.sabu.mtu.edu/server/rest/services/Hosted/Keweenaw_MI_Parcels/FeatureServer/0"],"boundaryRepresents":"A subset of the developed campground east of Garden City Creek and north of the ballfield within the official 5189 Garden City Road campus. Not a numbered pad, cabin, M-26 shoulder, field or beach.","exactCampingBoundary":false,"officialCampingLegality":"The operator offers tent and trailer camping as accommodation for registered program stays, family camp and arranged group retreats. Confirm availability when enrolling or booking. No public transient or drop-in service established.","caution":"Arrange a program stay or retreat with the operator before arrival. No standalone campsite rate, general public overnighting or other use of campus is implied. Not the Chocolay Township RV park with a similar name.","recommendedUse":"context-only","rulesSummary":"Operator lists water, sewer and electric hookups plus bathhouse and dump station for program guests; confirm included amenities and charges when registering.","rulesDetails":["Use the official operator registration or retreat information. No route to or individual reservation of a pad from this area guide.","No overnight camping asserted at the beach, town roadside or day-use property."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Illustrative campground-area subset, not a campsite","areaAcres":0.73},"geometry":{"type":"Polygon","coordinates":[[[-88.2901,47.4153482],[-88.2898063,47.4153757],[-88.2897686,47.415178],[-88.289688,47.414916],[-88.289746,47.4146936],[-88.2899632,47.4146212],[-88.2900759,47.4146864],[-88.2903252,47.4150098],[-88.2903577,47.4152241],[-88.2901,47.4153482]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.350","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!rows.some(y=>x.id===y.id))rows.push(x);
})();

/* v23.1.352: ground-side orientation for the township airport campground. */
(function(){
  const rows=window.CAMPING_AREA_OUTLINES;
  if(!Array.isArray(rows))return;
  const x={"id":"mi-mackinac-bois-blanc-airport-designated-camp-area","name":"Bois Blanc Island Airport — Small Township Campground","stateCode":"MI","county":"Mackinac","category":"State / Local Areas · Designated walk-in campground","campingLayer":"boat-backpack","opportunityKind":"township-airport-designated-tent-planning-area","status":"available","sourceName":"Bois Blanc Township campground and January 2024 airport rules; corroborated by firsthand overnight account","sourceUrl":"https://www.boisblanctownship.gov/government/airport-6y1/#camping","rulesSourceUrl":"https://www.boisblanctownship.gov/download/17911/airport-rules-and-regulations-2024-revised.pdf#page=8","boundarySourceUrl":"https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=-84.5142,45.7630,-84.4918,45.7698&bboxSR=4326&imageSR=4326&size=1500,660&f=image","sourceUrls":["https://www.boisblanctownship.gov/government/airport-6y1/#camping","https://www.boisblanctownship.gov/download/17911/airport-rules-and-regulations-2024-revised.pdf#page=8","https://www.marksetcetera.com/airplane-camping-at-6y1-bois-blanc-island/","https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=-84.5142,45.7630,-84.4918,45.7698&bboxSR=4326&imageSR=4326&size=1500,660&f=image"],"boundaryRepresents":"Approximate ground-side context for the small designated grassy campground southwest of the car lot, not an exact campground boundary or access route.","exactCampingBoundary":false,"officialCampingLegality":"Township allows first-come camping in its small designated campground only. Use the signed grassy area near picnic tables, fire pit and privy. Do not camp or operate vehicles in any aviation area.","caution":"No vehicle sleeping or RV amenity claim. Use signed vehicle parking and verify the designated grass on foot with the airport manager or current signs. No airfield entry, runway crossing, terminal camping, aircraft parking or navigation from this map.","recommendedUse":"context-only","rulesSummary":"No electric. Use potable water only at the designated well near the terminal. Burn permit before campfires. Pack out trash. No nightly camping price published.","rulesDetails":["Township’s published campground is separate from Lake Mary Park and Bible Road state forest camping.","Check weather, ferry or charter availability and current posting. The map is not an airport diagram, landing guide or parking authorization."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Ground-side orientation only, follow posted designated campground"},"geometry":{"type":"Polygon","coordinates":[[[-84.5035077,45.7648917],[-84.5032837,45.7649365],[-84.5031344,45.7647723],[-84.5033435,45.7645781],[-84.5035376,45.7646827],[-84.5035077,45.7648917]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.352","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!rows.some(y=>x.id===y.id))rows.push(x);
})();

/* v23.1.353: separately verified Mariners’ Cove retreat-only campground. */
(function(){
  const x=window.CAMPING_AREA_OUTLINES;
  if(!Array.isArray(x))return;
  const row={"id":"mi-chippewa-mariners-cove-reserved-camping","name":"Cedar Bay Mariners’ Cove — Reserved Retreat Camping","stateCode":"MI","county":"Chippewa","category":"State / Local Areas · Reserved retreat camping","campingLayer":"private","opportunityKind":"program-retreat-reserved-overnight-area","status":"available","sourceName":"Cedar Bay 20-site Mariners’ Cove campground, operator program details and confirmed separate entrance","sourceUrl":"https://cedarbay.us/about/facilities/mariners-cove","rulesSourceUrl":"https://cedarbay.us/events/family/summer-family-camp","boundarySourceUrl":"https://maps.app.goo.gl/2PeAKRvCLHu86juq7","sourceUrls":["https://cedarbay.us/about/facilities/mariners-cove","https://cedarbay.us/events/family/summer-family-camp","https://maps.app.goo.gl/2PeAKRvCLHu86juq7","https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=-84.226,45.976,-84.215,45.9892&bboxSR=4326&imageSR=4326&f=image"],"boundaryRepresents":"Developed Mariners’ Cove campus orientation south of its own entrance, not an exact pad, parking permit, beach campground or reservation boundary.","exactCampingBoundary":false,"officialCampingLegality":"Operator offers a 20-site campground for registered retreat guests. Arrange an eligible program or group stay, confirm site availability; no ordinary public drop-in service confirmed.","caution":"Use Mariners’ Cove entrance, about one mile east of Old Mill Point on M-134, per operator. Do not arrive without a program or group camping arrangement. No map directions or shoreline camping implied.","recommendedUse":"context-only","rulesSummary":"Twenty camping sites with seven electric options, no water/sewer hookups, dump station, nearby bathhouse. Confirm price and allowed vehicle type with the operator.","rulesDetails":["Old Mill Point is a separate facility on the other side of Prentiss Bay; this guide is for Mariners’ Cove only."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Nonrouting developed retreat campus orientation"},"geometry":{"type":"Polygon","coordinates":[[[-84.220621,45.986846],[-84.220027,45.987],[-84.21962,45.986835],[-84.219345,45.986593],[-84.219466,45.986351],[-84.21995,45.986186],[-84.220379,45.986494],[-84.220621,45.986846]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.353","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!x.some(y=>y.id===row.id))x.push(row);
})();

/* v23.1.354: Drummond Island tent and paddle camping, not exact pads. */
(function(){
  const rows=window.CAMPING_AREA_OUTLINES;
  if(!Array.isArray(rows))return;
  const add=[{"id":"mi-chippewa-drummond-glen-cove-dispersed-camping","name":"Glen Cove — Walk-in Tent Camping","stateCode":"MI","county":"Chippewa","category":"State / Local Areas · Walk-in tent camping","campingLayer":"boat-backpack","opportunityKind":"state-forest-walk-in-dispersed-guide","status":"available","sourceName":"Drummond named camping guidance, Michigan Water Trails and current state surface mapping","sourceUrl":"https://visitdrummondisland.com/places/glen-cove/","rulesSourceUrl":"https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","boundarySourceUrl":"https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/4","sourceUrls":["https://visitdrummondisland.com/places/glen-cove/","https://www.drummondislandtownship.org/_files/ugd/e00d0b_7fc6eb8768934113a80e219edc83926f.pdf#page=24","https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","https://www.michiganwatertrails.org/location.asp?aid=4984&ait=av","https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=-83.541,46.0015,-83.5210,46.0110&bboxSR=4326&imageSR=4326&f=image","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/4/100888","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/4/100897","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/NonDNR_Roads/FeatureServer/0/531506"],"boundaryRepresents":"Screened state forest upland just inland of the named opportunity, excluding mapped water/wetland and road where relevant; not an exact campsite boundary, route or landing.","exactCampingBoundary":false,"officialCampingLegality":"Michigan permits registered no-fee dispersed camping on eligible unposted state forest land. Local guides explicitly describe Glen Cove tent camping (not the separately named private Glen’s Cove facility).","caution":"Walk from the signed Glen Cove parking area; the beach and parking lot are not RV camping. Do not drive onto shore or off designated roads. Carry and post the state DNR registration card. Follow current signs, closures and site rules.","recommendedUse":"context-only","rulesSummary":"No reservation fee for eligible state forest dispersed camping. No services or guaranteed safe site; do not camp in wetlands or where posted.","rulesDetails":["The outline is a screened orientation subset and is not a routing pin or legal claim beyond eligible state land. The broad Glen Cove Road directory point is not this beach or harbor."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"areaAcres":5.15,"label":"Orientation subset, not exact camping boundary"},"geometry":{"type":"Polygon","coordinates":[[[-83.5346633,46.0088089],[-83.5346426,46.0075293],[-83.5346044,46.0074274],[-83.534401,46.0071344],[-83.5339545,46.0067469],[-83.5339239,46.0062899],[-83.534608,46.0064886],[-83.5357944,46.007675],[-83.5357725,46.0088225],[-83.5346633,46.0088089]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.354","dataCorrectionFile":"data/area-outlines-v23.1.124.js"},{"id":"mi-chippewa-drummond-pilot-harbor-dispersed-camping","name":"Pilot Harbor — Paddle-in Dispersed Camping","stateCode":"MI","county":"Chippewa","category":"State / Local Areas · Paddle-in camping","campingLayer":"boat-backpack","opportunityKind":"state-forest-paddle-in-dispersed-guide","status":"available","sourceName":"Drummond named camping guidance, Michigan Water Trails and current state surface mapping","sourceUrl":"https://visitdrummondisland.com/places/glen-cove/","rulesSourceUrl":"https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","boundarySourceUrl":"https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/4","sourceUrls":["https://visitdrummondisland.com/places/glen-cove/","https://www.drummondislandtownship.org/_files/ugd/e00d0b_7fc6eb8768934113a80e219edc83926f.pdf#page=24","https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","https://www.michiganwatertrails.org/location.asp?aid=4985&ait=av","https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=-83.514,45.981,-83.484,46.0055&bboxSR=4326&imageSR=4326&f=image","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/4/100876"],"boundaryRepresents":"Screened state forest upland just inland of the named opportunity, excluding mapped water/wetland and road where relevant; not an exact campsite boundary, route or landing.","exactCampingBoundary":false,"officialCampingLegality":"Michigan permits registered no-fee dispersed camping on eligible unposted state forest land. Local guides explicitly describe Pilot Harbor paddle-in camping; the historic boating inventory does not describe a developed campground.","caution":"This is a paddle-in reference. No motor or vehicle approach is asserted; check wind, wave, access and landing conditions. Carry and post the state DNR registration card. Follow current signs, closures and site rules.","recommendedUse":"context-only","rulesSummary":"No reservation fee for eligible state forest dispersed camping. No services or guaranteed safe site; do not camp in wetlands or where posted.","rulesDetails":["The outline is a screened orientation subset and is not a routing pin or legal claim beyond eligible state land. The broad Glen Cove Road directory point is not this beach or harbor."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"areaAcres":3.81,"label":"Orientation subset, not exact camping boundary"},"geometry":{"type":"Polygon","coordinates":[[[-83.4937619,45.9979334],[-83.4934702,45.9980888],[-83.4932141,45.9982844],[-83.4931511,45.9984223],[-83.4932292,45.9987385],[-83.492609,45.9988026],[-83.4916088,45.9984604],[-83.4916878,45.9976703],[-83.493973,45.997721],[-83.4937619,45.9979334]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.354","dataCorrectionFile":"data/area-outlines-v23.1.124.js"}];
  for(const x of add)if(!rows.some(y=>x.id===y.id))rows.push(x);
})();

/* v23.1.355: confirmed Days River Pathway tent camping, not trailhead parking. */
(function(){
  const rows=window.CAMPING_AREA_OUTLINES;
  if(!Array.isArray(rows))return;
  const x={"id":"mi-delta-days-river-pathway-backpack-dispersed","name":"Days River Pathway — Hike-in Dispersed Camping","stateCode":"MI","county":"Delta","category":"State / Local Areas · Backpack camping","campingLayer":"boat-backpack","opportunityKind":"state-forest-pathway-walk-in-dispersed-area","status":"available","sourceName":"Travel Michigan Days River camping guidance, current DNR trail network and state surface ownership","sourceUrl":"https://www.michigan.org/property/days-river-pathway-0","rulesSourceUrl":"https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","boundarySourceUrl":"https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/4","sourceUrls":["https://www.michigan.org/property/days-river-pathway-0","https://www.michigan.gov/recsearch/trails/days-river-pathway","https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack","https://gisagodnr.state.mi.us/arcgis/rest/services/DNR/DNRTrailsOPENDATA/MapServer/2","https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/4","https://fwspublicservices.wim.usgs.gov/wetlandsmapservice/rest/services/Wetlands/MapServer/0"],"boundaryRepresents":"Four screened state forest upland orientation subsets beside the signed Days River Pathway farther from the parking area. Not exact camping boundaries, established sites or parking.","exactCampingBoundary":false,"officialCampingLegality":"Published site description expressly allows backpacking and dispersed camping along this pathway. General state forest rules apply on eligible unposted public forest land; display the DNR registration card.","caution":"Use the Days River Pathway off Days River 24.5 Road, not the day-use Days River Nature Trail. Walk in from a lawful approach. No camping or sleeping vehicle in a trailhead lot, riverbanks, road travel corridor or on the trail; follow signs and restrictions.","recommendedUse":"context-only","rulesSummary":"Free eligible walk-in dispersed camping with displayed registration card. Park entry and current parking restrictions are separate. No designated pads, water, hookups or verified overnight parking.","rulesDetails":["Avoid wet terrain, grooming tracks, wildlife restrictions and any newly posted areas.","Mapped pieces are orientation only, not campsites, safe crossing instructions or winter status."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"areaAcres":32.02,"trailIds":[4072,4070,4071,4069],"landIds":[98808,98823,98806,98816]},"geometry":{"type":"Polygon","coordinates":[[[-87.0381681,45.9230636],[-87.0364977,45.9230578],[-87.0363563,45.9227969],[-87.0356677,45.9224469],[-87.0353109,45.9221538],[-87.0351304,45.9219003],[-87.0348437,45.9212818],[-87.0346133,45.9209667],[-87.0343366,45.9204364],[-87.0339034,45.920353],[-87.0332156,45.9201574],[-87.0331148,45.9202091],[-87.0330057,45.9207574],[-87.0327699,45.921155],[-87.0326035,45.921327],[-87.0322509,45.9215749],[-87.0313648,45.922336],[-87.0314004,45.9225284],[-87.0316972,45.9226944],[-87.0321927,45.9228567],[-87.0325158,45.9230512],[-87.030506,45.9230501],[-87.0304028,45.9228641],[-87.0306507,45.9224352],[-87.0307476,45.9219563],[-87.0310143,45.9213367],[-87.0311815,45.9210783],[-87.0312019,45.9208816],[-87.031487,45.9207019],[-87.0316056,45.9205428],[-87.0316895,45.9200076],[-87.0315282,45.9196489],[-87.0313564,45.9195152],[-87.0311856,45.9194319],[-87.0310138,45.9194104],[-87.0307687,45.9193177],[-87.0305071,45.9193298],[-87.0303129,45.9193868],[-87.0301775,45.9192686],[-87.0300342,45.9190034],[-87.0302075,45.918541],[-87.030121,45.918368],[-87.0300832,45.9181091],[-87.0301696,45.9177399],[-87.0303059,45.9174875],[-87.0302122,45.9168451],[-87.0303062,45.9168534],[-87.0305142,45.9169594],[-87.0308132,45.9169969],[-87.0310445,45.916984],[-87.0315597,45.9171773],[-87.0316964,45.9172639],[-87.0317793,45.9175038],[-87.0318918,45.9176317],[-87.0313837,45.9178476],[-87.0312268,45.9179824],[-87.031052,45.9182054],[-87.0309689,45.9183705],[-87.0309333,45.9187193],[-87.0309695,45.9188471],[-87.0310702,45.9189589],[-87.0312772,45.919054],[-87.03152,45.9190712],[-87.0315631,45.9192108],[-87.0317184,45.9194002],[-87.0318919,45.9194823],[-87.0321566,45.9195288],[-87.0324722,45.9194881],[-87.0326169,45.9194062],[-87.0327317,45.9192769],[-87.0328831,45.9192649],[-87.0330994,45.9192022],[-87.0333073,45.9190741],[-87.0335441,45.9192245],[-87.033701,45.9192542],[-87.0338683,45.9192475],[-87.034386,45.9194107],[-87.0348787,45.9194207],[-87.0351682,45.9193198],[-87.0352366,45.9193581],[-87.0353932,45.9194831],[-87.0356202,45.9198645],[-87.0358473,45.9204374],[-87.0360259,45.920714],[-87.0362328,45.9209388],[-87.0362471,45.9210787],[-87.0365257,45.9216247],[-87.0366409,45.9217099],[-87.0368909,45.9217874],[-87.0370284,45.9218999],[-87.0371869,45.9219407],[-87.0373533,45.9220803],[-87.0375269,45.9221738],[-87.0376629,45.9223047],[-87.0378771,45.9227573],[-87.0381313,45.9229713],[-87.0381681,45.9230636]]]}},{"type":"Feature","properties":{"areaAcres":30.52,"trailIds":[4300,4301,4555,15032,4550,4553,4066],"landIds":[98702,98705,98704]},"geometry":{"type":"Polygon","coordinates":[[[-87.0533168,45.8977825],[-87.0532111,45.8978624],[-87.0524462,45.8978196],[-87.0522025,45.8978687],[-87.0509089,45.8978691],[-87.0506187,45.8978283],[-87.0503987,45.8978692],[-87.04991,45.8978694],[-87.0495852,45.8977962],[-87.0492539,45.8978212],[-87.0491053,45.8978696],[-87.046856,45.8978703],[-87.0470063,45.8976677],[-87.047279,45.8974029],[-87.0476955,45.8971523],[-87.0482324,45.8969858],[-87.0489745,45.8968414],[-87.0495014,45.8967974],[-87.0495672,45.8967615],[-87.049539,45.8966704],[-87.049178,45.8965395],[-87.0485793,45.8962576],[-87.0481268,45.8962145],[-87.0474497,45.89627],[-87.0469434,45.8962653],[-87.0466076,45.8962875],[-87.0465407,45.8963181],[-87.0464785,45.8964086],[-87.0464988,45.8967844],[-87.0464589,45.89701],[-87.0465813,45.8973444],[-87.0466174,45.8978703],[-87.0451637,45.8978707],[-87.0451995,45.8977246],[-87.0451649,45.8974862],[-87.0450203,45.897087],[-87.0450581,45.8965404],[-87.0449486,45.8962789],[-87.0449526,45.896147],[-87.0452704,45.8958572],[-87.0454426,45.895383],[-87.0456872,45.8952615],[-87.0462738,45.8952311],[-87.0466008,45.8952872],[-87.0468061,45.8952487],[-87.0473324,45.8952741],[-87.0482341,45.8951941],[-87.0486352,45.8952524],[-87.0490902,45.8952118],[-87.049224,45.8951715],[-87.0494528,45.8954616],[-87.0498227,45.8956206],[-87.0501539,45.895842],[-87.0519724,45.8962076],[-87.052074,45.8964574],[-87.0520789,45.8966564],[-87.0521418,45.8968894],[-87.052244,45.8971091],[-87.0525066,45.8972972],[-87.0526766,45.897346],[-87.0528111,45.8975083],[-87.0533168,45.8977825]]]}},{"type":"Feature","properties":{"areaAcres":19.88,"trailIds":[4551,4300,4301,4299],"landIds":[98837,98836]},"geometry":{"type":"Polygon","coordinates":[[[-87.0546186,45.899017],[-87.0544558,45.8990525],[-87.0540048,45.8992396],[-87.053574,45.8993246],[-87.0526039,45.8993221],[-87.0522133,45.8993588],[-87.0511364,45.8993815],[-87.0507083,45.8993497],[-87.0503606,45.8993967],[-87.0503232,45.8994407],[-87.0502691,45.8997701],[-87.0504473,45.9001538],[-87.0504829,45.9004736],[-87.0503685,45.9008497],[-87.0500829,45.901203],[-87.0501754,45.9013813],[-87.0482618,45.9013634],[-87.0481751,45.9010975],[-87.047936,45.9009438],[-87.0477311,45.9009086],[-87.0474004,45.9009815],[-87.0471005,45.9009974],[-87.0468887,45.9007582],[-87.0471648,45.9008548],[-87.047527,45.9008415],[-87.048367,45.9006167],[-87.0488216,45.9006314],[-87.0490085,45.9005269],[-87.0490439,45.9003502],[-87.0489022,45.900075],[-87.0488174,45.8999914],[-87.0488231,45.8995981],[-87.048891,45.8994631],[-87.048854,45.8993398],[-87.0489512,45.8991148],[-87.0488987,45.8989749],[-87.0489225,45.8986314],[-87.0488206,45.8984871],[-87.0488437,45.8984079],[-87.0492019,45.8983608],[-87.0494272,45.8982816],[-87.0495465,45.8982724],[-87.0497313,45.8983514],[-87.0502748,45.8983858],[-87.0506293,45.8983115],[-87.0511212,45.8983825],[-87.0518625,45.8983369],[-87.052131,45.8983611],[-87.0524987,45.8982908],[-87.0527802,45.89833],[-87.0533428,45.8983383],[-87.0535014,45.8982986],[-87.0538604,45.8981004],[-87.0542566,45.8982161],[-87.0544865,45.8982101],[-87.0545348,45.8987279],[-87.0546186,45.899017]]]}},{"type":"Feature","properties":{"areaAcres":17.47,"trailIds":[4551,4300,4554,4067,4555,4065,4553,4299,4066],"landIds":[98839,98840,98838]},"geometry":{"type":"Polygon","coordinates":[[[-87.044131,45.9014448],[-87.042155,45.9014628],[-87.0418713,45.9010692],[-87.0417463,45.9007923],[-87.0416848,45.9007574],[-87.041606,45.9007634],[-87.0415532,45.9008177],[-87.0415244,45.9012712],[-87.0414181,45.9015146],[-87.0410083,45.9020162],[-87.0406414,45.9023151],[-87.0406515,45.9023669],[-87.0409548,45.9027079],[-87.0406779,45.9026859],[-87.0398909,45.9024261],[-87.0392376,45.9023391],[-87.0389116,45.90225],[-87.0387325,45.9021665],[-87.038619,45.9019968],[-87.038734,45.9017856],[-87.0388026,45.9017457],[-87.0392259,45.9016574],[-87.0401148,45.9016573],[-87.0402041,45.9016139],[-87.0401754,45.899956],[-87.0402331,45.8997135],[-87.0401686,45.8995537],[-87.0402615,45.8994706],[-87.0404417,45.899452],[-87.0406398,45.8993475],[-87.0408237,45.8993351],[-87.0410057,45.8994819],[-87.0411182,45.8995309],[-87.0412598,45.8995453],[-87.0414768,45.8995114],[-87.0418599,45.899279],[-87.0419712,45.8991743],[-87.0422169,45.8991058],[-87.0423593,45.8990023],[-87.0424147,45.8989073],[-87.0424254,45.8991249],[-87.0424909,45.89923],[-87.0427308,45.8993555],[-87.0429534,45.8993923],[-87.0429709,45.8998626],[-87.0430743,45.9000764],[-87.0432288,45.9001705],[-87.0431548,45.900561],[-87.0431885,45.9006782],[-87.0433228,45.900779],[-87.0433464,45.900903],[-87.0434772,45.9010346],[-87.0438228,45.9011674],[-87.044131,45.9014448]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.355","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!rows.some(y=>x.id===y.id))rows.push(x);
})();

/* v23.1.356: Chocolay Township paddle-in platforms; no day-use parking route. */
(function(){
  const rows=window.CAMPING_AREA_OUTLINES;
  if(!Array.isArray(rows))return;
  const x={"id":"mi-marquette-chocolay-river-access-paddle-in-platforms","name":"Chocolay River Access Park — Paddle-in Tent Platforms","stateCode":"MI","county":"Marquette","category":"State / Local Areas · Designated paddle-in camping","campingLayer":"boat-backpack","opportunityKind":"township-water-trail-designated-platform-planning-guide","status":"available","sourceName":"Chocolay adopted recreation plan and Ordinance 72, township parcel/location and Hiawatha Water Trail","sourceUrl":"https://chocolay.gov/wp-content/uploads/2024/12/2025-Rec-Plan-adopted-12.17.24.pdf#page=34","rulesSourceUrl":"https://chocolay.gov/wp-content/uploads/2025/07/Ordinance-72-Township-Properties.pdf#page=2","boundarySourceUrl":"https://services9.arcgis.com/6EuFgO4fLTqfNOhu/ArcGIS/rest/services/MarquetteParcelData/FeatureServer/2","sourceUrls":["https://chocolay.gov/wp-content/uploads/2024/12/2025-Rec-Plan-adopted-12.17.24.pdf#page=34","https://chocolay.gov/wp-content/uploads/2025/07/Ordinance-72-Township-Properties.pdf#page=2","https://hiawathawatertrail.org/campsites.html","https://services9.arcgis.com/6EuFgO4fLTqfNOhu/ArcGIS/rest/services/MarquetteParcelData/FeatureServer/2","https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=-87.3550,46.4937,-87.3470,46.5000&bboxSR=4326&imageSR=4326&f=image"],"boundaryRepresents":"Ground-side orientation subset inside the mapped River Access Park parcel at 137 West Main Street, not the precise two platforms, shoreline, water route, boat ramp, adjacent private homes or general park grounds.","exactCampingBoundary":false,"officialCampingLegality":"Chocolay Township identifies two designated raised platforms for water-trail users. Township property camping is otherwise prohibited. Camp only on the signed platforms under the Township’s overnight authorization; check current permission and posting before departure.","caution":"Paddle-in tent platforms only. Does not authorize camping in a car/RV, at the boat launch or in the general park. The Chocolay River mouth can be very shallow; no guarantee of passage or a safe launch/landing.","recommendedUse":"context-only","rulesSummary":"Two raised tent platforms in the park formerly called Chocolay Marina. Advance availability, hours and fee not verified; confirm current rules with Chocolay Township.","rulesDetails":["The boardwalk was removed in 2023. Do not assume it reopened or plan to land or traverse there without checking current conditions.","Not the separate commercial Chocolay River RV campground."],"geojson":{"type":"FeatureCollection","features":[{"type":"Feature","properties":{"label":"Township park orientation; use designated platforms only"},"geometry":{"type":"Polygon","coordinates":[[[-87.3513533,46.49637],[-87.3512467,46.49647],[-87.3510133,46.49645],[-87.3509667,46.4963433],[-87.3510067,46.4962167],[-87.3511533,46.4961433],[-87.3513333,46.4962433],[-87.3513533,46.49637]]]}}]},"lastChecked":"2026-12-18","dataCorrectionVersion":"v23.1.356","dataCorrectionFile":"data/area-outlines-v23.1.124.js"};
  if(!rows.some(y=>x.id===y.id))rows.push(x);
})();

// New York official primitive camping rule-area contexts, v23.1.773.
(function(){const a=window.CAMPING_AREA_OUTLINES=window.CAMPING_AREA_OUTLINES||[];const rows=[{"id":"ny-area-1926","name":"East Osceola State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='East Osceola State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/east-osceola-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1958","name":"East Branch Fish Creek State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='East Branch Fish Creek State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/east-branch-fish-creek-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1085","name":"R. Milton Hick Memorial State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='R. Milton Hick Memorial State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/r-milton-hick-memorial-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2461","name":"Fire-Fall State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Fire-Fall State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/fire-fall-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-17","name":"Honey Hill State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Honey Hill State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/honey-hill-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-4525","name":"Daniels Road State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Daniels Road State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/daniels-road-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1471","name":"Crary Mills State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Crary Mills State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/crary-mills-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2052","name":"Fort Jackson State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Fort Jackson State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/fort-jackson-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1877","name":"Catherineville State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Catherineville State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/catherineville-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-843","name":"Eldridge Swamp State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Eldridge Swamp State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/eldridge-swamp-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1543","name":"Middle Grove State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Middle Grove State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/middle-grove-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2620","name":"Plainfield State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Plainfield State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/plainfield-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1237","name":"Stone Barn State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Stone Barn State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/stone-barn-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-235","name":"Mallet Pond State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Mallet Pond State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/mallet-pond-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1038","name":"Bear Swamp State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Bear Swamp State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/bear-swamp-state-forest-otsego","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2856","name":"Trout River State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Trout River State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/trout-river-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-808","name":"Petersburg State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Petersburg State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/petersburg-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2019","name":"Blenheim Hill State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Blenheim Hill State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/blenheim-hill-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-529","name":"Elkdale State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Elkdale State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/elkdale-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1628","name":"Taconic Ridge State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Taconic Ridge State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/taconic-ridge-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2218","name":"Flat Rock State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Flat Rock State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/flat-rock-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1364","name":"Dunkin'S Reserve State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Dunkin''S Reserve State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/dunkins-reserve-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2369","name":"Pochuck Mountain State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Pochuck Mountain State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/pochuck-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2607","name":"Berlin State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Berlin State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/berlin-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1830","name":"Daketown State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Daketown State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/daketown-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1791","name":"South Hill State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='South Hill State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/south-hill-state-forest-chenango-county","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2316","name":"Sears Pond State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Sears Pond State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/sears-pond-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2478","name":"Cotton Hill State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Cotton Hill State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/cotton-hill-state-forest-and-dutch-settlement-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1794","name":"Steuben Hill State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Steuben Hill State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/steuben-hill-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-75","name":"Patria State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Patria State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/patria-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2200","name":"Grant Powell State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Grant Powell State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/grant-powell-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2077","name":"West Mountain State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='West Mountain State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/west-mountain-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2721","name":"Degrasse State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Degrasse State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/degrasse-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-327","name":"Partridge Run State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Partridge Run State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures. Nearby Partridge Run WMA prohibits camping; this applies only to the state forest.","rulesDetails":["https://dec.ny.gov/places/partridge-run-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-656","name":"Balsam Creek State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Balsam Creek State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/balsam-creek-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-745","name":"Spring Brook State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Spring Brook State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures. Camping within 150 feet of water, road or trail is expressly prohibited.","rulesDetails":["https://dec.ny.gov/places/spring-brook-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-738","name":"Knapp Station State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Knapp Station State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/knapp-station-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2827","name":"Pinckney State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Pinckney State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/pinckney-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2279","name":"Panama State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Panama State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/panama-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2066","name":"Boutwell Hill State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Boutwell Hill State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/boutwell-hill-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-74","name":"Muller Hill State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Muller Hill State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/muller-hill-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2466","name":"Bald Mountain State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Bald Mountain State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/bald-mountain-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2748","name":"Granger State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Granger State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/granger-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1967","name":"Cobb Creek State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Cobb Creek State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/cobb-creek-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2994","name":"Huckleberry Ridge State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Huckleberry Ridge State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/huckleberry-ridge-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-4381","name":"Black Creek State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Black Creek State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/black-creek-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1555","name":"Mad River State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Mad River State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/mad-river-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2765","name":"Macomb State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Macomb State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/macomb-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1396","name":"Swancott Hill State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Swancott Hill State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/swancott-hill-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1185","name":"Point Rock State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Point Rock State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/point-rock-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-5030","name":"Shawangunk Ridge State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Shawangunk Ridge State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/shawangunk-ridge-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1875","name":"Gillies Hill State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Gillies Hill State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/gillies-hill-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2169","name":"Hiltonville State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Hiltonville State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/hiltonville-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-32","name":"Webster Hill State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Webster Hill State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/webster-hill-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-1055","name":"Cobb Brook State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Cobb Brook State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/cobb-brook-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-2133","name":"Indian Pipe State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Indian Pipe State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/indian-pipe-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"},{"id":"ny-area-633","name":"Kettlebail State Forest","stateCode":"NY","category":"State forest primitive walk-in camping area","campingLayer":"boat-backpack","opportunityKind":"official-primitive-rule-area-outline","status":"available","type":"arcgis-query","sourceName":"New York State DEC Lands and unit-specific camping rules","sourceUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","layerUrl":"https://gisservices.dec.ny.gov/arcgis/rest/services/dil/dil_land_activities/MapServer/0","where":"FACILITY='Kettlebail State Forest' AND CATEGORY='STATE FOREST' AND PUBLICUSE='Y'","outFields":"FACILITY,LANDS_UID,PUBLICUSE","outSR":4326,"boundaryRepresents":"Official DEC State Forest public-use land polygons, not designated individual campsite boundaries.","exactCampingBoundary":false,"officialCampingLegality":"Agency unit page explicitly permits primitive camping; site selection and all local restrictions apply.","caution":"Public forest context only; do not camp at the reference point or on roadside pullouts. Verify legal setbacks, inholdings, posted closures and access.","recommendedUse":"walk-in primitive camping context","rulesSummary":"DEC unit page explicitly allows primitive/backcountry camping. This is a published forest access or area reference, NOT a campsite or authorization to sleep in a parking pullout. Camp at least 150 feet from roads, trails and water, on eligible public land only. Permit for over 3 nights or groups of 10 or more; check local rules and closures.","rulesDetails":["https://dec.ny.gov/places/kettlebail-state-forest","https://dec.ny.gov/things-to-do/camping/primitive"],"lastChecked":"2026-12-24","dataCorrectionVersion":"v23.1.773"}];const seen=new Set(a.map(x=>x.id));for(const r of rows)if(!seen.has(r.id)){a.push(r);seen.add(r.id);}})();
