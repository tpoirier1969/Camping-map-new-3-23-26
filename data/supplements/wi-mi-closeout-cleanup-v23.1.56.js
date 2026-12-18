// Tod's Boondocking & Camping Maps — WI/MI/UP closeout cleanup v23.1.56
// Reconstructed compatibility file for the manifest-referenced v23.1.56 runtime corrections.
// The current package contained the v23.1.56 build notes and manifest references, but not this file.
// Scope from BUILD-NOTES-v23.1.56.txt: no new active records; four MI active records are corrected to Rustic / Primitive.
(function(){
  'use strict';
  const VERSION = 'v23.1.56';
  const FILE = 'data/supplements/wi-mi-closeout-cleanup-v23.1.56.js';
  const CORRECTIONS = {
    MI: {
      s269: 'East Lake Campsites — corrected to Rustic / Primitive from v23.1.56 WI/MI/UP closeout cleanup notes.',
      s1073: 'Swan Lake Campsites — corrected to Rustic / Primitive from v23.1.56 WI/MI/UP closeout cleanup notes.',
      s497: 'Lake Gogebic County Park — corrected to Rustic / Primitive because Modern proof was not met by available official/operator evidence.',
      s545: 'Little Girls Point County Park — corrected to Rustic / Primitive based on county rustic/vault-restroom proof.'
    }
  };
  function clean(v){return String(v == null ? '' : v).trim().toLowerCase();}
  function patchSite(site, reason){
    Object.assign(site, {
      layer: 'rustic',
      subtype: 'rustic / primitive',
      rawCategory: 'rustic / primitive',
      categoryLabel: 'Rustic / Primitive',
      layerLabel: 'Rustic / Primitive',
      facilityType: site.facilityType || 'Rustic / Primitive Campground',
      markerType: 'rustic-primitive-campground',
      showers: site.showers || 'No Modern shower/bathhouse proof in v23.1.56 closeout notes.',
      reviewSummary: reason,
      popupNote: (site.popupNote ? site.popupNote + ' ' : '') + 'v23.1.56 closeout cleanup: layer corrected to Rustic / Primitive; verify current amenities, fees, rules, and access before staying.',
      verificationStatus: site.verificationStatus || 'verified-legal-layer-corrected-v23.1.56',
      dataCorrectionFile: FILE,
      dataCorrectionVersion: VERSION,
      dataCorrectionDate: '2026-06-29'
    });
  }
  function applyAll(){
    window.CAMPING_STATE_DATA = window.CAMPING_STATE_DATA || {};
    Object.keys(CORRECTIONS).forEach(stateCode => {
      const list = window.CAMPING_STATE_DATA[stateCode];
      if(!Array.isArray(list))return;
      const rows = CORRECTIONS[stateCode];
      Object.keys(rows).forEach(id => {
        const site = list.find(s => clean(s && s.id) === clean(id));
        if(site)patchSite(site, rows[id]);
      });
    });
  }
  applyAll();
})();

// v23.1.125: Western U.P. community-reported boondocking additions.
// Tod approved a lighter community threshold for this class of site: a camping-app listing plus at least one
// firsthand overnight report can support an active Community Reported boondocking record when no official
// contradiction is found. FR 360 is included by Tod's explicit site-specific approval after Google Maps review.
(function(){
  'use strict';
  const VERSION = 'v23.1.125';
  const FILE = 'data/supplements/wi-mi-closeout-cleanup-v23.1.56.js';
  const CHECKED = '2026-08-18';
  window.CAMPING_STATE_DATA = window.CAMPING_STATE_DATA || {};
  const list = window.CAMPING_STATE_DATA.MI = Array.isArray(window.CAMPING_STATE_DATA.MI) ? window.CAMPING_STATE_DATA.MI : [];

  function norm(v){return String(v == null ? '' : v).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();}
  function add(site){
    const nameKey = norm(site.name);
    if(list.some(existing => String(existing && existing.id || '') === site.id || norm(existing && existing.name) === nameKey)) return;
    list.push(Object.assign({
      stateCode: 'MI',
      stateName: 'Michigan',
      layer: 'boondocking',
      subtype: 'boondocking / dispersed',
      siteForm: 'community-reported dispersed campsite / tight cluster',
      rawCategory: 'Boondocking / Dispersed',
      categoryLabel: 'Boondocking / Dispersed',
      layerLabel: 'Boondocking / Dispersed',
      sourceFolder: 'Western U.P. community boondocking v23.1.125',
      cost: 'Free community-reported dispersed camping; verify current permits, rules and postings.',
      costDisplay: 'Free / no developed campground fee reported. Verify current permits, rules and postings before staying.',
      costNeedsReview: true,
      showers: 'No',
      water: 'No developed potable-water service reported.',
      toilets: 'No developed toilet service reported.',
      electric: 'No',
      amenities: 'No developed services assumed. Pack in / pack out and be self-contained.',
      season: 'Seasonal road and weather conditions can limit access; verify current closures, fire restrictions and posted rules.',
      exactCampsiteLocation: false,
      verificationStatus: 'community-reported-active-v23.1.125',
      verificationDate: CHECKED,
      dataCorrectionFile: FILE,
      dataCorrectionVersion: VERSION,
      dataCorrectionDate: CHECKED
    }, site));
  }

  add({
    id: 'mi-v231125-crowned-creek-south-boundary-road-community-boondocking',
    name: 'Crowned Creek on South Boundary Road',
    lat: 46.70984841,
    lng: -89.76249555,
    owner: 'Public-land setting near the Porcupine Mountains / Ottawa National Forest area; verify current parcel and postings',
    description: 'Community Reported roadside forest boondocking near South Boundary Road. A 2026 camper report describes an overnight at a single pull-in campsite with a central fire ring, and The Dyrt lists the location as dispersed camping. This is community proof, not an official designated-campsite listing.',
    website: 'https://thedyrt.com/camping/michigan/crowned-creek-on-south-boundary-road',
    sourceName: 'The Dyrt camping-app listing plus 2026 firsthand camper overnight report',
    sourceUrl: 'https://thedyrt.com/camping/michigan/crowned-creek-on-south-boundary-road',
    officialSourceUrl: 'https://www.fs.usda.gov/r09/ottawa',
    access: 'Drive-in roadside clearing. The reported site is close to South Boundary Road; the continuation beyond it may be overgrown or rough.',
    reviewSummary: 'Community Reported — camping-app listing plus a firsthand 2026 overnight report at the same location.',
    communityEvidence: 'The Dyrt lists dispersed camping at this coordinate; a July 2026 camper reported staying at the single pull-in site and described the fire ring and access.',
    officialContradictionCheck: 'No site-specific official no-camping or closure contradiction was found in the checked Ottawa National Forest public web materials. Posted signs and current forest/state rules control on the ground.',
    coordinateConfidence: 'High for the community-reported site locator; not an official agency campsite coordinate.',
    locationPrecision: 'The Dyrt community campsite pin at the described South Boundary Road pull-in; not official agency precision.',
    userFacingCaution: 'Community Reported. Verify current ownership, posted restrictions, fire rules and road conditions before staying.'
  });

  add({
    id: 'mi-v231125-ontonagon-river-dispersed-community-boondocking',
    name: 'Ontonagon River Dispersed',
    lat: 46.6988451,
    lng: -89.1578341,
    owner: 'Public-land setting in the western U.P.; verify current parcel and posted restrictions',
    description: 'Community Reported dispersed camping near the Ontonagon River corridor. The Dyrt identifies the location as drive-in dispersed camping, and a July 2026 camper reported staying here, with one spot near the highway and two additional spots farther down the trail.',
    website: 'https://thedyrt.com/camping/michigan/ontonagon-river-dispersed',
    sourceName: 'The Dyrt camping-app listing plus July 2026 firsthand camper overnight report',
    sourceUrl: 'https://thedyrt.com/camping/michigan/ontonagon-river-dispersed',
    officialSourceUrl: 'https://www.fs.usda.gov/r09/ottawa/recreation/ontonagon-ranger-district',
    access: 'Drive-in primitive access. Community report describes one spot near the highway and two more farther down the trail.',
    reviewSummary: 'Community Reported — camping-app listing plus a firsthand July 2026 overnight report at the same site.',
    communityEvidence: 'The Dyrt lists this as dispersed camping at 46.6988451, -89.1578341; a July 2026 camper reported an overnight stay and described three usable camping spots.',
    officialContradictionCheck: 'No site-specific official no-camping or closure contradiction was found in the checked Ottawa National Forest / Ontonagon Ranger District public web materials. Posted restrictions control on site.',
    coordinateConfidence: 'High for the camping-app/community site locator; not an official agency campsite coordinate.',
    locationPrecision: 'The Dyrt community campsite coordinate; represents the small described dispersed-site cluster.',
    userFacingCaution: 'Community Reported. No amenities. Verify current public-land status, postings, fire restrictions and access before staying.'
  });

  add({
  "id": "mi-v231125-lake-perrault-community-boondocking",
  "name": "Lake Perrault Dispersed Camping",
  "lat": 47.02924716,
  "lng": -88.73128049,
  "county": "Houghton",
  "owner": "Michigan DNR state forest surface parcel 138968",
  "description": "Free community-reported dispersed camping on mapped state forest land near the east shore of Lake Perrault. Multiple independent overnight reports describe primitive clearings. This is not a modern campground and no individual site is implied.",
  "website": "https://thedyrt.com/camping/michigan/lake-perrault",
  "sourceName": "Michigan DNR land ownership and forestry review; multiple firsthand camper reports",
  "sourceUrl": "https://www2.dnr.state.mi.us/PUBLICATIONS/pdfs/ForestsLandWater/Cmpt_Reviews/Baraga/2027/bar031_comp_info.pdf#page=2",
  "officialSourceUrl": "https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/4/138968",
  "sourceUrls": [
    "https://www2.dnr.state.mi.us/PUBLICATIONS/pdfs/ForestsLandWater/Cmpt_Reviews/Baraga/2027/bar031_comp_info.pdf#page=2",
    "https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/4/138968",
    "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack",
    "https://thedyrt.com/camping/michigan/lake-perrault"
  ],
  "access": "Turn off M-26 and use the existing unpaved access only where legally open and posted; potholes, space and conditions vary. Do not assume RV or winter access.",
  "reviewSummary": "Mapped state ownership and multiple firsthand stays corroborate this dispersed camping area. No utilities, reservations or individually confirmed tent pads.",
  "communityEvidence": "Independent camper accounts at the same locator describe overnight stays, primitive clearings and road conditions. Avoid assuming every clearing is eligible.",
  "officialContradictionCheck": "The DNR maps the camping group on active state surface parcel 138968 and its current review identifies the Lake Perrault parcel. No nearby state forest campground, park or mapped trail closure in the query envelope. Follow on-site postings and required registration.",
  "coordinateConfidence": "Existing community campsite cluster coordinate, corroborated by municipal geography, state ownership, aerial and multiple stays. It is not an individual pad or an agency-designated facility.",
  "locationPrecision": "Existing approximate camping-area guide with published first-hand overnight accounts.",
  "userFacingCaution": "No services. Do not camp on the roadside, at a launch or in sensitive wet areas. Post the free DNR registration, obey all signs, and bring drinking water and sanitation.",
  "costIsFree": true,
  "cost": "Free dispersed camping; registration required.",
  "costDisplay": "Free dispersed camping; post the DNR registration.",
  "dataCorrectionVersion": "v23.1.266",
  "dataCorrectionDate": "2026-12-18"
  });

  add({
    id: 'mi-v231125-fr360-marenisco-community-boondocking',
    name: 'FR 360 Boondocking — Marenisco',
    lat: 46.66874,
    lng: -89.61162,
    owner: 'Ottawa National Forest area / public-land setting; verify exact parcel and current postings',
    description: 'Community-reported primitive clearings along Forest Road 360 near Marenisco. A public boondocking guide identifies several small clearings with informal fire rings at this coordinate. Tod reviewed the location in Google Maps and explicitly approved it for the active boondocking layer. This is not presented as an official designated campground.',
    website: 'https://boondockinglocations.com/the-michigan-up-boondocking/',
    sourceName: 'Boondocking Locations community guide plus Tod Google Maps visual review and explicit approval',
    sourceUrl: 'https://boondockinglocations.com/the-michigan-up-boondocking/',
    officialSourceUrl: 'https://www.fs.usda.gov/r09/ottawa',
    access: 'Unpaved Forest Road 360. Community guide recommends higher clearance in wet conditions and describes small sites suitable for tents or compact campers.',
    reviewSummary: 'Community Reported / Tod-approved — guide-described primitive clearings at FR 360, visually reviewed in Google Maps before addition.',
    communityEvidence: 'Boondocking Locations identifies FR 360 at 46.66874, -89.61162 as primitive boondocking with small clearings and informal fire rings. Tod independently reviewed the location in Google Maps and directed that it be added.',
    officialContradictionCheck: 'No site-specific official no-camping or closure contradiction was found in the checked Ottawa National Forest public web materials. Current MVUM access, forest orders and posted restrictions control.',
    coordinateConfidence: 'Medium-high community locator with project-owner visual confirmation; not an official agency campsite coordinate.',
    locationPrecision: 'Community guide coordinate for the FR 360 clearing area, visually reviewed by Tod; not an individual pad or official campsite point.',
    userFacingCaution: 'Community Reported / user-approved. Verify MVUM road status, current postings, fire restrictions and ground conditions before staying.'
  });
})();

/* v23.1.267: Western U.P. DNR campground availability and coordinate corrections. */
(function(){
  'use strict';
  const rows = window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if (!Array.isArray(rows)) return;
  const porkies = 'https://www.michigan.gov/recsearch/parks/porkies';
  const gogebic = 'https://www.michigan.gov/recsearch/parks/lakegogebic';
  const rates = 'https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates';
  const patches = {
    s1030: {
      name: 'Union Bay Modern Campground — Closed for 2027',
      lat: 46.82381, lng: -89.64095, layer: 'info', subtype: 'temporary campground closure',
      categoryLabel: 'Info / Reference', layerLabel: 'Info / Reference', rawCategory: 'Info / Reference',
      siteForm: 'temporarily closed campground reference',
      description: 'Michigan DNR has closed this modern campground, both yurts and the Tiny Quill House for the 2027 season for electrical and campsite upgrades.',
      website: porkies, sourceUrl: porkies, sourceName: 'Michigan DNR — park closure notice and campground map',
      access: 'No camping or lodging here in 2027. Check Presque Isle Rustic or the park’s designated backcountry options instead.',
      cost: 'Not available in 2027.', costDisplay: 'Closed for the 2027 season.', costSourceUrl: porkies, costSourceName: 'Michigan DNR closure notice',
      showers: 'Campground closed for the 2027 season.', amenities: 'Do not plan on campground services during construction.',
      season: 'Closed for 2027; confirm reopening with Michigan DNR before planning a later stay.',
      reviewSummary: 'Temporary closure information, not an overnight option.',
      locationPrecision: 'Representative campground area aligned with DNR site plan and aerial, not an individual campsite.',
      coordinateConfidence: 'High for the campground area; representative, not a surveyed campsite.',
      exactCampsiteLocation: false, verificationStatus: 'verified-temporary-dnr-closure-2027'
    },
    s748: {
      description: 'Michigan DNR’s 50-site rustic campground at the west end of Porcupine Mountains Wilderness State Park. No modern restrooms. This is separate from Union Bay Modern Campground.',
      website: porkies, sourceUrl: porkies, access: 'Use County Road 519 from US-2 near Wakefield when the park’s South Boundary Road is closed to vehicles. Confirm campground access for your travel dates.',
      season: 'Michigan DNR lists May 15–November 29 for 2027; seasonal road access and reservations can differ.',
      cost: '$20/night (2027 DNR schedule)', costDisplay: '$20/night in the 2027 DNR schedule; Michigan Recreation Passport required for vehicles.',
      costSourceUrl: rates, costSourceName: 'Michigan DNR 2027 camping rates and operating dates',
      showers: 'No', amenities: 'Rustic sites and vault toilets; no modern restrooms.',
      trailheads: 'Presque Isle River and Lake Superior shore trails.',
      reviewSummary: 'Designated paid rustic camping; not dispersed or an alternative with modern hookups.',
      costNeedsReview: false, verificationStatus: 'verified-dnr-rustic-2027'
    },
    s498: {
      name: 'Lake Gogebic State Park Campground — Check 2027 Closure',
      description: 'Michigan DNR closed the modern loop October 13, 2026 through June 7, 2027 for removal of ash borer–infested trees. The park separately lists a semi-modern loop; confirm its dates and bookable sites before going.',
      website: gogebic, sourceUrl: gogebic, sourceName: 'Michigan DNR campground and closure listing',
      access: 'Campground office on M-64; marker represents the state campground as a whole, not the site of a specific loop.',
      season: 'Modern loop closed through June 7, 2027. Confirm current availability and reopening with DNR.',
      reviewSummary: 'State park, not the separate Lake Gogebic County Park. The dated closure notice applies to the modern campground.',
      locationPrecision: 'DNR campground office serves as the representative campground locator; not a campsite coordinate.',
      exactCampsiteLocation: false, verificationStatus: 'verified-dnr-campground-office-and-2027-closure'
    }
  };
  for (const [id, fields] of Object.entries(patches)) {
    const row = rows.find(x => x.id === id);
    if (row) Object.assign(row, fields, {verificationDate:'2026-12-18', dataCorrectionVersion:'v23.1.267', dataCorrectionDate:'2026-12-18'});
  }
  const duplicate = rows.findIndex(x => x.id === 's1041');
  if (duplicate >= 0) rows.splice(duplicate, 1); // In-lake legacy proxy; disposition in the audit tracker.
})();

/* v23.1.268: campground areas omitted from the Porcupine Mountains roster. */
(function(){
  'use strict';
  const list = window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if (!Array.isArray(list)) return;
  const park = 'https://www.michigan.gov/recsearch/parks/porkies';
  const map = 'https://www2.dnr.state.mi.us/ftp/forestry/tsreports/Maps/RASNorth/Porkiesavenzadecimaldegrees.pdf';
  const rates = 'https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates';
  const shared = {
    stateCode:'MI', stateName:'Michigan', layer:'rustic', subtype:'rustic campground',
    rawCategory:'rustic campground', categoryLabel:'Rustic / Primitive', layerLabel:'Rustic / Primitive',
    owner:'Michigan DNR — Porcupine Mountains Wilderness State Park', website:park, sourceUrl:park,
    sourceName:'Michigan DNR — official campground listing and georeferenced park map', showers:'No',
    sourceFolder:'State park rustic campgrounds', costSourceName:'Michigan DNR 2027 rates and dates',
    costSourceUrl:rates, costCheckedDate:'2026-12-18', costCheckedYear:2026, costNeedsReview:false,
    exactCampsiteLocation:false, locationPrecision:'Representative campground area; not an individual campsite.',
    coordinateConfidence:'High for campground area: georeferenced DNR map checked against mapped campground grounds.',
    verificationStatus:'verified-dnr-campground-and-mapped-area', verificationDate:'2026-12-18',
    dataCorrectionVersion:'v23.1.268', dataCorrectionDate:'2026-12-18'
  };
  const entries = [
    {
      id:'mi-v231268-porkies-white-pine-rustic-outpost',
      name:'White Pine Rustic Outpost Camp — Porcupine Mountains',
      lat:46.74264, lng:-89.72703,
      description:'Eight paid rustic campsites near the historic White Pine Extension Mine. Separate from Lost Creek and Union River outposts.',
      siteForm:'designated rustic campground', sourceUrls:[park,map,'https://www.openstreetmap.org/way/1262243262'],
      access:'South Boundary Road access; check seasonal gates and road conditions. Sites suit tents, vans and compact campers. In-person check-in required; the online receipt is not your permit.',
      amenities:'Vault toilet; no running water. Get water at visitor center or park headquarters.',
      cost:'$20/night (2027 DNR schedule)', costDisplay:'$20/night in the 2027 DNR schedule; vehicles need a Michigan Recreation Passport.',
      season:'May 15–October 31 in DNR’s 2027 schedule. Confirm road access and reservations.',
      reviewSummary:'A small paid rustic option for tents and compact rigs, not boondocking.'
    },
    {
      id:'mi-v231268-porkies-union-bay-rustic-group',
      name:'Porcupine Mountains Rustic Group Camp — Union Bay',
      lat:46.81851, lng:-89.61268,
      description:'Two adjacent reserved rustic group sites near the sandy Union Bay shoreline. Up to 24 people per site. Youth and civic groups are the primary users; other groups can rent the sites if available.',
      siteForm:'designated group campground', sourceUrls:[park,map,'https://www.openstreetmap.org/way/1262180668'],
      access:'Access from M-107 near the state park visitor center. Reserve and confirm group eligibility through the park; not an overflow campground or individual campsite.',
      amenities:'Vault toilets, fire pits and trash receptacles.',
      cost:'$20 per group of 6 (2027 DNR rate table)', costDisplay:'2027 DNR table: $20 per group of 6. Confirm the total for your group with the park.',
      season:'General 2027 group-camp schedule May 15–October 30. The park lists a separately managed winter camping option; confirm dates and check-in directly.',
      reviewSummary:'Paid group camping. Independent of the Union Bay Modern Campground’s 2027 closure; confirm group availability before traveling.'
    }
  ];
  for (const candidate of entries) {
    if (!list.some(row => row.id === candidate.id)) list.push(Object.assign({},shared,candidate));
  }
})();

/* v23.1.269: confirm Bond Falls camping and add Wakefield’s municipal campground. */
(function(){
  'use strict';
  const list = window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if (!Array.isArray(list)) return;
  const uppco = 'https://www.uppco.com/news-releases/discover-uppcos-hidden-gems-three-free-waterfront-campgrounds/';
  const brochure = 'https://www.uppco.com/wp-content/uploads/Bond-Falls-brochure_web.pdf';
  const city = 'https://cityofwakefieldmi.gov/play/';
  const checked = {verificationDate:'2026-12-18', dataCorrectionVersion:'v23.1.269', dataCorrectionDate:'2026-12-18'};
  for (const [id, east] of [['s1090',false],['s1091',true]]) {
    const row = list.find(x => x.id === id);
    if (!row) continue;
    const label = east ? 'Boondocking / Dispersed' : 'Rustic / Primitive';
    Object.assign(row, {
      owner:'Upper Peninsula Power Company — public utility recreation campground',
      layer:east ? 'boondocking' : 'rustic',
      subtype:east ? 'designated dispersed campsites' : 'rustic campground',
      rawCategory:label, categoryLabel:label, layerLabel:label, sourceFolder:'UPPCO public recreation campgrounds', trailheads:'Use the operator’s map for the adjacent boat access and separate waterfall day-use area.', siteForm:east ? 'operator-designated dispersed campsites' : 'designated rustic campground',
      description:east ? 'Free, scattered designated sites on the east side of Bond Falls Flowage. The utility operates this campground for public recreation; this is not unrestricted dispersed camping.' : 'Free, designated drive-in rustic camping in the traditional west-side campground at Bond Falls Flowage.',
      website:uppco, sourceUrl:uppco, sourceName:'Upper Peninsula Power Company — current campground announcement',
      sourceUrls:[uppco,brochure,'https://www.michigan.gov/recsearch/parks/bondfalls'],
      access:east ? 'Use the operator’s east-side map and only signed E sites. Access varies by site; do not assume every spot accepts a tow rig. Register with the park manager.' : 'Use the operator’s west-side directions and the designated W sites. Register with the park manager.',
      amenities:'Basic rustic services; fire rings, picnic tables and vault toilets. No hookups or showers. Check water and access for the specific site.',
      showers:'No', costIsFree:true, cost:'Free; register for a permit.', costDisplay:'Free; register for a permit. UPPCO’s current published limit is 14 nights per year.',
      costSourceName:'Upper Peninsula Power Company', costSourceUrl:uppco,
      costCheckedDate:'2026-12-18', costCheckedYear:2026, costNeedsReview:false,
      season:'Operator’s latest published season: May 10–October 15. Confirm opening and gate status before travel.',
      reviewSummary:east ? 'Scattered rustic camping in designated spots, not open camping throughout the flowage.' : 'Traditional free rustic campground, not the state waterfall day-use area.',
      locationPrecision:'Representative campground-area pin matching the operator’s component map/directions.', exactCampsiteLocation:false,
      coordinateConfidence:'High for area, verified against the operator’s linked locator for this side of the flowage.',
      verificationStatus:'verified-current-operator-free-camping', ...checked
    });
  }
  const id='mi-v231269-eddy-park-sunday-lake-campground';
  if (!list.some(x=>x.id===id)) list.push({
    id, name:'Eddy Park Campground — Sunday Lake', lat:46.48398, lng:-89.94528,
    stateCode:'MI', stateName:'Michigan', layer:'modern', subtype:'modern campground',
    categoryLabel:'Modern Campgrounds', layerLabel:'Modern Campgrounds', rawCategory:'modern campground',
    siteForm:'designated municipal campground', owner:'City of Wakefield',
    website:city, sourceUrl:city, sourceName:'City of Wakefield — Eddy Park campground',
    sourceUrls:[city,'https://cityofwakefieldmi.gov/wp-content/uploads/2025/01/Recreation-Plan-Approved.pdf#page=35','https://www.openstreetmap.org/way/1262257659'],
    description:'Paid city campground on Sunday Lake in Wakefield; RV full hookups and tent camping. Separate from the adjacent beach and day-use park.',
    access:'From Eddy Park Road, use the signed campground west of the swimming beach. Reserve through the city.',
    amenities:'Full hookups on RV sites, plus showers and restrooms. Walk to the municipal beach.', showers:'Yes',
    cost:'Paid; confirm current city rates.', costDisplay:'Paid municipal campground. Use the city’s campground rates link for current prices.',
    costNeedsReview:true, costSourceName:'City of Wakefield campground rates', costSourceUrl:city,
    season:'Seasonal operation; dates depend on weather and the current city schedule.',
    locationPrecision:'Representative developed campground area, not the adjacent launch or beach.',
    coordinateConfidence:'City property plan and mapped site boundary match visible developed pads.',
    exactCampsiteLocation:false, verificationStatus:'verified-municipal-campground-and-site-area', ...checked
  });
})();

/* v23.1.270: correct the two legacy Sylvania pins and distinguish Bobcat Lake. */
(function(){
  'use strict';
  const list = window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if (!Array.isArray(list)) return;
  const sylvania = 'https://www.recreation.gov/camping/campgrounds/234526';
  const bobcat = 'https://www.recreation.gov/camping/campsites/44987';
  const fisher1 = 'https://www.recreation.gov/camping/campsites/44845';
  const fisher2 = 'https://www.recreation.gov/camping/campsites/44309';
  const drive = 'https://www.fs.usda.gov/r09/ottawa/recreation/bobcat-lake-campground';
  const backcountry = {
    layer:'boat-backpack', subtype:'designated wilderness tent campsite', siteForm:'designated wilderness campsite',
    rawCategory:'Boat / Backpack', categoryLabel:'Boat / Backpack', layerLabel:'Boat / Backpack',
    owner:'U.S. Forest Service — Ottawa National Forest', sourceFolder:'Sylvania Wilderness',
    access:'Tent camping only; no vehicles at the sites. Use the official Sylvania map for paddle/portage or any designated foot approach. Reserve the named site and follow wilderness rules.',
    amenities:'Primitive tent site. Bring or treat water and follow Sylvania waste and fire rules.', showers:'No',
    trailheads:'Use the official Sylvania map. The public Clark and Crooked Lake landings are not campsites.',
    season:'Check Recreation.gov for reservable dates and the Forest Service for current winter and access conditions.',
    cost:'$15 per night wilderness permit.', costDisplay:'$15 per night wilderness permit; check the booking page for any separate transaction fees.',
    costSourceName:'Recreation.gov — Sylvania Wilderness', costSourceUrl:sylvania, costNeedsReview:false, costCheckedDate:'2026-12-18', costCheckedYear:2026,
    verificationStatus:'verified-designated-wilderness-campsite'
  };
  const props = {
    s117: {...backcountry, name:'Bobcat Wilderness Campsite — High Lake (Sylvania)', lat:46.23568918, lng:-89.27846369,
      description:'One designated tent campsite on High Lake in Sylvania Wilderness, up to six people. The booking site’s group label is not a larger campground. This is not the drive-in Bobcat Lake Campground near Marenisco.',
      website:bobcat, sourceUrl:bobcat, sourceName:'Recreation.gov — Bobcat site 44987', sourceUrls:[bobcat, sylvania],
      locationPrecision:'Official Recreation.gov campsite coordinates for Bobcat 44987.', exactCampsiteLocation:true,
      coordinateConfidence:'High — coordinates from the official campsite catalog.',
      reviewSummary:'No vehicle access. Named backcountry site, not a municipal or drive-up campground.'},
    s296: {...backcountry, name:'Fisher 1 & 2 Wilderness Campsites — Crooked Lake (Sylvania)', lat:46.21769338, lng:-89.2818288,
      description:'Two separately bookable wilderness tent sites on Crooked Lake, Fisher 1 and Fisher 2. Both are within Sylvania; no Pictured Rocks fee or permit applies.',
      website:sylvania, sourceUrl:sylvania, sourceName:'Recreation.gov — Fisher 1 and Fisher 2', sourceUrls:[fisher1,fisher2, sylvania],
      locationPrecision:'Representative two-site reference placed at the official Fisher 2 coordinates, not a point for Fisher 1.', exactCampsiteLocation:false,
      coordinateConfidence:'High — official Fisher 2 position is the reference for the neighboring pair.',
      reviewSummary:'Pick and reserve the specific site using the source. This is not another developed campground.'},
    s118: {description:'Developed, paid 11-site Forest Service drive-in campground on Bobcat Lake near Marenisco. Not the Bobcat wilderness tent site on High Lake.',
      website:drive, sourceUrl:drive, sourceName:'Ottawa National Forest campground page', sourceUrls:[drive,'https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/5086502'],
      access:'Drive in on Forest Road 8500 from M-64. Check road conditions and campground status before towing.',
      amenities:'Gravel parking spurs and vault toilets. Water and garbage services vary seasonally.', showers:'No',
      season:'Full services are seasonal. Fall 2026 reduced services began October 15; access ends when snow prevents it or January 1, whichever comes first.',
      cost:'$22/night when full services are provided.', costDisplay:'Full-service single sites $22/night. Check posted fee in reduced-service periods.',
      costSourceName:'Ottawa National Forest campground page', costSourceUrl:drive, costCheckedYear:2026, costCheckedDate:'2026-12-18', costNeedsReview:false,
      reviewSummary:'Vehicle-accessible Forest Service campground, not unrestricted dispersed camping.',
      verificationStatus:'verified-operator-paid-drive-in-campground'}
  };
  for (const [id, fields] of Object.entries(props)) {
    const row=list.find(x=>x.id===id);
    if (row) Object.assign(row, fields, {verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.270',dataCorrectionDate:'2026-12-18'});
  }
})();

/* v23.1.271: East Bluff campground and a targeted Keweenaw Point access warning. */
(function(){
  'use strict';
  const list = window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if (!Array.isArray(list)) return;
  const operator='https://eastbluffbikepark.com/east-bluff';
  const notice='https://www.michigan.gov/dnr/about/newsroom/releases/2026/11/06/dnr-tnc-protect-public-access';
  const boundary='https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsE-H/Fort_Wilkins_KeweenawPointStateLands.pdf';
  const id='mi-v231271-east-bluff-bike-park-campground';
  const checked={verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.271',dataCorrectionDate:'2026-12-18'};
  if (!list.some(x=>x.id===id)) list.push({
    id, name:'East Bluff Bike Park & Campground', lat:47.45835, lng:-87.81065,
    stateCode:'MI', stateName:'Michigan', layer:'private', subtype:'private rustic campground',
    categoryLabel:'Private Campgrounds', layerLabel:'Private Campgrounds', rawCategory:'private rustic campground',
    siteForm:'developed primitive campground', owner:'East Bluff Bike Park & Campground',
    website:operator, sourceUrl:operator, sourceName:'East Bluff Bike Park & Campground — operating and access information',
    sourceUrls:[operator,'https://www.openstreetmap.org/node/13282321491','https://eastbluffbikepark.com/booking-page'],
    description:'Paid, 25-site primitive bike park campground with tent options, some sites for moderately sized RVs and separately bookable rustic cabins.',
    access:'Drive east from Copper Harbor about 1.4 miles beyond the US-41 pavement onto Mandan Road. Campground is left after the turn-in; do not use the overflow lot or closed East Bluff Road as a campsite.',
    amenities:'Privy and drinking-water supply at the campground; check site dimensions and current service details with the operator.',
    showers:'Not listed', cost:'Paid reservation; check operator for dates and rate.',
    costDisplay:'Paid campground. Use the operator’s reservation page for current site rates.', costSourceName:'East Bluff campground reservations',
    costSourceUrl:'https://eastbluffbikepark.com/booking-page', costNeedsReview:true,
    season:'Check availability and road access. Operator says winter cabin access is by ski, snowshoe or snowmobile, not a promise of winter vehicle camping.',
    reviewSummary:'Paid private campground; free trail access does not make camping free.',
    locationPrecision:'Representative mapped campground position, separate from the parking and shuttle entrance.',
    coordinateConfidence:'Operator approach, mapped campground interior and aerial clearings agree; separate from parking.',
    exactCampsiteLocation:false, verificationStatus:'verified-operator-campground-and-mapped-position', ...checked
  });
  const highRock=list.find(x=>x.id==='s391');
  if (highRock) Object.assign(highRock,{
    description:'Community-reported dispersed camping near High Rock Bay. The existing marker falls on mapped state-forest surface, not the adjacent 2026 state park acquisition. This is an approximate area locator, not a surveyed or designated campsite.',
    sourceUrl:notice, sourceName:'Michigan DNR — Keweenaw Point land transfer and camping rules',
    sourceUrls:[notice,boundary,'https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/4/47727',highRock.website].filter(Boolean),
    access:'DNR preserves access on state forest roads toward the bay. Verify the approach, route restrictions and ground conditions before driving. Do not assume trailer or winter access.',
    userFacingCaution:'Use only eligible state-forest ground and follow required registration, setbacks, fire and posted rules. The forestry parcel ends close to the shoreline marker and the nearby park parcels allow camping only at designated spots.',
    reviewSummary:'State-forest ownership corroborated; individual pads and vehicle clearance were not verified.',
    verificationStatus:'community-reported-state-forest-parcel-confirmed', season:'Check current posted restrictions, weather and road access.', trailheads:'High Rock Bay forest-road corridor; not a trailhead overnight designation.', amenities:'No developed services verified; pack out all waste.', ...checked
  });
})();

/* v23.1.272: distinguish three real state park camping areas and a forest shoreline guide. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if (!Array.isArray(list)) return;
  const park='https://www.michigan.gov/recsearch/parks/fortwilkins';
  const map='https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsE-H/fort_wilkins_map.pdf';
  const rates='https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates';
  const checked={verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.272',dataCorrectionDate:'2026-12-18'};
  const common={website:park,sourceUrl:park,sourceName:'Michigan DNR — Fort Wilkins campground listing and map',
    owner:'Michigan DNR — Fort Wilkins Historic State Park',
    coordinateConfidence:'DNR campground layout matches aerial and mapped grounds.',
    locationPrecision:'Representative campground area, not an individual numbered site.',
    exactCampsiteLocation:false,costSourceName:'Michigan DNR’s 2027 camping schedule',
    costSourceUrl:rates,costCheckedDate:'2026-12-18',costCheckedYear:2026,costNeedsReview:false,
    verificationStatus:'verified-fort-wilkins-campground-component'};
  for (const [id,name,lat,lng,way,features] of [
    ['s310','East',47.46599,-87.85858,'1159180577','Lake Fanny Hooe observation decks near the campground.'],
    ['s1009','West',47.46622,-87.87218,'1159178348','Boat launch and fishing pier west of the campground.']
  ]) {
    const row = list.find(x=>x.id===id);
    if (!row) continue;
    Object.assign(row, common, checked, {
      name:'Fort Wilkins State Park — '+name+' Modern Campground',lat,lng,
      layer:'modern',rawCategory:'Modern Campgrounds',categoryLabel:'Modern Campgrounds',layerLabel:'Modern Campgrounds',
      subtype:'modern campground',siteForm:'designated state park campground',sourceFolder:'Michigan state park campgrounds',
      sourceUrls:[park,map,'https://www.openstreetmap.org/way/'+way],
      description:'Paid '+name.toLowerCase()+' state park campground on Lake Fanny Hooe, separate from the other loop, group use and the private Lake Fanny Hooe resort.',
      access:'Drive in from US-41. Reserve the '+name+' campground and match the campsite dimensions with your rig.',
      amenities:'Electrical campsites, modern restrooms and showers during the reservable season.',showers:'Yes, during the reservable season.',
      trailheads:features, season:'May 15–October 14 in DNR’s 2027 schedule. Check reservations and closures for the specific loop.',
      cost:'$37–$42 per night in the 2027 DNR schedule.',costDisplay:'DNR lists $37 for 20/30-amp campsites and $42 for 50-amp campsites in 2027. Vehicle Recreation Passport required.',
      reviewSummary:'Paid developed overnight camping, not the historic fort office or a day-use lot.'
    });
  }
  const group=list.find(x=>x.id==='s355');
  if (group) Object.assign(group, common, checked, {
    name:'Fort Wilkins State Park — Rustic Group Use Area',lat:47.46642,lng:-87.87767,
    layer:'rustic',rawCategory:'Rustic / Primitive',categoryLabel:'Rustic / Primitive',layerLabel:'Rustic / Primitive',
    subtype:'rustic group campground',siteForm:'designated group campground',sourceFolder:'Michigan state park campgrounds',
    sourceUrls:[park,map,rates],
    description:'Four reservable rustic group sites with room for up to 100 people in total. Separate location west of the boat access, not an RV loop.',
    access:'Ask the state park about available group sites and eligibility before arrival. Not an individual overnight site.',
    amenities:'Drinking water and vault toilets.', showers:'No modern restrooms in the group area.',
    trailheads:'Separate from the boat launch and West Modern Campground.',
    season:'Listed year-round in the 2027 schedule; confirm group availability and winter access with the park.',
    cost:'$20 per group of six in the 2027 schedule.',costDisplay:'DNR lists $20 per group of six in 2027; confirm total group pricing with the park.',
    reviewSummary:'Paid rustic group camping, not a municipal campground or boat launch.'
  });
  const proxy=list.findIndex(x=>x.id==='s311');
  if (proxy>=0) list.splice(proxy,1);
  const shore=list.find(x=>x.id==='mi-boondocking-montreal-river-mouth');
  if (shore) Object.assign(shore,checked,{
    description:'Approximate hike-in or paddle-in dispersed camping guide near the Montreal River mouth. The existing coordinate is on mapped state-forest surface; no individual pad or road approach is verified.',
    sourceName:'Michigan DNR — 2026 Keweenaw Point map and state surface parcel; shoreline camping reports',
    sourceUrl:'https://services3.arcgis.com/Jdnp1TjADvSDxMAX/arcgis/rest/services/DNRLOTSParcelsOPENDATA/FeatureServer/4/142017',
    sourceUrls:['https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsE-H/Fort_Wilkins_KeweenawPointStateLands.pdf','https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/backpack','https://copperharbor.org/kayaking-canoeing/'],
    access:'Hike or paddle only; verify lawful route, shoreline landing, weather and current restrictions. Do not drive to the map point.',
    userFacingCaution:'Stay only on eligible state forest land and follow DNR registration, posting, spacing and fire rules. This is not permission to camp on every beach or at the river mouth.',
    verificationStatus:'state-forest-surface-confirmed-approach-site-specific'
  });
})();

/* v23.1.273: quiet, boat-access camping area in the Straits of Mackinac. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if (!Array.isArray(list)) return;
  const id='mi-v231273-round-island-wilderness-boat-camping-area';
  if (list.some(x=>x.id===id)) return;
  const plan='https://www.fs.usda.gov/sopa/components/reports/sopa-110910-2025-04.pdf#page=7';
  const edw='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/5085409';
  const rules='https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest';
  list.push({
    id,name:'Round Island Wilderness — Boat-In Camping Area',
    lat:45.835276,lng:-84.613046,stateCode:'MI',stateName:'Michigan',
    layer:'boat-backpack',categoryLabel:'Boat / Backpack',layerLabel:'Boat / Backpack',
    rawCategory:'Boat / Backpack',subtype:'boat-access wilderness camping area',siteForm:'agency camping-area reference',
    owner:'U.S. Forest Service — Hiawatha National Forest',sourceFolder:'Hiawatha National Forest wilderness',
    website:plan,sourceUrl:plan,sourceName:'U.S. Forest Service — Round Island camping-area and wilderness toilet records',
    officialSourceUrl:edw,sourceUrls:[edw,plan,rules,'https://mackinackayak.com/round-island'],
    description:'Free primitive camping area in Round Island Wilderness in the Straits of Mackinac. The Forest Service names Scout Camp and Northeast Sandy Beach camping areas. This marker represents the agency camping area, not an individual campsite or the lighthouse.',
    access:'Boat access only; no ferry campsite service, dock, assured landing, or safe launch route represented. The Straits carry commercial and ferry traffic and are exposed to changing wind and waves. Check your route and landing conditions before traveling.',
    amenities:'No developed utilities or drinking water. The Forest Service’s privy replacement proposal does not verify current facilities. Pack out all trash.',
    cost:'No fee in the Forest Service camping-area inventory.',costIsFree:true,
    costDisplay:'Free primitive camping area in the Forest Service inventory. Verify current permits and rules before travel.',
    costSourceName:'USFS Recreation Sites inventory, feature 5085409',costSourceUrl:edw,costCheckedDate:'2026-12-18',costNeedsReview:false,
    trailheads:'No vehicle or trailhead overnight access represented. Not a lighthouse camping or landing marker.',
    season:'Water and landing conditions control access; obey Forest Service orders and posted restrictions.',
    reviewSummary:'Agency-documented boat-in wilderness camping, not a drive-in campground or blanket permission to camp on the island.',
    locationPrecision:'Official camping-area point, not an individual campsite, access or boundary.',
    coordinateConfidence:'High for the agency’s named area locator; tent-pad and landing coordinates unverified.',
    exactCampsiteLocation:false,verificationStatus:'verified-usfs-camping-area-reference',
    verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.273',dataCorrectionDate:'2026-12-18'
  });
})();

/* v23.1.274: Mackinac County official camping and legacy access reconciliation. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if (!Array.isArray(list)) return;
  const search='https://www.recreation.gov/camping/poi/10070918';
  const searchGis='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/5113018';
  const north='https://www.michigan.gov/recsearch/sfcampgroundsa-m/littlebrevort';
  const table='https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table';
  const south='https://openboatlaunch.org/launch/little-brevort-lake-south-mi/';
  const checked={verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.274',dataCorrectionDate:'2026-12-18'};
  const lookup={
    s823:{
      lat:45.994052,lng:-84.516421,
      description:'Free, undeveloped Forest Service camping area along Search Bay. This pin marks the mapped camping area, not a separate pull-off, campsite, or launch.',
      owner:'U.S. Forest Service — Hiawatha National Forest',siteForm:'official dispersed camping area',
      website:search,sourceUrl:search,sourceName:'Recreation.gov and Forest Service camping-area inventory',
      sourceUrls:[search,searchGis,'https://landtrust.org/wp-content/uploads/2025/08/LesChenMap2024.pdf#page=2','https://thedyrt.com/camping/michigan/search-bay-dispersed'],
      access:'From M-134, follow single-track Forest Road 3436 to the Search Bay camping area. Check current spur access, weather and posted limits. Do not assume room for a large tow rig or a winter vehicle approach.',
      amenities:'No developed toilets, drinking water or tables. Pack in and pack out.',
      showers:'No',cost:'Free',costIsFree:true,costDisplay:'Free in the USFS inventory; check current camping and fire rules.',
      costSourceName:'Forest Service recreation inventory 5113018',costSourceUrl:searchGis,costNeedsReview:false,
      costCheckedDate:'2026-12-18',costCheckedYear:2026,
      trailheads:'Optional paddling access depends on water levels; no overnight use of a boat launch claimed.',
      season:'Forest service marks the camping area open in its current inventory. Verify applicable winter/road restrictions before travel.',
      reviewSummary:'Official free primitive camping area; multiple camper reports corroborate the shoreline cluster.',
      exactCampsiteLocation:false,locationPrecision:'Official Forest Service camping-area locator, not an individual camp pad.',
      coordinateConfidence:'High for the documented dispersed area, not an exact site or parking position.',
      verificationStatus:'verified-official-free-dispersed-area'
    },
    s541:{
      description:'DNR’s current campground on the northwest side of Little Brevort Lake: 20 first-come sites for tents and small trailers. Distinct from South’s boat access.',
      owner:'Michigan DNR',website:north,sourceUrl:north,sourceName:'Michigan DNR — campground listing and amenity table',sourceUrls:[north,table],
      access:'Drive in from Brevort via Worth and Ozark roads. Sites and approach are not plowed in winter.',
      cost:'$20/night',costDisplay:'$20/night in the current DNR table; vehicle Recreation Passport required.',
      costSourceName:'Michigan DNR state forest campground table',costSourceUrl:table,costCheckedDate:'2026-12-18',costCheckedYear:2026,costNeedsReview:false,
      amenities:'Vault toilets, hand-pump drinking water, no electric hookups; carry-in or boat launch access.',showers:'No',
      trailheads:'The 2.25-mile Switchback Ridge Pathway begins at the North campground.',
      season:'DNR lists year-round operation, but the campground and seasonal approach are unplowed.',
      reviewSummary:'Paid designated rustic campground. This is the current DNR campground listing for Little Brevort Lake.',
      verificationStatus:'verified-current-dnr-north-campground'
    },
    s542:{
      name:'Little Brevort Lake South — Boat Access / Former Campground',
      layer:'info',subtype:'former campground and boating reference',
      rawCategory:'Info / Reference',categoryLabel:'Info / Reference',layerLabel:'Info / Reference',
      siteForm:'historical campground / boating access reference',owner:'Michigan DNR',
      description:'Historical south-side campground. Current sources identify a boat access on the south shore, not an operating campground. Do not plan to camp at this marker.',
      website:south,sourceUrl:south,sourceName:'DNR campground roster and current DNR-based boating inventory',sourceUrls:[table,north,south],
      access:'Use the south access only for its listed purpose. For camping use the separate North State Forest Campground.',
      cost:'No overnight camping verified.',costDisplay:'Not an overnight listing. Vehicle entry at the boat access requires a Recreation Passport.',
      costSourceName:'Michigan DNR campground roster and regional boating reference',costSourceUrl:table,costNeedsReview:false,
      amenities:'Public boat access only verified.',showers:'No campground facilities verified.',
      trailheads:'Switchback Ridge Pathway access is described at the North campground.',
      season:'This listing does not establish any overnight season at the South access.',
      reviewSummary:'Reference only. Historical camping directories are not proof this facility reopened for camping.',
      exactCampsiteLocation:false,locationPrecision:'Historical south-side area reference; not a campsite or exact ramp position.',
      verificationStatus:'historical-campground-not-in-current-roster'
    }
  };
  for(const [id, fields] of Object.entries(lookup)){
    const s=list.find(x=>x.id===id);
    if(s) Object.assign(s,checked,fields);
  }
})();

/* v23.1.275: documented Pine River free primitive camping area. */
(function(){
  'use strict';
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  const id='mi-v231275-pine-river-primitive-campground';
  if(!Array.isArray(rows) || rows.some(s=>s.id===id)) return;
  const record='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/5087370';
  const road='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_02/MapServer/1/';
  const map='https://www.fs.usda.gov/sites/nfs/files/r09/hiawatha/publication/Hiawatha3_MVUM_e_size_Front_SaultSteMarie_20250603_signed.pdf';
  rows.push({
    id,name:'Pine River Primitive Campground — Hiawatha National Forest',
    lat:46.227797,lng:-84.875478,stateCode:'MI',stateName:'Michigan',
    layer:'boondocking',subtype:'free primitive camping area',siteForm:'agency camping area with seasonal vehicle approach',
    rawCategory:'Boondocking / Dispersed',categoryLabel:'Boondocking / Dispersed',layerLabel:'Boondocking / Dispersed',
    owner:'U.S. Forest Service — Hiawatha National Forest',sourceFolder:'Hiawatha National Forest primitive camping',
    description:'Free primitive camping area on the North Country Trail near the Pine River in Chippewa County. The map uses the Forest Service camping-area position, not a marked tent pad.',
    website:record,sourceUrl:record,sourceName:'USFS recreation site 5087370; signed Hiawatha motor-use map and current road inventory',
    sourceUrls:[record,map,road+'22316151',road+'22346170','https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_SurfaceOwnership_01/MapServer/0/60006','https://www.hammockforums.net/forum/showthread.php/140684-Grand-Island-Michigan-Backpacking-Trip-%28August-2017%29'],
    access:'Forest Road 3135 is a high-clearance campground spur off Forest Road 3137. The mapped passenger-vehicle approach on 3137 is open April 1–November 30. Follow signs, gates and current conditions; no winter drive-in or trailer clearance implied.',
    amenities:'Primitive camping. Do not rely on toilets, drinking water, hookups or cell service. Pack out all waste.',
    trailheads:'North Country Trail near the Pine River. Check current trail routing and access if hiking in.',
    season:'Seasonal vehicle approach on FR 3137, subject to closures and road conditions. No winter stay verified.',
    cost:'Free',costIsFree:true,costDisplay:'No fee in the Forest Service recreation inventory. Check current fire and occupancy orders.',
    costSourceName:'USFS recreation site 5087370',costSourceUrl:record,costCheckedDate:'2026-12-18',costCheckedYear:2026,costNeedsReview:false,
    locationPrecision:'Forest Service camping-area and approach locator, not an individually verified campsite or parking spot.',
    exactCampsiteLocation:false,coordinateConfidence:'High for named camping area; agency road, land ownership, and earlier stay matched.',
    verificationStatus:'verified-usfs-free-primitive-camping-area-and-seasonal-access',
    verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.275',dataCorrectionDate:'2026-12-18'
  });
})();

/* v23.1.276: Chippewa campground identity, access, and map corrections. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const tahq='https://www.michigan.gov/recsearch/parks/tahquamenonfalls';
  const map='https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsT-Z/tahquamenon_lower_falls_camp_map.pdf';
  const dnrRates='https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates';
  const town='https://www.drummondislandtownship.org/campground';
  const city='https://www.saultcity.com/parksrec/page/sherman-park-campground';
  const reservation='https://www.campspot.com/park/sherman-park-campground-sault-ste-marie-mi';
  const checked={verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.276',dataCorrectionDate:'2026-12-18'};
  const base={layer:'modern',subtype:'modern campground',rawCategory:'Modern Campgrounds',categoryLabel:'Modern Campgrounds',layerLabel:'Modern Campgrounds',owner:'Michigan DNR',
    website:tahq,sourceUrl:tahq,sourceName:'Michigan DNR park and campground map',sourceUrls:[tahq,map,dnrRates],
    showers:'Modern bathhouse; verify current seasonal services.', exactCampsiteLocation:false,
    locationPrecision:'Representative campground position, not an individual numbered site.',
    costSourceName:'Michigan DNR 2027 rates and operating dates',costSourceUrl:dnrRates,costCheckedYear:2026,costCheckedDate:'2026-12-18',costNeedsReview:false};
  const hemlock=list.find(x=>x.id==='s569');
  if(hemlock)Object.assign(hemlock,base,checked,{
    name:'Tahquamenon Falls State Park — Lower Falls Hemlock Campground',lat:46.60965178,lng:-85.20747582,
    description:'The wooded Hemlock loop sits about a mile from Lower Falls, separate from Portage on the river. Sites 101–188 on the DNR map.',
    access:'Drive from M-123 to the signed Lower Falls campground entrance and follow the Hemlock branch.',
    season:'Hemlock is open year-round; check reservations, weather, and any temporary closures.',
    trailheads:'Lower Falls and Clark Lake trail connections.',
    amenities:'Electric campsites and an accessible year-round toilet and shower building.',
    cost:'$43–$48 per night in the regular 2027 rate table; lower off-season rates listed.',
    costDisplay:'DNR lists $43–$48 during regular season and $38–$43 off-season in its 2027 table, according to site type. Vehicle Recreation Passport required.',
    reviewSummary:'Paid modern campground. Distinct from Portage and from the separate Rivermouth campgrounds.',
    coordinateConfidence:'DNR map identifies the distinct Hemlock loop; published visitor area locator rather than a surveyed pad.',
    sourceUrls:[tahq,map,dnrRates,'https://thedyrt.com/camping/michigan/tahquamenon-falls-2-state-park','https://northcountrytrail.org/events/locations/tahquamenon-falls-state-park-lower-falls-2/'],
    verificationStatus:'verified-dnr-hemlock-component'
  });
  const portage=list.find(x=>x.id==='s901');
  if(portage)Object.assign(portage,base,checked,{
    name:'Tahquamenon Falls State Park — Lower Falls Portage Campground',
    description:'Modern Lower Falls loop near the river, about a quarter mile from the falls. Sites 1–82 on the DNR map.',
    access:'Use the signed Portage branch in the regular season. DNR lists winter camping as hike-in only.',
    season:'The 2027 drive-in schedule is May 15–October 14. Winter hike-in is separate; check dates, services and reservations.',
    trailheads:'North Country Trail, Lower Falls, and river access.',
    amenities:'Electrical campsites and modern accessible bathhouse in season.',
    cost:'$43–$48 per night in the 2027 rate table.',
    costDisplay:'DNR lists $43–$48 according to site type in the 2027 schedule; vehicle Recreation Passport required.',
    reviewSummary:'Paid modern campground in season; winter camping is not drive-in.',
    verificationStatus:'verified-dnr-portage-component'
  });
  const drummond=list.find(x=>x.id==='s926');
  if(drummond)Object.assign(drummond,checked,{
    name:'Drummond Island Township Park Campground',lat:45.99782,lng:-83.78691,
    website:town,sourceUrl:town,sourceName:'Drummond Island Township campground and linked reservations',
    sourceUrls:[town,'https://visitdrummondisland.com/places/drummond-island-township-park-campground/','https://outdoormichigan.org/feature/12848'],
    owner:'Drummond Island Township',description:'Paid municipal campground with a mixture of electric and non-electric sites. Not the nearby marina, boat ramp or private campground.',
    access:'27405 East Township Park Road. Follow the Township Park sign off M-134. Consult the township booking map for site dimensions.',
    amenities:'Pit toilets, fresh water spigots, picnic tables and fire rings; electric only at some sites. Not full hookup.',
    showers:'Not listed.',cost:'Paid; check site price in township booking portal.',
    costDisplay:'Paid municipal campgrounds; site prices vary. Use the township reservation link.',
    costSourceUrl:town,costSourceName:'Drummond Island Township',costNeedsReview:true,
    season:'Township lists May 1–October 31; confirm reservations and ferry schedule.',
    reviewSummary:'Paid camping for tents and appropriate-size RVs; not boondocking.',
    locationPrecision:'Township campground area, not the public boat launch or an individual pad.',
    verificationStatus:'verified-township-campground'
  });
  const id='mi-v231276-sherman-park-campground';
  if(!list.some(x=>x.id===id))list.push({
    id,name:'Sherman Park Campground — Sault Ste. Marie',
    lat:46.48509,lng:-84.41961,stateCode:'MI',stateName:'Michigan',
    layer:'modern',subtype:'municipal campground',siteForm:'designated municipal campground with mixed amenities',
    rawCategory:'Modern Campgrounds',categoryLabel:'Modern Campgrounds',layerLabel:'Modern Campgrounds',
    owner:'City of Sault Ste. Marie',sourceFolder:'Municipal campgrounds',
    website:city,sourceUrl:city,sourceName:'City campground rules and current booking partner',
    sourceUrls:[city,'https://www.saultcity.com/media/6301',reservation,'https://www.openstreetmap.org/way/1227619227'],
    description:'Paid city campground on the St. Marys River. The current booking system lists full-hookup, water/sewer and rustic sites; choose the correct site type.',
    access:'Use the designated campground area at Sherman Park in the Sault. Register and pay through the city’s booking system before setting up.',
    amenities:'Amenities depend on site type; full-hookup, water/sewer-only and rustic options. Do not assume every site has utilities.',
    showers:'Check current bathhouse facilities with the operator.',
    cost:'Starting rates: $25 rustic, $35 water/sewer, $50 full-hookup.',
    costDisplay:'Booking partner lists starting rates of $25 rustic, $35 water/sewer and $50 full hookup; confirm for your dates.',
    costSourceName:'Campspot — Sherman Park Campground',costSourceUrl:reservation,costCheckedDate:'2026-12-18',costCheckedYear:2026,costNeedsReview:false,
    season:'Seasonal; confirm availability and opening dates through the city.',
    reviewSummary:'Paid municipal camping, separate from Aune-Osborn and from the Sherman Park day-use beach.',
    locationPrecision:'Representative mapped campground interior, not the city park centroid, beach or campsite.',
    coordinateConfidence:'Campground polygon and independent current booking listing identify the facility.',
    exactCampsiteLocation:false,verificationStatus:'verified-city-and-current-booking-operator',...checked
  });
})();

/* v23.1.277: Soo Locks campground and Brimley pin correction. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const checked={verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.277',dataCorrectionDate:'2026-12-18'};
  const brimley='https://www.michigan.gov/recsearch/parks/brimley';
  const info='https://saultstemarie.com/places/soo-locks-campground/';
  const guide='https://media.rvingusa.com/mobilerving/uploads/40947/soo_locks_campground_guest_guide.pdf';
  const ca=list.find(x=>x.id==='s135');
  if(ca)Object.assign(ca,checked,{
    name:'Brimley State Park — Modern Campground',lat:46.41298,lng:-84.55494,
    layer:'modern',subtype:'modern campground',rawCategory:'Modern Campgrounds',categoryLabel:'Modern Campgrounds',layerLabel:'Modern Campgrounds',
    owner:'Michigan DNR',website:brimley,sourceUrl:brimley,sourceName:'Michigan DNR campground listing and layout',
    sourceUrls:[brimley,'https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsA-D/brimley_camp_map.pdf','https://www.outdoorsy.com/rv-rental/michigan/brimley-campground'],
    description:'Paid modern campground with 237 numbered sites on Whitefish Bay. Separate from the park’s rustic group tent area and boat launch.',
    access:'Use the signed state park campground route from West 6 Mile Road. Book and check size limits by site.',
    amenities:'Electrical sites, accessible modern showers and restrooms, and a seasonal sanitation station.',
    showers:'Yes, in season.',season:'Seasonal; confirm dates and site availability with Michigan DNR.',
    reviewSummary:'Developed state park camping on Whitefish Bay, not a downtown Brimley location.',
    exactCampsiteLocation:false,locationPrecision:'Representative campground area, not a campsite number or the central day-use lot.',
    coordinateConfidence:'DNR campground layout and current visitor/campground map locations corroborate the mapped area.',
    verificationStatus:'verified-current-dnr-campground-area'
  });
  const id='mi-v231277-soo-locks-campground';
  if(!list.some(x=>x.id===id))list.push({
    id,name:'Soo Locks Campground',lat:46.49295,lng:-84.32362,stateCode:'MI',stateName:'Michigan',
    layer:'private',subtype:'private campground',categoryLabel:'Private Campgrounds',layerLabel:'Private Campgrounds',rawCategory:'private campground',
    owner:'Soo Locks Campground',siteForm:'developed campground',sourceFolder:'Chippewa campgrounds',
    website:info,sourceUrl:info,sourceName:'Sault Ste. Marie visitor bureau and campground guest guide',
    sourceUrls:[info,guide,'https://maps.campendium.com/us/sault-ste-marie-mi/camping-rv/soo-locks-campground','https://www.michigan.org/property/soo-locks-campground'],
    description:'Paid waterfront campground at 1001 East Portage Avenue in Sault Ste. Marie. Separate from Aune-Osborn, Sherman Park and the locks visitor facilities.',
    access:'Use the signed campground entrance on East Portage Avenue; check current site size and availability with the campground.',
    amenities:'Water/electric sites, restrooms, showers and dump station. Check the particular site before assuming a hookup.',
    showers:'Yes.',season:'Seasonal; verify this year’s dates with the campground.',cost:'Paid; confirm the current nightly rate.',
    costDisplay:'Paid campground; check directly for rates and reservations.',
    costSourceName:'Sault Ste. Marie visitor bureau campground listing',costSourceUrl:info,costNeedsReview:true,
    reviewSummary:'Paid waterfront campground, not boat launch or public overnight parking.',
    exactCampsiteLocation:false,locationPrecision:'Campground area at the verified street address, not an individual site.',
    coordinateConfidence:'Campground guest map and several independent published campground locators match this address.',
    verificationStatus:'verified-current-campground-and-position',...checked
  });
})();

/* v23.1.278: substantiate the existing Huron dispersed area; repair Van Riper. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const checked={verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.278',dataCorrectionDate:'2026-12-18'};
  const policy='https://www.michigan.gov/dnr/places/state-parks/guided-trips';
  const compartment='https://www2.dnr.state.mi.us/publications/pdfs/forestslandwater/Cmpt_Reviews/Baraga/2022/bar080_comp_info.pdf';
  const stays='https://thedyrt.com/camping/michigan/mouth-of-the-huron-dispersed-camping';
  const huron=list.find(x=>x.id==='s621');
  if(huron)Object.assign(huron,checked,{
    name:'Mouth of the Huron River — dispersed camping area',
    owner:'Michigan DNR public land; verify exact parcel and posted boundaries at arrival',
    website:policy,sourceUrl:policy,sourceName:'Michigan DNR dispersed camping listing and state forest compartment review',
    sourceUrls:[policy,compartment,stays,'https://northernpaddleandtrail.org/2026/07/12/7-15-northern-paddle-and-trail-july-2026-camping-trip-to-lake-superior-shoreline/'],
    description:'Free, undeveloped camping area near the Huron River mouth on Lake Superior. Michigan DNR names the area for dispersed camping, and multiple visitors report staying overnight there.',
    access:'Campers report driving in on gravel and sand; use only open public routes and obey signs. Do not assume permission to drive on the beach, public access across private parcels, or that a trailer can turn around.',
    amenities:'No hookups or reliable services; pack out all trash.',showers:'No.',trailheads:'Lake Superior shoreline and Huron River mouth.',
    season:'Verify road and sand conditions, closures and postings before relying on this area. Winter vehicle access is unverified.',
    cost:'Free dispersed camping.',costDisplay:'Free dispersed camping on eligible public land.',costSourceName:'Michigan DNR and community overnight reports',costSourceUrl:policy,
    costCheckedDate:'2026-12-18',costIsFree:true,exactCampsiteLocation:false,
    locationPrecision:'Existing representative shoreline area point, not a designated campsite or vehicle approach.',
    reviewSummary:'Dispersed camping confirmed at area level only. Parcel boundaries and current legal beach-driving limits are not asserted.',
    verificationStatus:'verified-dnr-dispersed-area; precise-parcel-and-motor-access-unverified'
  });
  const park='https://www.michigan.gov/recsearch/parks/vanriper';
  const map='https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsT-Z/VanRiperCampMap.pdf?rev=df71c9bf0bbd4fc1a3c418d78cea4a2a';
  const rates='https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates';
  const modern='https://www.outdoormichigan.org/feature/11196';
  const rustic='https://vulpecacamping.com/places/mi-van-riper-rustic/';
  const common={...checked,owner:'Michigan DNR',website:park,sourceUrl:park,sourceName:'Michigan DNR park listing, campground layout and 2027 schedule',
    access:'Enter from US-41 via the signed park road (851 County Road AKE). Michigan Recreation Passport required for vehicle entry.',
    trailheads:'Lake Michigamme.',season:'2027 reservable season: May 15–October 14. Check current DNR alerts and site availability.',
    costSourceName:'Michigan DNR 2027 camping and lodging rates',costSourceUrl:rates,costCheckedDate:'2026-12-18',costCheckedYear:2027,costNeedsReview:false,
    exactCampsiteLocation:false,locationPrecision:'Representative campground area, not a numbered site or guaranteed road waypoint.',
    verificationStatus:'verified-current-dnr-campground-area'};
  const a=list.find(x=>x.id==='s959');
  if(a)Object.assign(a,common,{
    name:'Van Riper State Park — Modern Campground',lat:46.5219,lng:-87.9906,
    layer:'modern',subtype:'modern campground',rawCategory:'Modern Campgrounds',categoryLabel:'Modern Campgrounds',layerLabel:'Modern Campgrounds',
    sourceUrls:[park,map,rates,modern],
    description:'Developed state park camping on Lake Michigamme with 143 sites in two loops, according to the current DNR listing.',
    amenities:'Electricity; some sites offer 50 amp. Modern toilets/showers and a sanitation station are available in season.',
    showers:'Yes, in season.',cost:'$34 20/30A; $39 50A (2027).',costDisplay:'2027 published nightly rates: $34 for 20/30 amp or $39 for 50 amp.',
    reviewSummary:'Paid electric campground; separate from the rustic loop and group campground.',
    coordinateConfidence:'Published campground locator is north and east of the separate rustic locator, matching the DNR diagram.'
  });
  const b=list.find(x=>x.id==='s960');
  if(b)Object.assign(b,common,{
    name:'Van Riper State Park — Peshekee River Rustic Campground',lat:46.51924,lng:-87.99308,
    layer:'rustic',subtype:'rustic campground',rawCategory:'Rustic / Primitive',categoryLabel:'Rustic / Primitive',layerLabel:'Rustic / Primitive',
    sourceUrls:[park,map,rates,rustic],
    description:'Separate non-electric camping loop southwest of the modern loops. Michigan DNR currently lists 39 sites.',
    amenities:'Vault toilets; no hookups or modern showers in the rustic loop.',
    showers:'No showers in the rustic loop.',cost:'$20/night (2027).',costDisplay:'2027 published nightly rate: $20.',
    reviewSummary:'Paid drive-in rustic loop; not the separate telephone-reserved group campground.',
    coordinateConfidence:'Campground-specific published coordinate places it southwest of modern camping, consistent with the DNR campground diagram.'
  });
})();

/* v23.1.279: correct the type of camping at Pinnacle Falls and Craig Lake. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const tags={layer:'boat-backpack',rawCategory:'Boat / Backpack',categoryLabel:'Boat / Backpack',layerLabel:'Boat / Backpack',
    verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.279',dataCorrectionDate:'2026-12-18'};
  const p='https://yellowdogwatershed.org/pinnacle-falls-preserve/';
  const p2='https://gowaterfalling.com/~gowaterf/waterfalls/pinnacle.shtml';
  const ca=list.find(x=>x.id==='s713');
  if(ca)Object.assign(ca,tags,{
    name:'Pinnacle Falls Preserve — walk-in camping area',owner:'Yellow Dog Watershed Preserve',
    subtype:'walk-in dispersed camping area',siteForm:'preserve camping area with setbacks',
    website:p,sourceUrl:p,sourceName:'Yellow Dog Watershed Preserve rules',sourceUrls:[p,p2],
    description:'The land steward allows camping in eligible parts of the preserve more than 300 feet from waterways, trails and parking. The pin refers to the access area; the parking lot is not an overnight site.',
    access:'Walk in from the preserve access area. Motorized recreation is not allowed on preserve lands. Follow steward directions and current postings; rough approach and snow may affect access.',
    amenities:'No developed campsite services.',showers:'No.',trailheads:'Pinnacle Falls trailhead access; trails are not groomed.',
    season:'Subject to steward notices and road conditions; no winter drive-in claim.',
    cost:'No camping fee listed; check steward rules.',costDisplay:'No camping fee listed.',costIsFree:false,costSourceName:'Yellow Dog Watershed Preserve',costSourceUrl:p,
    exactCampsiteLocation:false,locationPrecision:'Access-area reference only; must camp beyond all buffers, never in the lot.',
    reviewSummary:'Walk-in area camping, not a place to sleep in a vehicle or camp at the falls.',
    verificationStatus:'verified-steward-walk-in-camping-area'
  });
  const c='https://www.michigan.gov/recsearch/parks/CraigLake';
  const map='https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsA-D/craig_lake_map.pdf?rev=c1cdd59da2a34b8fb21787eac870ae14';
  const rates='https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates';
  const nct='https://northcountrytrail.org/files/chapters/mac/Segment%20Guide_NCTA%20Marquette%20Area%20Chapter-2023.pdf#page=35';
  const tnc='https://www.nature.org/en-us/get-involved/how-to-help/places-we-protect/wilderness-lakes-reserve/';
  const shared={...tags,owner:'Michigan DNR',website:c,sourceUrl:c,sourceName:'Michigan DNR park camping and site coordinates',
    showers:'No.',costIsFree:false,costSourceName:'Michigan DNR 2027 camping rates',costSourceUrl:rates,costCheckedDate:'2026-12-18',costCheckedYear:2027,
    trailheads:'Craig Lake State Park; park and campsite access route differ by site.'};
  const old=list.find(x=>x.id==='s1053');
  if(old)Object.assign(old,shared,{
    name:'Craig Lake State Park — hike-in backcountry camping',lat:46.599485,lng:-88.189898,
    subtype:'reservable hike-in tent camping',siteForm:'park backcountry campsite system',
    sourceUrls:[c,map,rates,nct,tnc],
    description:'22 designated reservation-only hike-in sites across Craig Lake State Park. Hikes are about 0.2 to 6–7 miles. The two paddle-only sites are mapped separately.',
    access:'Check in at the Van Riper campground office first. Pin is the main Craig Lake trailhead parking, not a campsite or a place to camp in a vehicle. Seasonal access roads are not maintained during snow season.',
    amenities:'Numbered sites with fire rings; no hookups. Up to six campers per site. Follow the DNR food-storage and water-treatment rules.',
    season:'2027 reservable season: May 20–October 14. Verify current park road conditions.',
    cost:'$20/night (2027).',costDisplay:'DNR 2027 backcountry rate: $20/night.',costNeedsReview:false,
    exactCampsiteLocation:false,locationPrecision:'Main trailhead access reference verified by NCTA and The Nature Conservancy, not an actual campsite.',
    reviewSummary:'Reservation-only state park sites, not first-come state forest camping.',
    verificationStatus:'verified-current-dnr-reservable-hike-in-camping'
  });
  for(const x of [
    {n:3,lat:46+36.5815/60,lng:-(88+10.7189/60),toilet:'Composting toilet at site 5 about 300 yards away.'},
    {n:4,lat:46+36.53/60,lng:-(88+10.6895/60),toilet:'Composting toilet at site 5 about 150 yards away.'}
  ]){
    const id='mi-v231279-craig-lake-paddle-in-'+x.n;
    if(list.some(z=>z.id===id))continue;
    list.push({...shared,id,name:'Craig Lake State Park — paddle-in site '+x.n,stateCode:'MI',stateName:'Michigan',lat:x.lat,lng:x.lng,
      subtype:'reservable paddle-in-only tent site',siteForm:'designated paddle-in-only campsite',sourceFolder:'Craig Lake State Park backcountry',
      sourceUrls:[c,map,rates],description:'Named DNR paddle-in-only campsite, about 1.75 miles one way from the main trailhead.',
      access:'Reserve the numbered site through Michigan DNR and check in at Van Riper campground office. Paddle in from the Craig Lake access; no road or vehicle access to the campsite.',
      amenities:'Rock fire ring; no restroom on site. '+x.toilet+' Treat lake water before drinking.',
      season:'Seasonal; confirm availability and current road and water conditions with DNR.',
      cost:'Paid backcountry reservation; check the chosen site.',costDisplay:'Paid; verify at reservation.',costNeedsReview:true,
      exactCampsiteLocation:true,locationPrecision:'Campsite coordinate published by Michigan DNR and converted from degrees and decimal minutes.',
      reviewSummary:'Distinct numbered paddle-only destination, not a boat ramp, trailhead, or hike-in campsite.',
      verificationStatus:'verified-current-dnr-exact-paddle-in-campsite'});
  }
})();

/* v23.1.280: add two free, public-to-use UPPCO rustic campgrounds. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const info='https://www.uppco.com/news-releases/discover-uppcos-hidden-gems-three-free-waterfront-campgrounds/';
  const boney='https://visitescanaba.com/things-to-see-and-do/member/boney-falls-basin';
  const drawdown='https://www.uppco.com/news-releases/prickett-lake-drawdown-planned-for-2026-recreational-season/';
  const good={stateCode:'MI',stateName:'Michigan',layer:'rustic',subtype:'free rustic campground',siteForm:'operator-designated rustic campground',
    rawCategory:'Rustic / Primitive',categoryLabel:'Rustic / Primitive',layerLabel:'Rustic / Primitive',
    owner:'Upper Peninsula Power Company',website:info,sourceUrl:info,sourceName:'Upper Peninsula Power Company campground information and directions',
    season:'May 15–October 15 in the operator’s latest published schedule; confirm current conditions.',
    cost:'Free, first come.',costDisplay:'Free; no reservations. Operator limit: 14 nights per year.',
    costSourceName:'Upper Peninsula Power Company',costSourceUrl:info,costIsFree:true,costNeedsReview:false,costCheckedDate:'2026-12-18',
    showers:'No showers documented.',exactCampsiteLocation:false,
    locationPrecision:'Campground area point linked by its operator; not a numbered pad.',
    verificationStatus:'verified-current-operator-campground-area',
    verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.280',dataCorrectionDate:'2026-12-18'};
  const rows=[
    {...good,id:'mi-v231280-boney-falls-campground',name:'Boney Falls Campground (UPPCO)',lat:45.9920529,lng:-87.2709811,
      sourceFolder:'Marquette campgrounds',sourceUrls:[info,boney,'https://maps.campendium.com/us/cornell-mi/nature/boney-falls-basin-campground-cornell','https://outdoormichigan.org/feature/11141'],
      description:'Free managed rustic camping on the Escanaba River impoundment in Marquette County, despite Cornell and Gladstone mailing or visitor addresses.',
      access:'Use the signed campground approach off County Road 523, separate from the dam turn. Follow the campground rather than a boat-launch pin. Check rig fit before committing.',
      amenities:'Rustic campsites and nearby boat access; no hookups verified. Keep pets leashed.',
      reviewSummary:'Designated public-to-use camping, not an undeveloped dispersed turnout or a boat-ramp overnight stay.'},
    {...good,id:'mi-v231280-prickett-lake-campground',name:'Prickett Lake Campground (UPPCO)',lat:46.710228,lng:-88.685407,
      sourceFolder:'Houghton campgrounds',sourceUrls:[info,drawdown,'https://outdoormichigan.org/feature/11682'],
      description:'Free managed rustic camping beside Prickett Reservoir in Houghton County. Use the operator’s campground point, not the similarly named dam farther away.',
      access:'Follow UPPCO’s campground directions. The adjacent boat launch had carry-in-only water access during the 2026 drawdown; check current launch and road conditions.',
      amenities:'Rustic campsites with picnic table and fire ring examples shown by the operator; no hookups verified. Keep pets leashed.',
      reviewSummary:'Campground remained open during the 2026 work. That historical launch restriction does not establish 2027 conditions.'}
  ];
  for(const r of rows)if(!list.some(x=>x.id===r.id))list.push(r);
})();

/* v23.1.281: add an honestly approximate McCormick backpack-camping area reference. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const id='mi-v231281-mccormick-wilderness-backpack-area';
  if(list.some(x=>x.id===id))return;
  const route='https://northcountrytrail.org/files/chapters/mac/Segment%20Guide_NCTA%20Marquette%20Area%20Chapter-2023.pdf#page=31';
  const forest='https://www.fs.usda.gov/r09/ottawa';
  const fmap='https://ftp.wildfire.gov/public/incident_specific_data/eastern/michigan/2024_SummitLake_MIOTF240430/maps/McCormickWildernessTopoMap_22x34_MIOTF.pdf';
  const area='https://wildernessatlas.com/wilderness/mccormick-wilderness/';
  list.push({id,name:'McCormick Wilderness — backpack camping area',stateCode:'MI',stateName:'Michigan',lat:46.686,lng:-88,
    layer:'boat-backpack',subtype:'hike-in dispersed wilderness camping area',siteForm:'approximate area reference',
    rawCategory:'Boat / Backpack',categoryLabel:'Boat / Backpack',layerLabel:'Boat / Backpack',sourceFolder:'Baraga and Marquette wilderness',
    owner:'USDA Forest Service — Ottawa National Forest',website:forest,sourceUrl:route,sourceName:'North Country Trail Association and Forest Service wilderness maps',
    sourceUrls:[route,fmap,area,'https://www.fs.usda.gov/media/228569','https://www.outdoormichigan.org/feature/11713'],
    description:'Dispersed hike-in camping on eligible federal lands in McCormick Wilderness, spanning Baraga and Marquette counties. Approximate area marker only, not a campsite, access point, or legal boundary.',
    access:'Navigate to the west trailhead from County Road 607 using the NCTA guide, near 46.64201, −88.0468. The marker is not drivable. Trail can be faint and unblazed; do not rely on vehicle access from the rough eastern route.',
    amenities:'No developed camping facilities. Treat water and pack out waste.',showers:'No.',
    trailheads:'White Deer Lake Trail and the North Country National Scenic Trail.',
    season:'Check closures, road and water conditions, and fire and camping restrictions before departure. No winter vehicle access or trailer fit promised.',
    cost:'No developed campground fee listed.',costDisplay:'Dispersed camping; verify any current rules or registration at the trailhead.',costNeedsReview:true,
    exactCampsiteLocation:false,locationPrecision:'Approximate published wilderness interior marker; not a campsite, access point or legal boundary.',
    reviewSummary:'Confirm eligible federal land, postings, ownership, setbacks, stay limits, fire restrictions and any permit requirements. Private inholdings and closed areas are excluded.',
    verificationStatus:'verified-wilderness-backpack-camping-opportunity-area-only',
    verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.281',dataCorrectionDate:'2026-12-18'
  });
})();

/* v23.1.282: two Mackinac County hike-in wilderness areas, not vehicle sites. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const order='https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest';
  const report='https://www.govinfo.gov/content/pkg/SERIALSET-13738_00_00-008-0206-0000/pdf/SERIALSET-13738_00_00-008-0206-0000.pdf#page=3';
  const foley='https://stignace.com/hiking-walking/foley-creek-trail/';
  const carp='https://www.fws.gov/rivers/river/carp';
  const nct='https://mitrails.org/trail/north-country-trail-%C2%96-mackinac-county/';
  const common={stateCode:'MI',stateName:'Michigan',layer:'boat-backpack',subtype:'hike-in dispersed wilderness camping area',siteForm:'approximate area reference',
    rawCategory:'Boat / Backpack',categoryLabel:'Boat / Backpack',layerLabel:'Boat / Backpack',sourceFolder:'Mackinac County federal wilderness',
    owner:'USDA Forest Service — Hiawatha National Forest',website:order,showers:'No.',
    amenities:'No developed campsite facilities. Treat water and pack out waste.',
    season:'Check current closures, trail/road conditions and fire restrictions. No winter vehicle access or campsite access promised.',
    cost:'No developed campground fee listed.',costDisplay:'Dispersed camping; verify current restrictions and registrations.',costNeedsReview:true,
    exactCampsiteLocation:false,locationPrecision:'Approximate wilderness reference; not a campsite, access point or legal boundary.',
    reviewSummary:'Camp on eligible federal land only. Read current closures, private boundaries and forest order; stay at least 50 feet from water unless posted otherwise.',
    verificationStatus:'verified-wilderness-backpack-camping-opportunity-area-only',
    verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.282',dataCorrectionDate:'2026-12-18'};
  const rows=[
    {...common,id:'mi-v231282-horseshoe-bay-wilderness-backpack',name:'Horseshoe Bay Wilderness — backpack camping area',lat:45.975,lng:-84.719,
      sourceUrl:report,sourceName:'Congressional wilderness report, Forest Service rules and local trail guide',
      sourceUrls:[report,order,foley,'https://wildernessatlas.com/wilderness/horseshoe-bay-wilderness/'],
      description:'Primitive hike-in camping on eligible Hiawatha National Forest land inland from Lake Huron. The marker references the wilderness, not a campsite or permission to camp on the beach.',
      access:'Hike from the Foley Creek day-use trail area. No camping at the closed former Foley Creek campground or its parking lot. No vehicle route to the area marker.',
      trailheads:'Foley Creek Trail connection to Horseshoe Bay Trail.'},
    {...common,id:'mi-v231282-mackinac-wilderness-backpack',name:'Mackinac Wilderness — backpack camping area',lat:46.063,lng:-84.842,
      sourceUrl:carp,sourceName:'National Wild and Scenic River information, Forest Service rules and Mackinac County trail guide',
      sourceUrls:[carp,nct,order,'https://wildernessatlas.com/wilderness/mackinac-wilderness/'],
      description:'Dispersed hike-in camping in eligible parts of Mackinac Wilderness, away from closed areas, wetlands, river setbacks and private inholdings. Not the developed Carp River campground or Pine River corridor.',
      access:'Hike the North Country Trail or other signed public trails. Use a separate trailhead locator, not this interior area point. No legal motor approach or camp pad verified.',
      trailheads:'North Country Trail and Carp River Hiking Trail.'}
  ];
  for(const r of rows)if(!list.some(x=>x.id===r.id))list.push(r);
})();

/* v23.1.283: complete two Menominee campground operator checks without duplicate pins. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const checked={verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.283',dataCorrectionDate:'2026-12-18'};
  const ch='https://www.chalkhillscampground.com/';
  const chalk=list.find(x=>x.id==='s183');
  if(chalk)Object.assign(chalk,checked,{
    owner:'Chalk Hills Campground, LLC',subtype:'private electric campground with rustic facilities',
    website:ch,sourceUrl:ch,sourceName:'Chalk Hills Campground current operator listing',sourceUrls:[ch],
    description:'Paid private tent and RV campground close to the Menominee River. Separate from We Energies Wilderness Shores Area 3 to the north.',
    access:'Approach via State Road W-2 off Chalk Hill Road. Some pull-throughs; confirm capacity. The proprietor takes cash or checks, not cards.',
    amenities:'30- and 50-amp options, drinking water at registration, privy-style restrooms, fire rings and picnic tables. No dump station or swimming at the campground.',
    showers:'Only privy-style restrooms listed by the operator; no shower service advertised.',
    cost:'$20/night.',costDisplay:'$20/night; no reservation fee. Operator lists the sixth consecutive night free after five paid nights.',
    costSourceName:'Chalk Hills Campground operator rates',costSourceUrl:ch,costCheckedYear:2026,costCheckedDate:'2026-12-18',costNeedsReview:false,
    season:'Operator says early May through October 2027; exact dates not posted.',
    reviewSummary:'Electric sites with rustic facilities. This is not the nearby $15 utility campground.',
    verificationStatus:'verified-current-operator-rate-and-access'
  });
  const dnr='https://www.michigan.gov/recsearch/parks/JWWells';
  const sched='https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates';
  const map='https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsT-Z/wells_camp_map.pdf?rev=8c0db525da1749a9a2cd9420bae09bb2';
  const wells=list.find(x=>x.id==='mi-menominee-wells-modern-campground');
  if(wells)Object.assign(wells,checked,{
    sourceName:'Michigan DNR park listing, campground map and 2027 rates',sourceUrl:dnr,sourceUrls:[dnr,sched,map],
    description:'Michigan DNR lists 150 modern electric sites across north and south loops. DNR also shows three separate rustic campsites to the north near the cabins; ask at booking about availability and exact location. The map pin marks the modern campground only.',
    season:'2027 reservable dates: May 1–October 31. Modern toilet and shower building scheduled May 15–October 31. Recreation Passport required for vehicle entry.',
    cost:'2027 modern rates: $30 (20/30A) or $35 (50A).',
    costDisplay:'DNR 2027 modern: $30/night (20/30A) or $35 (50A). DNR also lists lower semi-modern and rustic rates; confirm your specific site and dates.',
    costSourceName:'Michigan DNR rates and operating dates',costSourceUrl:sched,costCheckedYear:2027,costCheckedDate:'2026-12-18',costNeedsReview:false,
    showers:'Yes in season; check schedule.',reviewSummary:'Paid state-park camping, not boondocking. Separate rustic option documented but no numbered site or route inferred.',
    verificationStatus:'verified-current-dnr-site-mix-and-2027-rates'
  });
})();

/* v23.1.284: reconcile the entire official Isle Royale campground inventory. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const camping='https://www.nps.gov/isro/planyourvisit/camping.htm';
  const roster='https://www.nps.gov/isro/planyourvisit/greenstone-campground-table.htm';
  const conditions='https://www.nps.gov/isro/planyourvisit/current-conditions-at-isle-royale.htm';
  const paddle='https://www.nps.gov/isro/planyourvisit/inland-lake-paddling-campgrounds.htm';
  const docks='https://www.nps.gov/isro/planyourvisit/boat-in-campgrounds.htm';
  const trail='https://www.nps.gov/isro/planyourvisit/trail-accessible-campgrounds.htm';
  const bear='https://www.nps.gov/isro/planyourvisit/food-storage.htm';
  const zoo='https://www.nps.gov/isro/learn/news/isle-royale-closes-tent-and-group-campsites-at-four-campgrounds.htm';
  const paddleOnly=new Set(['wood-lake','intermediate-lake','lake-whittlesey','lake-richie-canoe']);
  const boatIslands=new Set(['beaver-island','belle-isle','birch-island','caribou-island','grace-island','tookers-island']);
  const dockListed=new Set(['chippewa-harbor','daisy-farm','duncan-bay','duncan-narrows','hay-bay','malone-bay','mccargoe-cove','merrit-lane','moskey-basin','rock-harbor','siskiwit-bay','three-mile','todd-harbor','washington-creek']);
  const wolf=new Set(['three-mile','daisy-farm','moskey-basin','caribou-island']);
  for(const r of list){
    if(!(r.id==='s65'||r.id.startsWith('mi-v231127-isro-')))continue;
    const key=r.id==='s65'?'beaver-island':r.id.slice('mi-v231127-isro-'.length);
    const isPaddle=paddleOnly.has(key),isBoat=boatIslands.has(key),atWater=dockListed.has(key);
    const sources=[camping,roster,conditions,bear,isPaddle?paddle:(isBoat||atWater)?docks:trail];
    if(wolf.has(key))sources.push(zoo);
    Object.assign(r,{
      cost:'Small-party/boater camping permit has no extra charge; park entrance fee is separate.',
      costDisplay:'NPS: overnight permit required. No separate camping charge for boaters or parties of six or fewer; park entrance fees still apply. Advance reservations and a $25 permit for camping groups of seven or more where group sites exist.',
      costSourceName:'National Park Service overnight permits and camping fees',costSourceUrl:camping,costIsFree:false,costNeedsReview:false,costCheckedYear:2026,costCheckedDate:'2026-12-18',
      season:'Islands closed November 1–April 15. Next general reopening April 16, 2027; check park, docks, ferry and site-specific status before travel.'+(wolf.has(key)?' This campground had tent and hammock restrictions in late 2026; check current camping limits when the park reopens.':''),
      access:isPaddle?'This campground is accessible only by canoe or kayak on inland lakes; plan portages and check NPS routes.':isBoat?'Water access via Lake Superior only. Check the NPS dock table, approach conditions and current park notices.':atWater?'Use NPS trail and dock tables for this campground. Verify ferry or private boat access and site-specific dock rules. No drive-in vehicle access.':'Use the NPS trail map to hike in. No direct vehicle route or overnight dock indicated in the campground inventory.',
      sourceUrls:[...new Set([r.sourceUrl,...sources].filter(Boolean))],
      verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.284',dataCorrectionDate:'2026-12-18'
    });
    if(isPaddle)r.subtype='paddle-in-only national park campground';
    if(isBoat)r.subtype='water-access-only national park campground';
    if(key==='beaver-island')Object.assign(r,{
      amenities:'Three shelters and no individual tent pads in the NPS table; no hookups or drive-up facilities. Follow current dock and food-storage rules.',
      trailheads:'Washington Harbor near Windigo, on a separate island.',exactCampsiteLocation:false,
      reviewSummary:'Shelter and permitted dock overnight option on Isle Royale, not Beaver Island in Lake Michigan.'
    });
  }
})();

/* v23.1.285: verify mainland Keweenaw operator details and winter-service differences. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const checked={verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.285',dataCorrectionDate:'2026-12-18'};
  const trails='https://campcopperharbor.com/';
  const r=list.find(x=>x.id==='s931');
  if(r)Object.assign(r,checked,{
    website:trails,sourceUrl:trails,sourceName:'Trails End Campground operator site and rates',
    sourceUrls:[trails,'https://copperharbor.org/places-to-stay/'],
    description:'Private rustic wooded campsites and camper cabins near Copper Harbor with a bike connection into town.',
    access:'Check the current operator booking page for campsite and cabin availability and verify current snow or access conditions. Do not rely on older first-come-only directory text.',
    amenities:'Water spigots by privies, vault toilets and a ride-in/ride-out bike trail. No modern bathhouse or hookup promise.',
    season:'Operator advertises year-round operation; verify the availability and winter servicing of your specific campsite or cabin before departure.',
    cost:'$25/night campsites; $95/night cabins.',costDisplay:'Operator advertises $25/night campsites and $95/night cabins; confirm the chosen dates and unit.',
    costSourceName:'Trails End Campground',costSourceUrl:trails,costCheckedDate:'2026-12-18',costCheckedYear:2026,costNeedsReview:false
  });
  const hooe='https://new.fannyhooe.com/campground.php';
  const h=list.find(x=>x.id==='s1065');
  if(h)Object.assign(h,checked,{
    website:hooe,sourceUrl:hooe,sourceName:'Lake Fanny Hooe Resort official campground listing',sourceUrls:[hooe],
    season:'Operator reports May 15 through October 15 annually.',
    amenities:'Rustic and full-service sites; the latter have sewer and 30- or 50-amp electric. Hot showers, bathrooms and dump station. Confirm the particular site before assuming water or hookups.',
    showers:'Hot showers available in season.',
    costDisplay:'Operator prices through its reservation calendar; confirm your dates and hookup type.',costSourceName:'Lake Fanny Hooe Resort booking link',costSourceUrl:hooe,costNeedsReview:true
  });
  const wl='https://www.wildernessresortllc.com/camping';
  const policy='https://www.wildernessresortllc.com/policies';
  const w=list.find(x=>x.id==='mi-wilderness-resort-llc-lac-la-belle-campground-v23115');
  if(w)Object.assign(w,checked,{
    website:wl,sourceUrl:wl,sourceName:'Wilderness Resort current campsite rates and policy',sourceUrls:[wl,policy],
    description:'Private reservable paid tent and camper sites at Lac La Belle. Winter sites are available; no winter full hookups.',
    cost:'Site-specific; published 30A camper example $42/night summer and $62/night winter.',
    costDisplay:'Example: a 30A camper site is $42 summer or $62 winter before tax. The table has different prices for site and amperage; published 30A/50A summer full-hookup examples are $55/$65.',
    costSourceName:'Wilderness Resort published campground rates',costSourceUrl:wl,costCheckedYear:2026,costCheckedDate:'2026-12-18',costNeedsReview:false,
    amenities:'Electric options, summer full hookups at designated sites, dump station and showers/bathrooms. Operator lists fresh water and heated showers/restrooms at the office in winter.',
    showers:'Heated shower room at the office in winter per operator.',
    access:'Reserve through the operator and verify vehicle or tent fit and road conditions. The campsite policy limits vehicles and explains site-specific arrangements.',
    season:'Operator rates: summer May 1–October 15, winter October 16–April 30, with no winter full hookups.',
    reviewSummary:'Paid private campground with a documented winter option, not the adjacent boat launch or free dispersed camping.',
    verificationStatus:'verified-current-operator-rates-and-winter-services'
  });
})();

/* v23.1.286: reconcile Pictured Rocks backcountry permit and approach details. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const fee='https://www.nps.gov/piro/planyourvisit/fees.htm';
  const back='https://www.nps.gov/piro/planyourvisit/backcountry.htm';
  const plan='https://www.nps.gov/piro/planyourvisit/upload/Backcountry_Travel_Planner_2026_508.pdf#page=23';
  const book='https://www.recreation.gov/camping/campgrounds/256367';
  const winter='https://www.nps.gov/piro/planyourvisit/winter-road-closures.htm';
  const paddling=new Set(['mi-v231116-pictured-rocks-mosquito-river','mi-v231116-pictured-rocks-chapel-beach','mi-v231116-pictured-rocks-beaver-creek','mi-v231116-pictured-rocks-sevenmile']);
  const markedNoSuperior=new Set(['s198','mi-v231116-pictured-rocks-potato-patch','mi-v231181-alger-cliffs-group','mi-v231181-alger-coves-group',
    'mi-v231116-pictured-rocks-lowney-creek-beaver-lake','mi-v231182-alger-lowney-creek-group','mi-v231116-pictured-rocks-trappers-lake',
    'mi-v231181-alger-trappers-lake-group','mi-v231116-pictured-rocks-masse-homestead','mi-v231181-alger-masse-homestead-group']);
  for(const r of list){
    if(!(r.id==='s198'||r.id==='mi-pictured-rocks-backcountry-camping-system-v23115'||r.id==='mi-v231155-alger-pictured-rocks-grand-sable-lake-boat-in'||
         r.id.startsWith('mi-v231116-pictured-rocks-')||(/^mi-v23118[012]-alger-/.test(r.id)&&r.name.startsWith('Pictured Rocks')&&r.name.includes('Group'))))continue;
    const ref=r.id==='mi-pictured-rocks-backcountry-camping-system-v23115';
    const gs=r.id==='mi-v231155-alger-pictured-rocks-grand-sable-lake-boat-in';
    const hints=ref?' This system reference is not a campsite.':gs?' Boat in via Grand Sable Lake only, not Lake Superior.':
       paddling.has(r.id)?' The NPS paddling planner identifies this camping area from Lake Superior; verify the exact landing, current access and water conditions.':
       markedNoSuperior.has(r.id)?' Do not use a Lake Superior landing to reach this site.':'';
    Object.assign(r,{
      cost:'$15 reservation fee plus $5 per person per night.',
      costDisplay:'NPS published backcountry rate: $15 per reservation plus $5 per person per night. The park entrance pass is separate.',
      costSourceName:'National Park Service backcountry camping fees',costSourceUrl:fee,costNeedsReview:false,costCheckedYear:2026,costCheckedDate:'2026-12-18',costIsFree:false,
      access:(r.access||'Use the official backcountry camping map and the route shown on your reservation.').trim().replace(/([^.!?])$/,'$1.')+hints,
      season:'Permitted backcountry camping is available year-round by reservation. Check the particular site, winter road restrictions, approach and current NPS alerts before travel.',
      sourceUrls:[...new Set([...(r.sourceUrls||[]),r.sourceUrl,back,fee,plan,book,winter].filter(Boolean))],
      verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.286',dataCorrectionDate:'2026-12-18'
    });
  }
})();

/* v23.1.287: one confirmed Little Garlic River hike-in site, not the roadside proxy. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const id='mi-v231287-little-garlic-nct-backpack-campsite';
  if(list.some(x=>x.id===id))return;
  const dnr='https://www.michigandnr.com/publications/pdfs/ForestsLandWater/Cmpt_Reviews/Gwinn/2026/gwi203_comp_info.pdf#page=19';
  const route='https://northcountrytrail.org/files/chapters/mac/Segment%20Guide_NCTA%20Marquette%20Area%20Chapter-2023.pdf#page=41';
  const routeMap='https://northcountrytrail.org/maps/mi_map_series_up.pdf#page=40';
  list.push({id,name:'Little Garlic River — North Country Trail Campsite',stateCode:'MI',stateName:'Michigan',lat:46.66864,lng:-87.57629,
    layer:'boat-backpack',subtype:'hike-in rustic tent campsite',siteForm:'established hike-in trail campsite',
    rawCategory:'Boat / Backpack',categoryLabel:'Boat / Backpack',layerLabel:'Boat / Backpack',sourceFolder:'Marquette North Country Trail camping',
    owner:'Michigan DNR — Gwinn Forest Management Unit',website:route,sourceUrl:dnr,sourceName:'Michigan DNR forest inventory and North Country Trail Association trail guide',
    sourceUrls:[dnr,route,routeMap,'https://mapcarta.com/N7230941422','https://camphikeexplore.com/2019/11/18/hiking-the-little-garlic/'],
    description:'Established rustic hike-in campsite on the Little Garlic Falls spur below the falls, with a latrine. The state forest inventory documents the North Country Trail campsite.',
    access:'Hike the Little Garlic Falls spur about 0.7 miles from Harrison Road / Little Garlic Road. Park only at a lawful trailhead. No campsite vehicle access, parking-lot camping, or pull-off implied.',
    amenities:'Primitive latrine; treat river water. No hookups or developed vehicle camping.',showers:'No.',
    season:'Check trail, approaches, stream crossing, postings, permits and current conditions before travel.',
    cost:'No published campground fee found.',costDisplay:'Confirm the local backcountry permit/registration requirements with Michigan DNR; the trail steward lists a permit for dispersed camping in the tract.',costNeedsReview:true,
    exactCampsiteLocation:false,locationPrecision:'Published approximate position of the established trail campsite, not a driving waypoint or individual tent pad.',
    reviewSummary:'Hike-in site near the falls, separate from the road bridge and unverified downstream map locations.',
    verificationStatus:'verified-state-and-trail-steward-backpack-campsite',
    verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.287',dataCorrectionDate:'2026-12-18'
  });
})();

/* v23.1.288: one omitted Ontonagon private campground. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const id='mi-v231288-hamiltons-north-coast-campground';
  if(list.some(x=>x.id===id))return;
  const owner='https://www.hamiltonsnorthcoast.com/campground';
  const pin='https://maps.campendium.com/us/ontonagon-mi/camping-rv/hamiltons-north-coast-adventure-campground';
  const local='https://ironwoodchamber.org/business/hamiltons-north-coast-adventures/';
  list.push({id,name:'Hamilton’s North Coast Adventure Campground',stateCode:'MI',stateName:'Michigan',lat:46.747488,lng:-89.469828,
    layer:'private',subtype:'private electric tent and RV campground',siteForm:'operator-designated campground',
    rawCategory:'Private Campgrounds',categoryLabel:'Private Campgrounds',layerLabel:'Private Campgrounds',sourceFolder:'Ontonagon campgrounds',
    owner:'Hamilton’s North Coast Adventures',website:owner,sourceUrl:owner,sourceName:'Campground operator, property map and visitor listing',
    sourceUrls:[owner,pin,local,'https://www.hamiltonsnorthcoast.com/contact'],
    description:'Private 44-site paid campground at 28905 L P Walsh Road in Ontonagon County. Reservations required before setting up, including same-day arrivals.',
    access:'Use the campground map on the operator page for approach and parking. Confirm reservation, rig dimensions and road conditions before arrival.',
    amenities:'Operator lists electric up to 50 amp, Wi-Fi, shared water spigots, fire rings and toilet facilities. Check current tank service and individual site details.',
    showers:'Current shower service not verified.',
    season:'Verify operating dates and winter conditions directly with the operator; a winter rental is not proof the campground is open.',
    cost:'Paid; price varies by date and site.',costDisplay:'Paid; use the operator booking page for your dates.',
    costSourceName:'Hamilton’s North Coast Adventures booking page',costSourceUrl:owner,costNeedsReview:true,costIsFree:false,
    exactCampsiteLocation:false,locationPrecision:'Representative campground point for operator’s verified address, not a numbered campsite or rental shop entrance.',
    reviewSummary:'Developed private campsite option west of Ontonagon; not dispersed, not a state park, and not the rental activity itself.',
    verificationStatus:'verified-current-operator-campground',
    verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.288',dataCorrectionDate:'2026-12-18'
  });
})();

/* v23.1.289: make DNR-listed seasonal closures and conflicting winter language explicit. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const matrix='https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table';
  const winter='https://www.michigan.gov/dnr/things-to-do/winter/camping';
  const rec='https://www.michigan.gov/recsearch/';
  const rows=[
    ['s18','November 30–May 1','sfcampgroundsa-m/AndrusLake',true],
    ['s63','November 1–May 1','sfcampgroundsa-m/BeaufortLake',false],
    ['s119','November 30–May 1','sfcampgroundsa-m/BodiLake',true],
    ['s165','November 1–May 1','sfcampgroundsa-m/CarneyLake',false],
    ['s229','November 30–May 1','sfcampgroundsa-m/culhanelake',true],
    ['s244','November 1–May 1','sfcampgroundsa-m/DeTour',false],
    ['s277','October 31–May 17','sfcampgroundsa-m/emilylake',false],
    ['s338','November 1–May 1','sfcampgroundsa-m/GliddenLake',false],
    ['s622','November 30–May 1','sfcampgroundsa-m/mouthoftwoheartedriver',true],
    ['s625','December 1–May 11','sfcampgroundsa-m/MunuscongRiver',false],
    ['s697','November 30–May 1','sfcampgroundsn-z/pikelake',true],
    ['s766','November 30–May 1','sfcampgroundsn-z/reedgreenbridge',true],
    ['mi-v231127-dnr-sfcg650','November 1–May 1','sfcampgroundsn-z/skikwezaagigan',false]
  ];
  for(const [id,dates,slug,conflict] of rows){
    const r=list.find(x=>x.id===id);
    if(!r)continue;
    const site=rec+slug;
    const note=conflict
      ? 'DNR’s operating table lists a seasonal closure '+dates+', but its individual campground page says open year-round and unplowed. Confirm with the managing office before relying on winter camping or vehicle access.'
      : 'DNR’s operating table lists a seasonal closure '+dates+'. Confirm actual opening, road access and conditions before relying on dates.';
    Object.assign(r,{
      website:site,sourceUrl:site,sourceName:'Michigan DNR campground details and operating table',
      sourceUrls:[...new Set([...(r.sourceUrls||[]),site,matrix,winter])],
      season:note,cost:'$20/night published by Michigan DNR.',costDisplay:'DNR statewide campground table lists $20/night; Recreation Passport required for vehicle entry.',
      costSourceName:'Michigan DNR campground amenities and rates table',costSourceUrl:matrix,costNeedsReview:false,costCheckedYear:2026,costCheckedDate:'2026-12-18',
      verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.289',dataCorrectionDate:'2026-12-18'
    });
  }
})();

/* v23.1.290: restore three-way forest facility distinctions and correct one island. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const checked={verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.290',dataCorrectionDate:'2026-12-18'};
  const edw='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/';
  const gov='https://lescheneauxwatershed.org/projects/government-island-trails';
  const govmap='https://landtrust.org/wp-content/uploads/2021/06/LTC-Les-Cheneaux-Region-Map-2021.pdf#page=2';
  const g=list.find(z=>z.id==='mi-government-island-les-cheneaux-boat-in-camping-v23115');
  if(g)Object.assign(g,checked,{
    lat:45.969343,lng:-84.310184,owner:'USDA Forest Service — Hiawatha National Forest',
    website:gov,sourceUrl:edw+'5092004',sourceName:'Forest Service camping-area inventory, Watershed Council and Little Traverse Conservancy',
    sourceUrls:[edw+'5092004',gov,govmap,'https://www.michiganwatertrails.org/location.asp?aid=813&ait=av'],
    description:'Free boat-in camping on Government Island in the Les Cheneaux Islands. Use established sites on this public island, not nearby private islands. The point shows the Forest Service camping area, not a campsite pad or landing.',
    access:'Boat, kayak or canoe from a lawful mainland access such as Cedarville. Use current water and landing information and only land where permitted. No drive-in access.',
    cost:'No camping fee listed for individual use.',costDisplay:'Forest Service lists no fee; confirm group or commercial permit requirements separately.',
    costSourceName:'Forest Service inventory and local trail steward',costSourceUrl:gov,costIsFree:true,costNeedsReview:false,costCheckedDate:'2026-12-18',
    amenities:'Two vault toilets on the east side of the island; established campsites may have fire rings and picnic tables. Pack out waste; bring or treat water.',
    locationPrecision:'Agency camping area point on Government Island; neither a dock nor an exact campsite.',
    exactCampsiteLocation:false,reviewSummary:'Boat-only campground area. Corrected earlier position several kilometres away from Government Island.',
    verificationStatus:'verified-federal-and-local-island-camping-area'
  });
  const map='https://www.fs.usda.gov/emc/nepa/revisions/includes/docs/restoration/proposedces/shores-ea.pdf#page=106';
  const guide='https://motocamp.org/us/camp/mi/brevoort-dam';
  const bh='https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest';
  const b='mi-v231290-brevoort-dam-walk-in-camping';
  if(!list.some(x=>x.id===b))list.push({...checked,id:b,name:'Brevoort Dam — walk-in dispersed camping area',lat:45.987220,lng:-84.935935,stateCode:'MI',stateName:'Michigan',
    layer:'boat-backpack',subtype:'walk-in dispersed tent camping area',siteForm:'named federal camping area',
    rawCategory:'Boat / Backpack',categoryLabel:'Boat / Backpack',layerLabel:'Boat / Backpack',sourceFolder:'Mackinac Hiawatha recreation',
    owner:'USDA Forest Service — Hiawatha National Forest',website:bh,sourceUrl:edw+'5092046',sourceName:'Forest Service recreation inventory and site-specific environmental assessment',
    sourceUrls:[edw+'5092046',map,guide,bh],
    description:'Free walk-in camping area beside the North Country Trail in the Brevoort Lake dam area. This is separate from the paid Brevoort Lake Campground and Little Brevort Lake.',
    access:'Walk in via the North Country Trail. The point is for the camping area, not a route to a drive-in pad. Use a lawful signed trailhead; no overnight parking, current wheeled approach or winter road access verified.',
    amenities:'Primitive site; published site description indicates a fire ring and picnic table. Verify conditions and treat water.',
    showers:'No.',season:'Check current USDA postings, closures and trail conditions. No winter vehicle access stated.',
    cost:'No fee in Forest Service inventory.',costDisplay:'No fee listed for this area.',costIsFree:true,costSourceUrl:bh,costNeedsReview:false,
    exactCampsiteLocation:false,locationPrecision:'Named federal area locator, not a mapped individual pad or parking location.',
    reviewSummary:'Walk-in only; historic camping inventory and current Forest Service site data corroborate the option. Follow any stricter current postings.',
    verificationStatus:'verified-forest-service-camping-area-walk-in'});
  const m='https://www.michigan.org/property/marion-lake-campground';
  const grp='https://www.recreation.gov/camping/campgrounds/233207';
  const old=list.find(z=>z.id==='s1037');
  if(old)Object.assign(old,checked,{
    name:'Marion Lake Campground — regular loops',lat:46.267144,lng:-89.083011,
    website:m,sourceUrl:edw+'5115731',sourceName:'Forest Service regular campground record and state tourism listing',
    sourceUrls:[edw+'5115731',m,'https://www.uptravel.com/listing/marion-lake-ottawa-national-forest/2592/'],
    description:'The regular paid Marion Lake campground loops are distinct from the nearby advance-reservation group camp.',
    cost:'Paid regular sites; confirm at the operator or posted kiosk.',
    costDisplay:'Agency inventory lists $22/night for regular sites; verify current price and availability before travel.',
    costSourceName:'Forest Service regular campground inventory',costSourceUrl:edw+'5115731',costNeedsReview:true,
    season:'Seasonal service levels, fees, and opening vary; verify current campground availability.',
    exactCampsiteLocation:false,locationPrecision:'Official regular campground area position, not a single pad or the group site.',
    reviewSummary:'Regular loops at their own federal site position; separate group reservation and location.'
  });
  const group='mi-v231290-marion-lake-group-campground';
  if(!list.some(x=>x.id===group))list.push({...checked,id:group,name:'Marion Lake — reservable group campsite',lat:46.269145,lng:-89.086591,stateCode:'MI',stateName:'Michigan',
    layer:'rustic',subtype:'federal designated group campground',siteForm:'reservable group campsite',
    rawCategory:'Rustic / Primitive',categoryLabel:'Rustic / Primitive',layerLabel:'Rustic / Primitive',sourceFolder:'Gogebic Ottawa National Forest group camping',
    owner:'USDA Forest Service — Ottawa National Forest',website:grp,sourceUrl:edw+'5090978',sourceName:'Forest Service group campsite inventory and official booking',
    sourceUrls:[edw+'5090978',grp,'https://www.recreation.gov/camping/campsites/90338',m],
    description:'Separate drive-in group camping at Marion Lake near Watersmeet, with its own reservation and capacity rules. Not the regular campground loops.',
    access:'From US-2 follow Forest Road 3980 to Forest Road 3985. At the Y follow the operator’s group-site layout. Reserve the group site through Recreation.gov.',
    amenities:'Rustic group camping near the lake, with vault toilets. No hookup or shower service asserted.',
    showers:'No showers documented.',season:'Seasonal; consult Recreation.gov availability for this specific group site.',
    cost:'Agency inventory lists $100/night; verify the reservation total.',
    costDisplay:'Agency inventory lists $100/night for the group site; confirm current booking total.',
    costSourceName:'Forest Service group campsite inventory',costSourceUrl:edw+'5090978',costNeedsReview:true,
    exactCampsiteLocation:false,locationPrecision:'Agency group campground location, not an individual tent pad.',
    reviewSummary:'Separate paid group permit, not a second marker for the regular loops.',
    verificationStatus:'verified-federal-operator-bookable-group-campsite'});
})();

/* v23.1.291: a named paddle-in camping area, not a route or tent-pad pin. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const id='mi-v231291-fish-lake-island-canoe-camping';
  if(list.some(x=>x.id===id))return;
  const edw='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0';
  const fws='https://www.fws.gov/rivers/guidance/river/indian';
  const launch='https://www.fs.usda.gov/r09/hiawatha/recreation/widewaters-campground';
  const order='https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest';
  list.push({id,name:'Fish Lake Island — paddle-in camping area',lat:46.224575,lng:-86.638564,stateCode:'MI',stateName:'Michigan',
    layer:'boat-backpack',subtype:'paddle-in backcountry tent camping',siteForm:'named federal camping area',
    rawCategory:'Boat / Backpack',categoryLabel:'Boat / Backpack',layerLabel:'Boat / Backpack',sourceFolder:'Alger Hiawatha recreation',
    owner:'USDA Forest Service — Hiawatha National Forest',website:fws,sourceUrl:edw,
    sourceName:'Forest Service camping inventory feature 5086184; Wild & Scenic Rivers and independent paddling accounts',
    sourceUrls:[edw,fws,launch,order,'https://marierust.blogspot.com/2016/07/widewaters-hiawatha-national-forest.html','https://coopster.org/indian-river-mi-august-2012.html'],
    description:'Named primitive camping area on the largest island in Fish Lake along the Indian River canoe route. Separate from the fee campground at Widewaters. Use only the established camping area and follow current postings.',
    access:'Paddle across the lake from a lawful launch. The Forest Service lists a Fish Lake boat ramp; check road and launch conditions first. No drive-in access, overnight parking or exact landing shown.',
    amenities:'Primitive; no current services verified. Bring or treat water and pack out waste.',
    season:'Check current forest postings, weather and water conditions; not a winter access recommendation.',
    cost:'Forest Service inventory lists no camping fee.',costDisplay:'No camping fee listed for the island area.',costIsFree:true,costNeedsReview:false,costSourceUrl:edw,
    locationPrecision:'Forest Service representative point on the island, not a landing or precise tent pad.',exactCampsiteLocation:false,
    reviewSummary:'Two independent paddlers documented the island camp; the current agency inventory lists the named area open with no fee. No live site-condition assessment.',
    verificationStatus:'verified-federal-camping-area-paddle-in',verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.291',dataCorrectionDate:'2026-12-18'});
})();

/* v23.1.292: named rustic vehicle-access area; no assumption it is free. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const id='mi-v231292-rock-rapids-dispersed-campsites';
  if(list.some(x=>x.id===id))return;
  const edw='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0';
  const guide='https://www.baymills.org/_files/ugd/869f65_7fba2dde7cfc4514bd8e2a85c8c99925.pdf#page=2';
  const mvum='https://www.fs.usda.gov/sites/nfs/files/r09/hiawatha/publication/Hiawatha4_MVUM_e_size_Back_StIgnace_20250603.pdf';
  const onx='https://www.onxmaps.com/offroad/trails/us/michigan/rock-rapids-spur-yo65rlvp9z0v';
  const order='https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest';
  list.push({id,name:'Rock Rapids dispersed campsites — Carp River',lat:46.091409,lng:-84.986997,stateCode:'MI',stateName:'Michigan',
    layer:'rustic',subtype:'vehicle-access primitive camping area',siteForm:'named federal camping area',
    rawCategory:'Rustic / Primitive',categoryLabel:'Rustic / Primitive',layerLabel:'Rustic / Primitive',sourceFolder:'Mackinac Hiawatha recreation',
    owner:'USDA Forest Service — Hiawatha National Forest',website:guide,sourceUrl:edw,
    sourceName:'Forest Service recreation inventory feature 5101538, Carp River canoe guide and motor vehicle map',
    sourceUrls:[edw,guide,mvum,onx,order],
    description:'Primitive campsites on the Carp River in the Rock Rapids area. The Forest Service guide describes vehicle access to the established campsites. This is the named camping-area point, not the rapids, swimming spot or a particular pad.',
    access:'Sandy forest-road approach in the FR 3755 spur network. Use signed open routes and existing sites; verify with the latest forest map and use high clearance if conditions warrant. No trailer turnaround, winter road access or utility service verified.',
    amenities:'Primitive; bring water and pack out waste. Do not confuse this with the developed Carp River Campground near Lake Huron.',
    season:'Confirm road and site conditions locally; not a winter access recommendation.',
    cost:'The Forest Service inventory flags a fee but no amount is confirmed.',costDisplay:'Fee may apply; amount unverified. Do not assume free.',costNeedsReview:true,costSourceUrl:edw,
    locationPrecision:'Forest Service representative point for the camping area, not a particular pad, bridge or launch.',exactCampsiteLocation:false,
    reviewSummary:'Forest Service canoe guide and independent trail photos corroborate vehicle-access primitive camping. Confirm current fee and posted restrictions.',
    verificationStatus:'verified-named-vehicle-access-camping-area-fee-unresolved',verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.292',dataCorrectionDate:'2026-12-18'});
})();

/* v23.1.293: licensed Mackinac County private campgrounds with visitor use. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const lic='https://www.arcgis.com/sharing/rest/content/items/6a45898df8a040cf9e6a85b7ad6bd326?f=json';
  const checked={stateCode:'MI',stateName:'Michigan',layer:'private',rawCategory:'Private',categoryLabel:'Private',layerLabel:'Private',
    sourceFolder:'Mackinac licensed public-visitor campgrounds',owner:'Private operator',siteForm:'campground',costIsFree:false,exactCampsiteLocation:false,
    verificationStatus:'verified-current-license-and-public-visitor-use',verificationDate:'2026-12-18',dataCorrectionDate:'2026-12-18',dataCorrectionVersion:'v23.1.293'};
  const ced='https://www.michigan.org/property/cedarville-rv-park-campground';
  const hip='https://www.hipcamp.com/en-US/land/michigan-cedarville-rv-park-1xmhdrjp';
  const by='https://www.michihistrigan.com/';
  const br='https://www.michihistrigan.com/pricing';
  const rr='https://gopackandpaddle.com/reddmanns-sleepy-hollow-campground/';
  const iv='https://app.fireflyreservations.com/reserve/property/IslandViewCampandRVPark';
  const rows=[
    {id:'mi-v231293-cedarville-rv-park',name:'Cedarville RV Park & Campground',lat:45.99616,lng:-84.34936,subtype:'private RV campground',
      website:ced,sourceUrl:ced,sourceName:'Michigan tourism, licensed campground CG-1717, and public campground listings',
      sourceUrls:[ced,lic,hip,'https://mapcarta.com/W1258821180','https://www.michigancamper.com/15576.html'],
      description:'Private campground on the Les Cheneaux waterfront. Separate from Loons Point and the marina berths.',
      access:'634 East Grove Street, Cedarville. Confirm visitor-site availability and rig fit with the park.',
      amenities:'Full-service RV sites with 30/50-amp service listed in the state campground association directory.',
      cost:'Paid; current overnight rates vary.',locationPrecision:'Campground property location, not an assigned RV site.'},
    {id:'mi-v231293-byces-michihistrigan-campground',name:'Byce’s Michihistrigan Campground',lat:46.102808,lng:-85.771865,subtype:'private RV and primitive campground',
      website:by,sourceUrl:br,sourceName:'Operator accommodation/pricing pages and licensed campground CG-1728',
      sourceUrls:[by,br,lic,'https://www.jetcamp.com/en/united-states-of-america/byces-michihistrigan-bar-campground-cabins/'],
      description:'Public overnight RV and tent camping at a private campground west of Engadine in the Gould City area. Cabins and bar are on the same property and are not separate campground records.',
      access:'W17838 US Highway 2, Gould City. Confirm site and vehicle limits before booking.',
      amenities:'Operator offers full-hookup RV sites and separate rustic tent camping.',
      cost:'Paid. Operator lists $35/night for full hookup; confirm current rates by category.',costSourceUrl:br,locationPrecision:'Campground property location at the verified operator address.'},
    {id:'mi-v231293-reddmanns-sleepy-hollow',name:'Reddmann’s Sleepy Hollow Campground',lat:46.014607,lng:-84.692558,subtype:'private rustic campground',
      website:rr,sourceUrl:rr,sourceName:'Licensed campground CG-1730 and independent firsthand camper records',
      sourceUrls:[lic,rr,'https://thedyrt.com/camping/michigan/reddmanns-sleepy-hollow','https://www.hipcamp.com/en-US/land/michigan-reddmann-s-sleepy-hollow-kk9hq78l'],
      description:'Private rustic tent and RV camping on Saint Martin Bay. Separate from similarly named Sleepy Hollow State Park in the Lower Peninsula.',
      access:'E806 Charles Road, St. Ignace. Check current RV limits and availability; no guaranteed waterfront site.',
      amenities:'Camper reports describe vault toilets and limited electrical hookups; verify by site.',
      cost:'Paid; current rates not independently verified.',locationPrecision:'Named campground property in two independent sources, not an assigned pad.'},
    {id:'mi-v231293-island-view-camp-rv-park',name:'Island View Camp & RV Park',lat:45.892563,lng:-84.728188,subtype:'private RV and tent campground',
      website:iv,sourceUrl:iv,sourceName:'Direct campground booking, licensed campground CG-3007, and U.P. travel association',
      sourceUrls:[iv,lic,'https://www.uptravel.com/listing/island-view-camp-%26-rv-park/5645/','https://www.google.com/maps?q=1192+N+State+St+St.+Ignace+MI'],
      description:'Public tent and RV reservations at a private campground on the north side of St. Ignace. Separate from Tiki and Castle Rock campgrounds.',
      access:'1192 North State Street, St. Ignace. Use the booking map to confirm the correct site type and rig fit.',
      amenities:'Direct booking offers RV sites and separate drive-in and walk-in tent sites.',
      cost:'Paid; see direct reservation rates.',costSourceUrl:iv,locationPrecision:'Address location in operator and regional listings; not a pad.'}
  ];
  for(const row of rows)if(!list.some(x=>x.id===row.id))list.push({...checked,...row});
})();

/* v23.1.294: five licensed Chippewa facilities, each with public overnight use. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const lic='https://www.arcgis.com/sharing/rest/content/items/6a45898df8a040cf9e6a85b7ad6bd326?f=json';
  const kin='https://www.kinrosstownship-mi.gov/recreation/rv_parks.php';
  const kp='https://www.kinrosstownship-mi.gov/documents/Kinross%20Charter%20Township%202019-2023%20Recreation%20Plan.pdf#page=14';
  const gg='https://pickfordtwp.org/parks';
  const dr='https://www.dans-resort.com/';
  const cost='https://www.dans-resort.com/rates.html';
  const cl='https://www.michigan.org/property/clear-lake-campground';
  const checked={stateCode:'MI',stateName:'Michigan',sourceFolder:'Chippewa licensed public-visitor campgrounds',siteForm:'campground',costIsFree:false,exactCampsiteLocation:false,
    verificationStatus:'verified-current-license-and-public-visitor-use',verificationDate:'2026-12-18',dataCorrectionDate:'2026-12-18',dataCorrectionVersion:'v23.1.294'};
  const local={layer:'local',rawCategory:'Local / Municipal',categoryLabel:'Local / Municipal',layerLabel:'Local / Municipal'};
  const priv={layer:'private',rawCategory:'Private',categoryLabel:'Private',layerLabel:'Private',owner:'Private operator'};
  const rows=[
    {...local,id:'mi-v231294-kinross-rv-park-east',name:'Kinross RV Park East',lat:46.261978,lng:-84.460778,subtype:'modern campground',owner:'Kinross Charter Township',
      sourceName:'Township operator and recreation plan; current EGLE CG-1290',sourceUrl:kin,website:kin,sourceUrls:[kin,kp,lic],
      description:'Township-operated RV campground at the eastern property, separate from RV Park West and the county fairgrounds.',
      access:'16768 South Armstrong Loop, Kincheloe. Confirm that your site fits before travel.',
      amenities:'64 back-in sites, 20/30-amp service, paved internal roads, flush toilets, showers and clubhouse.',
      cost:'Township lists $30/day full hookup; $27/day senior rate. Confirm current rates.',costSourceUrl:kin,
      locationPrecision:'Campground property point from the township’s recreation plan.'},
    {...local,id:'mi-v231294-kinross-rv-park-west',name:'Kinross RV Park West & Rustic Tent Camping',lat:46.268732,lng:-84.492239,subtype:'municipal RV and rustic tent campground',owner:'Kinross Charter Township',
      sourceName:'Township operator and recreation plan; current EGLE CG-1291',sourceUrl:kin,website:kin,sourceUrls:[kin,kp,lic,'https://www.kinrosstownship-mi.gov/recreation/kinross_community_park___fairgrounds/index.php'],
      description:'Township campground at the rear of Kinross Community Park. RV and paid primitive tent options; no separate fairgrounds or boat-access camping pin.',
      access:'43 Wood Lake Road, Kinross, near I-75 exit 378. Internal roads are dirt; confirm site access around fair dates.',
      amenities:'Township lists 52 water-and-electric sites, separate rustic tent sites and a bathhouse.',
      cost:'Township lists $30/day for hookup sites, $27/day senior and $25/day primitive. Confirm current rates.',costSourceUrl:kin,
      locationPrecision:'Separate campground property point from the township, not the fairgrounds center.'},
    {...local,id:'mi-v231294-glen-gough-township-campground',name:'Glen Gough Memorial Park Campground',lat:46.16102,lng:-84.3556,subtype:'township campground',owner:'Pickford Township',
      sourceName:'Township park and reservations notice; current EGLE CG-1287',sourceUrl:gg,website:gg,sourceUrls:[gg,lic,'https://outdoormichigan.org/feature/13594','https://maps.roadtrippers.com/us/pickford-mi/nature/glen-gough-memorial-park-campground'],
      description:'Public overnight camping at the Pickford township park. Separate from Munuscong River State Forest Campground.',
      access:'420 Manila Street, Pickford. Make camping arrangements with the township; the pin is for the park campground, not a pad.',
      amenities:'Township park camping and restrooms; check site-specific hookups and availability.',
      cost:'Paid; confirm current rates with the township.',costSourceUrl:gg,
      locationPrecision:'Representative township park/camping property near two agreeing mapped locators.'},
    {...priv,id:'mi-v231294-dans-resort-campground',name:'Dan’s Resort Campground',lat:46.164425,lng:-84.227366,subtype:'private rustic RV and tent campground',
      sourceName:'Operator exact coordinates, rates and camping description; current EGLE CG-1283',sourceUrl:dr,website:dr,sourceUrls:[dr,cost,lic,'https://www.dans-resort.com/contact.html'],
      description:'Private public-visitor campground with seasonal hookups on a resort property near Pickford. The marina and cabins are not separate campground pins.',
      access:'23477 South Bay Road, Pickford. The operator supplies these property coordinates. Check site openings before travel.',
      amenities:'Electricity and water at campsites per operator; confirm applicable season and site type.',
      cost:'Paid; see the operator’s current camping rates.',costSourceUrl:cost,
      locationPrecision:'Operator campground property coordinates.'},
    {...priv,id:'mi-v231294-clear-lake-dafter-campground',name:'Clear Lake Campground — Dafter',lat:46.311070,lng:-84.465900,subtype:'private RV and tent campground',
      sourceName:'State tourism, Chippewa license CG-1282, and matching campground property locators',sourceUrl:cl,website:cl,sourceUrls:[cl,lic,'https://saultstemarie.com/places/clear-lake-campground/','https://www.jetcamp.com/en-us/united-states-of-america/clear-lake-campground-2/','https://www.hipcamp.com/en-US/land/michigan-clear-lake-campground-5-j29hy7el'],
      description:'Public-visitor private campground along South Mackinac Trail in Dafter. Not Clear Lake in Hiawatha’s inland camping area or Clear Lake State Park.',
      access:'South Mackinac Trail, Dafter. Listings use different street numbers for the same campground area; confirm entrance with the operator.',
      amenities:'RV and tent camping; public sources report partial hookups. Confirm amenities and rig limits for your site.',
      cost:'Paid; current rate not verified.',
      locationPrecision:'Mapped campground property, not a precise street entrance or individual site.'}
  ];
  for(const row of rows)if(!list.some(x=>x.id===row.id))list.push({...checked,...row});
})();

/* v23.1.295: three confirmed licensed eastern Chippewa resorts. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const lic='https://www.arcgis.com/sharing/rest/content/items/6a45898df8a040cf9e6a85b7ad6bd326?f=json';
  const trail='https://trailheaddrummond.com/';
  const res='https://www.campspot.com/park/trailhead-bar-restaurant-campground';
  const glen='https://www.pitchup.com/campsites/usa/midwest/michigan/goetzville/glens_cove/';
  const para='https://www.paradisepointrvpark.com/contact-us/';
  const checked={stateCode:'MI',stateName:'Michigan',layer:'private',rawCategory:'Private',categoryLabel:'Private',layerLabel:'Private',
    sourceFolder:'Chippewa licensed public-visitor campgrounds',owner:'Private operator',siteForm:'campground',costIsFree:false,exactCampsiteLocation:false,
    verificationStatus:'verified-current-license-and-public-visitor-use',verificationDate:'2026-12-18',dataCorrectionDate:'2026-12-18',dataCorrectionVersion:'v23.1.295'};
  const rows=[
    {id:'mi-v231295-drummond-trailhead-campground',name:'Trailhead Campground — Drummond Island',lat:45.98618,lng:-83.69243,subtype:'private RV and tent campground',
      sourceName:'Operator, public campsite booking and EGLE CG-1295',sourceUrl:trail,website:res,sourceUrls:[trail,res,lic,'https://visitdrummondisland.com/places/trailhead-restaurant-bar-and-campground/','https://mapcarta.com/W1193640941'],
      description:'Private campground with public bookings on Drummond Island. Distinct from the township park, Wa-Wen and the Drummond Island Yacht Haven.',
      access:'32316 East Johnswood Road, Drummond Island. Check ferry schedules and campsite size for your rig.',
      amenities:'Tent and RV choices depend on availability; see operator reservation map for hookups.',
      cost:'Paid; use the live booking page for rates.',costSourceUrl:res,locationPrecision:'Mapped campground property and operator address, not an individual pad.'},
    {id:'mi-v231295-glens-cove-campground',name:'Glen’s Cove Campground',lat:46.14699,lng:-84.09748,subtype:'private waterfront campground',
      sourceName:'Public campground booking locator and EGLE CG-1292',sourceUrl:glen,website:glen,sourceUrls:[glen,lic,'https://thedyrt.com/camping/michigan/glens-cove','https://passportamerica.com/campgrounds/type/tents'],
      description:'Private visitor campground near Goetzville on the St. Marys River. Preserves its own campground record rather than combining it with neighboring Water’s Edge or Raber Bay Landing.',
      access:'24649 South Blind Creek Road, Goetzville. Follow the campground’s published road approach; some GPS routes are unreliable.',
      amenities:'Tent and RV sites, with available hookups by site; check ahead for availability.',
      cost:'Paid; confirm current rate with the campground.',locationPrecision:'Booking listing’s campground address locator; not an assigned site.'},
    {id:'mi-v231295-paradise-point-rv-park',name:'Paradise Point RV Park',lat:46.024666,lng:-83.941168,subtype:'private gated RV campground',
      sourceName:'Current operator, camper map and EGLE CG-1297',sourceUrl:para,website:para,sourceUrls:[para,lic,'https://www.paradisepointrvpark.com/park-amenities/','https://www.michigan.org/property/paradise-point-rv-park','https://thedyrt.com/camping/michigan/paradise-point-rv-park'],
      description:'Private waterfront RV campground near DeTour Village. This is an approximate campground property point, not the gate or turn-by-turn routing.',
      access:'20085 East Paradise Point Road. Reserve before driving in: the operator says the private approach is gated and has no turnaround. Use the operator’s directions.',
      amenities:'RV hookups; confirm exact setup and trailer length when booking.',
      cost:'Paid; contact the operator for exact rates.',locationPrecision:'Campground property locator; confirm actual gated approach with operator.'}
  ];
  for(const row of rows)if(!list.some(x=>x.id===row.id))list.push({...checked,...row});
})();

/* v23.1.296: mapped North Country Trail overnight hiker shelters. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const faq='https://northcountrytrail.org/files/chapters/pwc/PWC-FAQ-Dec-2025.pdf#page=6';
  const gps='https://northcountrytrail.org/files/chapters/pwc/PWC%20GPS%20Readings-2014.pdf';
  const maps='https://northcountrytrail.org/maps/mi_map_series_up.pdf';
  const checked={stateCode:'MI',stateName:'Michigan',layer:'boat-backpack',rawCategory:'Boat / Backpack',categoryLabel:'Boat / Backpack',layerLabel:'Boat / Backpack',
    sourceFolder:'North Country Trail Peter Wolfe Chapter',owner:'North Country Trail Association — Peter Wolfe Chapter',siteForm:'backpacking shelter',
    subtype:'walk-in hiker shelter',website:faq,sourceName:'Maintaining NCTA chapter location and overnight shelter guide',cost:'No fee listed; first come, no reservations.',
    costDisplay:'No fee listed; no reservations.',costSourceUrl:faq,exactCampsiteLocation:false,season:'Check current trail conditions and closures; no road or winter parking guarantee.',
    verificationStatus:'verified-maintaining-trail-chapter-shelter',verificationDate:'2026-12-18',dataCorrectionDate:'2026-12-18',dataCorrectionVersion:'v23.1.296'};
  const rows=[
    {id:'mi-v231296-old-victoria-nct-shelter',name:'Old Victoria North Country Trail Shelter',lat:46.70436,lng:-89.22758,
      sourceUrl:gps+'#page=8',sourceUrls:[faq,gps,'https://northcountrytrail.org/files/chapters/pwc/PWC_16-32_May2026.pdf#page=2'],
      description:'Four-bunk screened overnight shelter for North Country Trail hikers, northeast of the historic Old Victoria village. The historic buildings are not the camping site.',
      access:'Walk in on the NCT northeast of the restoration, on the signed trail. No drive-in or permission to overnight in the village parking lot.',
      amenities:'No power, privy or potable water. Bring water or treat water from a confirmed source; do not count on the seasonal pipe.',
      locationPrecision:'Approximate shelter position published by the maintaining chapter, not the village or parking lot.'},
    {id:'mi-v231296-oren-krumm-nct-shelter',name:'Oren Krumm North Country Trail Shelter',lat:46.580131,lng:-88.60031,
      sourceUrl:gps+'#page=15',sourceUrls:[faq,gps+'#page=15',maps+'#page=26'],
      description:'Four-bunk screened overnight shelter for North Country Trail hikers overlooking the Sturgeon River near Tibbetts Falls. Not a vehicle campsite or the similarly named trail in Keweenaw County.',
      access:'Walk in via the signed NCT spur. The chapter describes the shelter as about 1.8 trail miles west of the Plains Road parking trailhead. This is not a vehicle route or overnight parking authorization.',
      amenities:'Rustic privy and a fire ring. No power or potable water; pack water or filter it.',
      locationPrecision:'Maintaining chapter GPS point for the shelter itself, not the spur junction.'},
    {id:'mi-v231296-manger-lynch-nct-shelter',name:'Matt and Luke Manger-Lynch North Country Trail Shelter',lat:46.62313,lng:-88.29086,
      sourceUrl:gps+'#page=21',sourceUrls:[faq,gps+'#page=21',maps+'#page=30'],
      description:'Four-bunk screened overnight shelter for North Country Trail hikers in the Summit area near the Sturgeon River headwaters. Not a drive-in campsite or a Craig Lake State Park pad.',
      access:'Walk in on the signed NCT and its short shelter spur. Use the current trail map rather than routing to the point via logging roads.',
      amenities:'Rustic privy. No power or potable water; bring or treat water.',
      locationPrecision:'Maintaining chapter GPS point for the shelter, independently supported by the current trail map.'}
  ];
  for(const row of rows)if(!list.some(x=>x.id===row.id))list.push({...checked,...row});
})();

/* v23.1.297: two active Schoolcraft records supersede stale pending aliases. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const checked={verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.297',dataCorrectionDate:'2026-12-18'};
  const clear='https://www.recreation.gov/camping/campgrounds/273363';
  const csite='https://www.recreation.gov/camping/campsites/104095';
  const edw='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0';
  const old=list.find(x=>x.id==='s195');
  if(old)Object.assign(old,checked,{
    layer:'federal',subtype:'reservable primitive campsite',rawCategory:'official USDA rustic campground',
    categoryLabel:'Rustic Campgrounds',layerLabel:'Rustic Campgrounds',sourceFolder:'Federal Campgrounds',
    siteForm:'single designated reservable campsite',owner:'USDA Forest Service — Hiawatha National Forest',
    sourceName:'Official booking facility 273363, site 001, and USFS recreation feature 5116205',
    sourceUrl:csite,website:clear,sourceUrls:[clear,csite,edw],
    description:'One designated primitive campsite on the east side of Clear Lake. It is a reservable site, not an unrestricted pull-off or a boat-launch overnight.',
    access:'From M-94, take Forest Road 2246 to 2246J. Booking record: up to two vehicles and a 20-foot vehicle limit. Public users may pass near the campsite going to the boat launch.',
    amenities:'No potable water, toilets or trash service. Bring water and pack out waste.',showers:'No.',
    trailheads:'The boat launch is a separate day-use access, not an overnight site.',
    season:'Site 001 is closed December 1–April 30 and inaccessible in snow season. The booking page requires advance reservations and says no walk-ins. Do not count on shoulder-season walk-in access.',
    cost:'Forest Service lists no site fee but a reservation fee applies.',costDisplay:'No site fee listed; reservation fee applies.',costSourceUrl:csite,
    costIsFree:false,costNeedsReview:false,costCheckedDate:'2026-12-18',
    costSourceName:'USFS recreation inventory and Recreation.gov site 001',
    locationPrecision:'Named booking facility locator; no separate launch pin.',exactCampsiteLocation:false,
    reviewSummary:'Reclassified from boondocking after matching the one official reservable campsite.',verificationStatus:'verified-federal-reservable-campsite'});
  const ir='https://www.fs.usda.gov/r09/hiawatha/recreation/indian-river-campground';
  const river=list.find(x=>x.id==='mi-indian-river-campground-hiawatha-v23084');
  if(river)Object.assign(river,checked,{
    lat:46.154556,lng:-86.402067,siteForm:'developed rustic campground',sourceName:'Current Forest Service operator and recreation feature 5115693',
    sourceUrl:ir,website:ir,sourceUrls:[ir,edw,'https://www.michigan.org/property/indian-river-campground'],
    cost:'$26 single / $50 double per night per Forest Service.',costDisplay:'$26 single / $50 double per night per Forest Service.',
    costSourceUrl:ir,costIsFree:false,costNeedsReview:false,costCheckedDate:'2026-12-18',
    water:'Potable water available per Forest Service.',toilets:'Pit toilet.',amenities:'Potable water, pit toilet, tables and fire rings. No electrical hookups.',
    access:'Drive in from M-94. First come, first served. Short trail down to the river; this is not the free Fish Lake Island paddle-in camping area.',
    season:'Forest Service lists May 17–September 5 and shows the campground closed in winter.',
    locationPrecision:'Current Forest Service campground property position, not an individual pad or boat launch.',
    exactCampsiteLocation:false,reviewSummary:'Updated operator charges, facilities and property position; historical pending duplicate removed.'});
})();

/* v23.1.298: Ottawa developed vs. designated wilderness camping at Sylvania. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const bk='https://www.recreation.gov/camping/campgrounds/234526';
  const cg='https://www.fs.usda.gov/r09/ottawa/recreation/sylvania-clark-lake-campground';
  const res='https://www.recreation.gov/camping/campgrounds/272249';
  const upd={verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.298',dataCorrectionDate:'2026-12-18'};
  const sys=list.find(r=>r.id==='mi-sylvania-wilderness-designated-backcountry-campsite-system-v23115');
  if(sys)Object.assign(sys,upd,{
    subtype:'designated paddle-in and hike-in wilderness camping',siteForm:'wilderness camping system guide',
    website:bk,sourceUrl:bk,sourceName:'Recreation.gov official 50-site backcountry roster and access rules',sourceUrls:[bk,cg],
    description:'50 designated tent campsites on eight lakes. All can be reached by water, but only some have maintained hiking access; see the booking map. Camping elsewhere in Sylvania Wilderness is not allowed.',
    access:'Paddle, portage or hike to your reserved campsite. This is a system reference by the entrance, not a campsite, put-in or overnight parking location. No drive-in camping in this system.',
    season:'Wilderness registration and a permit are required May 15–September 30. Use the booking page and current forest guidance for other dates and winter access.',
    cost:'$15 per night wilderness permit; separate booking fees may apply. Day-use parking rules differ with and without a campsite reservation.',
    costDisplay:'$15 per night wilderness permit; see official booking for current terms.',
    costSourceName:'Recreation.gov Sylvania Wilderness',costSourceUrl:bk,costCheckedDate:'2026-12-18',costNeedsReview:false,costIsFree:false,
    amenities:'Named sites have a metal fire ring and a wilderness latrine. Six people maximum per site. Bring or treat water.',
    reviewSummary:'Official roster across eight lakes verified. Distinct from the developed 48-site Clark Lake drive-in campground.',
    locationPrecision:'System reference near the recreation entrance only; no claimed campsite or launch.',
    coordinateConfidence:'System reference only; use the official booking map for individual sites.',
    exactCampsiteLocation:false,verificationStatus:'verified-designated-wilderness-system'});
  const drive=list.find(r=>r.id==='s1038');
  if(drive)Object.assign(drive,upd,{
    website:res,sourceUrl:cg,sourceName:'Forest Service campground operating notice and Recreation.gov booking',sourceUrls:[cg,res],
    description:'48 drive-in sites in four loops outside the designated wilderness. Select a tent or RV site here for access to day outings; wilderness campsites use their separate permit system.',
    access:'Use County Road 535 (Thousand Island Lake Road) to the recreation area entrance. Reserve a site where offered; other sites are first come. The canoe launch and day-use beach are not camping.',
    amenities:'Electric and nonelectric sites. Water faucets in loops 2–4 when in season; two flush toilet facilities and an accessible vault toilet. Check the official opening notice for services.',
    season:'For late 2026: loops 2–4 closed October 9; loop 1 reduced services beginning October 15 until snow limits access or January 1, whichever comes first. No water or garbage service in reduced season. Confirm before travel.',
    cost:'$22 nonelectric or $26 electric per night when full services are operating.',
    costDisplay:'$22 nonelectric / $26 electric per night in the full-service season.',
    costSourceName:'USDA Forest Service',costSourceUrl:cg,costCheckedDate:'2026-12-18',costCheckedYear:2026,costIsFree:false,costNeedsReview:false,
    popupNote:'Drive-in campground outside the wilderness. Check operator notices for dates and winter access.',
    verificationNotes:'2026 loop closures, camp amenities and summer fee confirmed from operator.',
    reviewSummary:'Separate developed campground; not the no-vehicle wilderness system.',
    locationPrecision:'Campground property; no individual pad or day-use launch.',
    exactCampsiteLocation:false,verificationStatus:'verified-current-federal-campground'});
})();

/* v23.1.299: free federal camping area, not a verified motor-route endpoint. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const id='mi-v231299-blue-joe-lake-camping-area';
  if(list.some(z=>z.id===id))return;
  const infra='https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0';
  const survey='https://mnfi.anr.msu.edu/reports/MNFI-Report-2019-10.pdf#page=18';
  const mvum='https://www.fs.usda.gov/sites/nfs/files/r09/hiawatha/publication/Hiawatha1_MVUM_e_size_Front_Munising_20250603_signed.pdf';
  const onx='https://www.onxmaps.com/offroad/trails/us/michigan/little-indian-ffr-2257-edq0m57oj6ov';
  const order='https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest';
  list.push({id,name:'Blue Joe Lake — primitive camping area',lat:46.198097,lng:-86.575639,stateCode:'MI',stateName:'Michigan',
    layer:'rustic',subtype:'named free primitive camping area',rawCategory:'Rustic / Primitive',categoryLabel:'Rustic / Primitive',layerLabel:'Rustic / Primitive',
    sourceFolder:'Hiawatha named camping areas',owner:'USDA Forest Service — Hiawatha National Forest',
    sourceName:'Forest Service facility 5105509 and documented Blue Joe Lake public-land access corridor',
    sourceUrl:infra,website:order,sourceUrls:[infra,survey,mvum,onx,order],
    description:'Named Forest Service no-fee camping area on Blue Joe Lake. Separate from nearby Cookson Lake campsites. This identifies the camping area, not a drive-up pad or boat launch.',
    access:'The named lake is reached in the Forest Road 2257 corridor. The last section to the camp was not verified for vehicles, trailers or overnight parking; use only posted open routes and existing camping areas. Do not navigate a vehicle to this point.',
    amenities:'Primitive; no potable water, toilets or other services confirmed. Pack out all waste.',
    cost:'No camping fee listed in Forest Service inventory.',costDisplay:'No camping fee listed in Forest Service inventory.',costIsFree:true,costNeedsReview:false,costSourceUrl:infra,
    season:'Check current Forest Service motor-use and access postings; no winter or road-condition claim.',
    siteForm:'named federal camping area',exactCampsiteLocation:false,locationPrecision:'Named agency camping-area locator, not a tent pad, boat ramp or approved vehicle endpoint.',
    reviewSummary:'Federal camping inventory matched to documented road corridor and named lake; exact last-mile vehicle access not established.',
    verificationStatus:'verified-named-federal-camping-area-vehicle-approach-unverified',verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.299',dataCorrectionDate:'2026-12-18'});
})();

/* v23.1.300: tighten the existing FR 3536 community camping-area guide. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const r=list.find(z=>z.id==='s955');
  if(!r)return;
  const camp='https://thedyrt.com/camping/michigan/usfs-3536';
  const mv='https://www.fs.usda.gov/sites/nfs/files/r09/hiawatha/publication/Hiawatha3_MVUM_e_size_Front_SaultSteMarie_20250603_signed.pdf';
  const county='https://www2.census.gov/geo/pvs/bas/bas24maps/st26_mi/cou/c26033_chippewa/BAS24C22603300000.pdf#page=13';
  const order='https://www.fs.usda.gov/r09/hiawatha/alerts/occupancy-and-use-within-hiawatha-national-forest';
  Object.assign(r,{name:'Forest Road 3536 — community-reported dispersed camping',subtype:'community-reported dispersed camping area',
    website:camp,sourceUrl:camp,sourceName:'Independent 2023 and 2025 camper reports, Forest Service motor vehicle map and occupancy order',
    sourceUrls:[camp,mv,county,order],siteForm:'approximate community camping-area guide',
    description:'Multiple campers have reported overnight stays along this forest-road area near M-28. The marker refers to the general corridor, not any particular pad or a designated public campground.',
    access:'Use only an open, posted Forest Service route and an existing eligible site. Visitors report deep sand; do not count on low-clearance or trailer access. Do not cross rock barriers, enter the old airfield or assume any concrete pad is open for overnight use.',
    amenities:'No services. Bring everything you need and pack out your waste.',showers:'No.',
    trailheads:'Not an airfield campsite, parking-area permit, or access guarantee.',
    season:'Verify current posted road restrictions and surface conditions. No winter route or plowing claim.',
    cost:'No campground fee reported for lawful dispersed camping in the area.',costDisplay:'Community reports no campground fee; restrictions and site eligibility still apply.',
    costSourceName:'Camper reports and Forest Service occupancy guidance',costSourceUrl:order,costIsFree:true,costNeedsReview:false,costCheckedDate:'2026-12-18',
    locationPrecision:'Community reference location for FR 3536; reports describe different pull-outs, not a shared GPS-verified camp pad.',
    exactCampsiteLocation:false,verificationStatus:'community-corroborated-corridor-posted-eligibility-required',
    reviewSummary:'Two dated stays in the corridor, no pinpoint pad repeated. Roads, old airfield and pull-outs must not be conflated.',
    verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.300',dataCorrectionDate:'2026-12-18'});
})();

/* v23.1.301: exact Leg Lake restrictions; distinguish the two paid sites from roadside claims. */
(function(){
  'use strict';
  const list=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(list))return;
  const r=list.find(z=>z.id==='s1072');
  if(!r)return;
  const rec='https://www.recreation.gov/camping/campgrounds/273355';
  const f='https://www.fs.usda.gov/r09/hiawatha/recreation/leg-lake-campsites';
  const a='https://www.recreation.gov/camping/campsites/103951';
  const b='https://www.recreation.gov/camping/campsites/103977';
  Object.assign(r,{
    website:rec,sourceUrl:rec,sourceName:'Recreation.gov facility and both individual site records',sourceUrls:[rec,a,b,f],
    description:'Two designated drive-in sites on Leg Lake. Reserve the specific site. The picnic table, fire ring and primitive toilet seen along Forest Road 2438 are consistent with Site 1, not a confirmed separate free campsite.',
    access:'From County Road 437, take FR 2438 for Site 1 (32-foot vehicle limit) or FR 2697 for Site 2 (20-foot limit). The launch by Site 2 is day use only.',
    amenities:'Primitive toilet at Site 1 only. No potable water or electric hookups. Pack out all trash.',
    season:'Both booking entries list December 1–April 30 closed, no walk-ins, and reservations at least a day in advance. Check current road conditions before travel.',
    cost:'Camping fee $8/night per Forest Service; advance booking may add fees.',
    costDisplay:'$8/night camping fee; see reservation terms.',costIsFree:false,costNeedsReview:false,costSourceUrl:rec,costCheckedDate:'2026-12-18',
    locationPrecision:'Existing Leg Lake camping-area reference, not a location for both individual sites or the boat launch.',exactCampsiteLocation:false,
    reviewSummary:'Two separate road approaches, capacities and winter restrictions verified. Do not treat the FR 2438 facilities as free dispersed camping.',
    verificationStatus:'verified-current-two-federal-reservation-sites',verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.301',dataCorrectionDate:'2026-12-18'});
})();

(function(){
  const row=window.CAMPING_STATE_DATA?.MI?.find(r=>r.id==='s556');
  if(!row)return;
  const chamber='https://www.curtismi.com/index.php?page=Where_To_Stay';
  Object.assign(row,{
    alternateNames:[...new Set([...(row.alternateNames||[]),'D&K Campground'])],
    description:'Private resort campground on Big Manistique Lake in Curtis with campsites and cabins. Also listed as D&K in the state campground-license roster (CG-1720).',
    sourceName:'Curtis Area Chamber of Commerce and Michigan EGLE campground licensing roster',
    sourceUrl:chamber,sourceUrls:[row.website,chamber],
    dataCorrectionVersion:'v23.1.302',dataCorrectionDate:'2026-12-18'});
})();

/* v23.1.303: license CG-1294; confirmed current transient camping and campground-area locator. */
(function(){
  const list=window.CAMPING_STATE_DATA?.MI;
  const id='mi-v231303-raber-bay-landing-campground';
  if(!Array.isArray(list)||list.some(r=>r.id===id))return;
  const operator='https://www.raberbaylanding.com/lodging';
  const visitor='https://www.michigan.org/property/raber-bay-landing';
  const parcels='https://storage.googleapis.com/rabertwp-map/qgis2web_2024_05_24-10_19_26_770482/index.html#18/46.11805/-84.05444';
  list.push({id,name:'Raber Bay Landing Campground',stateCode:'MI',stateName:'Michigan',lat:46.118054,lng:-84.054437,
    layer:'private',rawCategory:'Private',categoryLabel:'Private Campgrounds',layerLabel:'Private Campgrounds',subtype:'private waterfront campground',
    owner:'Private operator',siteForm:'campground',website:operator,sourceUrl:operator,sourceName:'Campground operator, state visitor listing, township parcels and EGLE CG-1294',sourceUrls:[operator,visitor,parcels],
    description:'Paid waterfront campground for tents and RVs on the St. Marys River near Goetzville. This marks the camping area, not the resort cabins, office or boat ramp.',
    access:'26816 South Raber Bay Drive, Goetzville. Check current site availability and rig fit with the operator.',
    amenities:'Operator lists 26.5 × 40 ft campsites, 30 amp, water, shower house, restrooms and dock slips.',
    cost:'Operator lists $55 nightly, $175 weekly, $300 monthly; confirm rate and booking before travel.',costDisplay:'$55/night as published; confirm with operator.',costSourceUrl:operator,costCheckedDate:'2026-12-18',costIsFree:false,costNeedsReview:false,
    locationPrecision:'Township parcel and aerial-verified campground area, not an individual pad or entrance.',exactCampsiteLocation:false,
    verificationStatus:'verified-current-license-and-public-visitor-campground',verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.303',dataCorrectionDate:'2026-12-18'});
})();

/* v23.1.304: restore Vagabond visitor campground and update current Nahma operation. */
(function(){
  const list=window.CAMPING_STATE_DATA?.MI;
  if(!Array.isArray(list))return;
  const id='mi-v231304-vagabond-resort-campground';
  const site='https://www.vagabondresort.com/campground--fishing.html';
  const verified={verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.304',dataCorrectionDate:'2026-12-18'};
  if(!list.some(r=>r.id===id))list.push({id,name:'Vagabond Resort & Campground',lat:45.869606,lng:-86.948478,
    stateCode:'MI',stateName:'Michigan',layer:'private',rawCategory:'Private',categoryLabel:'Private Campgrounds',layerLabel:'Private Campgrounds',
    subtype:'private rustic and full-hookup camping',owner:'Private operator',siteForm:'campground',exactCampsiteLocation:false,
    website:site,sourceUrl:site,sourceName:'Campground operator, destination map and EGLE CG-1362',
    sourceUrls:[site,'https://www.vagabondresort.com/maps--attractions.html','https://www.passport-america.com/forms/33rdEdition/States/Michigan.pdf#page=6','https://www.openstreetmap.org/node/2915928417'],
    description:'Paid tent, trailer and RV camping on the Stonington Peninsula. Private campground with both rustic and serviced sites, not the federal Little Bay de Noc campground.',
    access:'8935 County 513 T Road, Rapid River. Operator directions: three miles south of US-2 via County Road 513. Spot marks camping-area approach, not a pad or office.',
    amenities:'Rustic or 30 amp and full hookups by site, picnic table, fire pit, modern restroom/shower, water fill and dump station.',
    cost:'Published daily rates: $25 rustic, $35 electric, $40 water/electric and $45 full hookups. Confirm before travel.',
    costDisplay:'$25–$45 nightly as published; confirm for your dates.',costIsFree:false,costNeedsReview:false,costSourceUrl:site,costCheckedDate:'2026-12-18',
    locationPrecision:'Published campground access-area point corroborated by aerial; not a campsite pad.',
    verificationStatus:'verified-current-operator-and-license',...verified});
  const n=list.find(r=>r.id==='mi-v23199-nahma-resort-campground');
  if(n) {
    const official='https://nahmalakesidelanding.com/';
    const booking='https://www.campspot.com/park/nahma-lakeside-landing-campground-and-lodging-llc-nahma-mi';
    Object.assign(n,{name:'Nahma Lakeside Landing Campground & Lodging',
      alternateNames:['Nahma Resort Campground','Upper Peninsula Golf and Lake Resort','No-Nah-Ma Resort'],
      description:'Paid public campground and cabin lodging near Big Bay de Noc, at the historic Nahma Resort site. No separate campground for the old resort name.',
      website:official,sourceUrl:booking,sourceName:'Current campground operator, public booking and EGLE CG-1357',sourceUrls:[official,booking],
      amenities:'Booking inventory lists water/electric back-in RV sites and cabins; no tent sites listed. Check exact site size and utilities when reserving.',
      access:'13723 Main Street, Nahma. Use the operator reservation map for the campground entrance and assigned site.',
      cost:'Paid visitor campground; see live booking for current rates and fees.',costDisplay:'Paid; check booking for your dates.',costIsFree:false,costNeedsReview:false,costSourceUrl:booking,costCheckedDate:'2026-12-18',
      locationPrecision:'Existing campground-area marker with same operator address; not an assigned pad.',
      verificationStatus:'verified-current-operator-and-license',...verified});
  }
})();

/* v23.1.305: individually verified Wilderness Shores Area 4 on the Michigan bank. */
(function(){
  const list=window.CAMPING_STATE_DATA?.MI;
  const id='mi-v231305-menominee-wilderness-shores-area-4';
  if(!Array.isArray(list)||list.some(r=>r.id===id))return;
  const site='https://www.we-energies.com/environment/wilderness-shores';
  const map='https://www.we-energies.com/environment/pdf/wilderness-shores-se-area-map.pdf';
  list.push({id,name:'Wilderness Shores Recreation Area 4 (Chalk Hill)',lat:45.53936,lng:-87.80201,
    stateCode:'MI',stateName:'Michigan',layer:'private',rawCategory:'Private Campgrounds',categoryLabel:'Private Campgrounds',layerLabel:'Private Campgrounds',
    subtype:'utility-operated rustic campground',owner:'We Energies',siteForm:'campground',exactCampsiteLocation:false,
    website:site,sourceUrl:map,sourceName:'We Energies designated campground map and rules; mapped campsite footprint',sourceUrls:[map,site,'https://www.openstreetmap.org/way/1065874737'],
    description:'Four designated paid rustic campsites near Goodman Brook on the Michigan shore of the Menominee River. Distinct from Area 3 and the private Chalk Hills Campground.',
    access:'Use the operator’s southeast-area map and posted Michigan-side access. Do not route across a dam. Verify seasonal road conditions and vehicle fit; this is not an individual pad or boat ramp.',
    amenities:'Operator lists a toilet and nearby launch; no drinking water or hookups listed.',
    season:'Generally Memorial Day weekend through September 30; opening varies with conditions.',
    cost:'Operator publishes $15 per night for standard sites, with on-site registration. No dispersed overnight camping outside marked sites.',
    costDisplay:'$15/night standard site, pay and register on site.',costIsFree:false,costNeedsReview:false,costSourceUrl:site,costCheckedDate:'2026-12-18',
    locationPrecision:'Representative location inside named campground footprint, distinct from Goodman Brook launch.',
    verificationStatus:'verified-operator-and-mapped-camping-footprint',verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.305',dataCorrectionDate:'2026-12-18'});
})();

/* v23.1.309: individual western U.P. visitor campground matches, not boondocking. */
(function(){
  const list=window.CAMPING_STATE_DATA?.MI;
  if(!Array.isArray(list))return;
  const common={stateCode:'MI',stateName:'Michigan',layer:'private',rawCategory:'Private',categoryLabel:'Private Campgrounds',layerLabel:'Private Campgrounds',
    subtype:'private paid campground',owner:'Private operator',siteForm:'campground',costIsFree:false,exactCampsiteLocation:false,
    verificationStatus:'verified-license-paid-public-visitor-campground',verificationDate:'2026-12-18',dataCorrectionDate:'2026-12-18',dataCorrectionVersion:'v23.1.309'};
  const rows=[
    {id:'mi-v231309-union-river-big-bear-campground',name:'Union River Big Bear Campground',lat:46.8181578,lng:-89.6174041,
      description:'Privately operated paid tent and RV campground opposite the Lake Superior beach near the Porcupine Mountains entrance. Separate from every Union Bay state-park campground.',
      access:'35653 107th Engineers Memorial Highway near Silver City. Use site map and book a site sized for your rig; operator lists 20–36 ft limits by site.',
      amenities:'20/30/50 amp options, water and sewer by site, restrooms/showers, dump station and Wi-Fi.',
      cost:'Paid; see live booking for your dates. Operator lists a $6 reservation fee.',costNeedsReview:false,
      website:'https://unionriverbigbear.com/rates-sites/',sourceUrl:'https://unionriverbigbear.com/rates-sites/',costSourceUrl:'https://www.campspot.com/park/union-rivers-big-bear-campground',
      sourceName:'Operator site plan and booking, EGLE CG-2048',sourceUrls:['https://unionriverbigbear.com/rates-sites/','https://www.campspot.com/park/union-rivers-big-bear-campground','https://maps.app.goo.gl/yR63bB7UNfo1Xiqs5'],
      locationPrecision:'Operator-linked campground access area; not a specific site or the beach.'},
    {id:'mi-v231309-hoop-n-holler-rv-campground',name:'Hoop N Holler RV Campground',lat:46.56961,lng:-89.63317,
      description:'Small licensed paid campground attached to the tavern on northwestern Lake Gogebic, physically distinct from the tavern parking and lake access.',
      access:'115 Hoop N Holler Road, Merriweather. Confirm currently available visitor stays, campground access and rates with the operator before travel.',
      amenities:'Operator advertised eight full-hookup 50 amp sites in the Chamber publication; exact current service by site not confirmed.',
      cost:'Paid; current nightly rate and availability not published in the sources checked.',costNeedsReview:true,
      website:'https://www.lakegogebicarea.com/wp-content/uploads/2024/01/Lake-Gogebic-Times-2024.pdf#page=21',sourceUrl:'https://www.lakegogebicarea.com/wp-content/uploads/2024/01/Lake-Gogebic-Times-2024.pdf#page=21',
      sourceName:'Current EGLE CG-2042, operator chamber advertisement and mapped RV area',
      sourceUrls:['https://www.lakegogebicarea.com/wp-content/uploads/2024/01/Lake-Gogebic-Times-2024.pdf#page=21','https://maps.campendium.com/us/merriweather-mi/food-drink/hoopn-holler-tavern-rv-park-merriweather'],
      locationPrecision:'Aerial-confirmed representative RV camping area next to tavern; not an individual pad.'},
    {id:'mi-v231309-north-shore-campground-lac-vieux-desert',name:'North Shore Campground — Lac Vieux Desert',lat:46.158703,lng:-89.126232,
      description:'Licensed paid private campground on the Michigan shore of Lac Vieux Desert, not the Forest Service campground or a boat launch.',
      access:'E24885 Misery Bay Road, Watersmeet, via County Highway 210 / Indian Village Road. Follow operator directions for the final approach.',
      amenities:'Operator lists 46 wooded water/electric sites, bathhouse with showers, dump station and dock access.',
      cost:'Published campground rate $51 nightly; confirm current rates and site terms before travel.',
      costDisplay:'$51/night as published; confirm current rate.',costNeedsReview:false,costCheckedDate:'2026-12-18',costSourceUrl:'https://exploringthenorth.com/campnorth/shore.html',
      website:'https://exploringthenorth.com/campnorth/shore.html',sourceUrl:'https://exploringthenorth.com/campnorth/shore.html',
      sourceName:'Operator-facing visitor listing, western U.P. tourism, EGLE CG-1414',sourceUrls:['https://exploringthenorth.com/campnorth/shore.html','https://www.uptravel.com/listing/north-shore-campground/5691/','https://www.allstays.com/Campgrounds-details/48438.htm'],
      locationPrecision:'Named campground locator on its aerial-verified RV loops, not an individual pad.'}
  ];
  for(const r of rows)if(!list.some(x=>x.id===r.id))list.push({...common,...r});
})();

/* v23.1.310: one private camping area and one current free tent campground correction. */
(function(){
  const list=window.CAMPING_STATE_DATA?.MI;
  if(!Array.isArray(list))return;
  const checked={verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.310',dataCorrectionDate:'2026-12-18'};
  const id='mi-v231310-timbers-resort-campground';
  const operator='https://www.thetimbersresort.com/timbers-resort/cabins/';
  if(!list.some(r=>r.id===id)) list.push({id,name:'Timbers Resort Waterfront Camping',lat:46.589831,lng:-89.579370,
    stateCode:'MI',stateName:'Michigan',layer:'private',rawCategory:'Private',categoryLabel:'Private Campgrounds',layerLabel:'Private Campgrounds',
    owner:'Private operator',siteForm:'campground',subtype:'powered waterfront tent and RV camping',exactCampsiteLocation:false,
    description:'Small paid, first-come waterfront RV and tent camping area at a private resort near Bergland. This is not Bergland Township Park.',
    access:'34275 M-28, Bergland. Check waterfront site availability and vehicle fit with resort staff; the campground is at the lake end of the resort, not its highway entrance.',
    amenities:'The operator identifies four waterfront lots with electric service.',
    cost:'Paid; confirm current camping rates with the operator.',costIsFree:false,costNeedsReview:true,
    locationPrecision:'Representative location at the resort waterfront camping area; not a specific power pedestal, cabin, launch or site assignment.',
    website:operator,sourceUrl:operator,sourceName:'First-party resort camping description, address and aerial corroboration',
    sourceUrls:[operator,'https://www.thetimbersresort.com/about-us/','https://www.thetimbersresort.com/location/','https://mapcarta.com/N7282495080'],
    verificationStatus:'verified-operator-and-waterfront-camping-area',...checked});
  const m=list.find(r=>r.id==='mi-v231116-mcdonald-lake-county-park-rustic-sites');
  if(!m)return;
  const county='https://www.gogebicforestryandparks.com/mcdonald-lake-county-park';
  Object.assign(m,{website:county,sourceUrl:county,sourceName:'Gogebic County Forestry and Parks',
    description:'Four designated free tent-only campsites, first come. The county describes three shoreline sites with tent pads and fire rings, and a separate island option without pads or rings.',
    access:'McDonald Dam Road, Ironwood. The map marker represents the campground area. Do not treat any of the tent sites, day-use parking or launch as a place to sleep in a vehicle or RV.',
    amenities:'County lists a day-use vault toilet, fishing dock, kayak and boat launch options and a picnic area; do not assume campsite facilities.',
    cost:'Free designated tent camping; first come, first served.',costDisplay:'Free; no reservation required, tents only.',costIsFree:true,costNeedsReview:false,costSourceUrl:county,costCheckedDate:'2026-12-18',
    season:'At most seven nights per 30-day period during the county-defined operating season. Check current opening before traveling.',
    locationPrecision:'Existing campground-area point; not a gate or individual tent pad.',
    reviewSummary:'County confirms the free fee status, tent-only use and overnight limit. No vehicle camping inferred.',
    verificationStatus:'verified-current-county-tent-only-camping',...checked});
})();

/* v23.1.311: three named visitor campgrounds from Baraga and Keweenaw. */
(function(){
  const list=window.CAMPING_STATE_DATA?.MI;
  if(!Array.isArray(list))return;
  const common={stateCode:'MI',stateName:'Michigan',layer:'private',rawCategory:'Private',categoryLabel:'Private Campgrounds',layerLabel:'Private Campgrounds',
    subtype:'private paid campground',owner:'Private operator',siteForm:'campground',costIsFree:false,exactCampsiteLocation:false,
    verificationStatus:'verified-license-paid-public-visitor-campground',verificationDate:'2026-12-18',dataCorrectionDate:'2026-12-18',dataCorrectionVersion:'v23.1.311'};
  const rows=[
    {id:'mi-v231311-witz-marina-campground',name:'Witz Marina Campground',lat:46.886687,lng:-88.210481,
      description:'Paid campground at Witz Marina near Skanee. The camping area is distinct from the marina basin, ramp and any township strips.',
      access:'12793 Witz Road, Skanee. Follow designated campground access around the basin; confirm site, vehicle fit and seasonal conditions.',
      amenities:'County lists 50 campsites; waterways guide notes tent camping and restrooms. Check current hookups and services independently.',
      cost:'Paid; confirm current fees and availability. No winter access implied.',costNeedsReview:true,
      website:'https://www.michiganwatertrails.org/location.asp?aid=310&ait=av',sourceUrl:'https://www.baragacountytourism.org/attractions',
      sourceName:'Arvon Township, Baraga visitor inventory, aerial and EGLE CG-1096',
      sourceUrls:['https://arvontownship.org/township-businesses/','https://www.baragacountytourism.org/attractions','https://www.michiganwatertrails.org/location.asp?aid=310&ait=av'],
      locationPrecision:'Representative point in the visible campground row, not a boat launch or individual pad.'},
    {id:'mi-v231311-dockside-resort-gay-campground',name:'Dockside Resort Campground — Gay',lat:47.232175,lng:-88.144650,
      description:'Small paid waterfront campground at the west end of Dockside Resort near Gay, Michigan. Not the nearby public park or a free marina overnight lot.',
      access:'1180 Gay Lac La Belle Road, Lake Linden mailing address. Contact the operator for exact campground space, winter availability and reservations.',
      amenities:'Operator lists five full hookup sites, tent camping, restrooms and showers. It advertises winter camping by arrangement with electrical service.',
      cost:'Operator lists $10/person for tents or winter camping, and $45–$55 for summer hookups; confirm current rate.',
      costDisplay:'Published: $10/person tents or winter; $45–$55 hookup sites.',costNeedsReview:false,costCheckedDate:'2026-12-18',
      website:'https://www.docksideresortofmi.com/camp',sourceUrl:'https://www.docksideresortofmi.com/camp',costSourceUrl:'https://www.docksideresortofmi.com/camp',
      sourceName:'Operator campground details, aerial and EGLE CG-1618',
      sourceUrls:['https://www.docksideresortofmi.com/camp','https://www.docksideresortofmi.com/about','https://mapcarta.com/W1163037104'],
      locationPrecision:'Representative of the west-end campground, not harbor office, boat ramp or exact hookup site.'},
    {id:'mi-v231311-mount-bohemia-winter-campground',name:'Mount Bohemia Winter Campground',lat:47.388008,lng:-88.023964,
      subtype:'private winter-only reserved camping',
      description:'Paid winter-only campground at Mount Bohemia. The operator marks specific camping spaces around the edges of the base parking area; general parking is not permission to camp.',
      access:'6532 Lac La Belle Road. Reserve a numbered camping space and use the operator plan. Confirm vehicle dimensions and check-in rules; no pets.',
      amenities:'Operator lists a portable toilet and water spigot; check seasonal services before travel.',
      season:'Winter only. Reserve and confirm dates with operator.',
      cost:'$25 per space as published; reserve. Do not use unassigned parking or the unloading zone.',
      costDisplay:'$25, reserved winter camping only.',costNeedsReview:false,costCheckedDate:'2026-12-18',
      website:'https://www.mtbohemia.com/camping/',sourceUrl:'https://www.mtbohemia.com/camping/',costSourceUrl:'https://www.mtbohemia.com/camping/',
      sourceName:'Operator camping rules and site plan, aerial and EGLE CG-1617',
      sourceUrls:['https://www.mtbohemia.com/camping/','https://www.mtbohemia.com/wp-content/uploads/2023/01/BOHEMIA-Campground-map-010623.png'],
      locationPrecision:'Designated winter campground area on operator plan; not an assigned space, summit or office.'}
  ];
  for(const r of rows)if(!list.some(x=>x.id===r.id))list.push({...common,...r});
})();

/* v23.1.313: four mapped Iron campgrounds and refresh the existing Houghton record. */
(function(){
  const list=window.CAMPING_STATE_DATA?.MI;
  if(!Array.isArray(list))return;
  const additions=[
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "county": "Iron",
    "siteForm": "campground",
    "exactCampsiteLocation": false,
    "costIsFree": false,
    "verificationStatus": "verified-public-visitor-camping-and-footprint",
    "verificationDate": "2026-12-18",
    "dataCorrectionDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.313",
    "id": "mi-v231313-iron-sunset-lake-campground",
    "name": "Sunset Lake Campground — Bates Township",
    "lat": 46.12987,
    "lng": -88.58655,
    "owner": "Bates Township",
    "subtype": "designated rustic campground",
    "layer": "local",
    "rawCategory": "local rustic",
    "categoryLabel": "Local Campgrounds",
    "layerLabel": "Local campgrounds",
    "description": "Paid designated camping in Bates Township Park beside Sunset Lake. This is not a dispersed campsite or the Lake Emily boat access.",
    "access": "128 W Park Drive, Iron River mailing address. Follow park signs to the campground loop south of the boat launch and east of the ballfield. Reserve through the township.",
    "amenities": "Restrooms and showers identified in the township’s park plan, with beach, pavilion, playground and boating access nearby.",
    "cost": "Township lists $20/night. Reservations by telephone; rates subject to change.",
    "costNeedsReview": false,
    "season": "Confirm campground dates and availability with the township.",
    "website": "https://www.batestownship.com/parks-and-recreation/",
    "sourceUrl": "https://www.batestownship.com/parks-and-recreation/",
    "sourceUrls": [
      "https://www.batestownship.com/parks-and-recreation/",
      "https://www.batestownship.com/wp-content/uploads/2025/02/Recreation-Plan.pdf#page=20",
      "https://app.powerbigov.us/view?r=eyJrIjoiZjQ1MTFlYjAtNzQ0My00ODgxLTk4MWMtYzM1ODA4OWMzNjdiIiwidCI6ImQ1ZmI3MDg3LTM3NzctNDJhZC05NjZhLTg5MmVmNDcyMjVkMSJ9",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Current operator camping information and mapped campground vicinity",
    "locationPrecision": "Representative campground loop matched from the township’s 2024–28 Figure 2 and Michigan aerial. Not the beach, ramp, or an individual pad.",
    "costSourceUrl": "https://www.batestownship.com/parks-and-recreation/",
    "costCheckedDate": "2026-12-18"
  },
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "county": "Iron",
    "siteForm": "campground",
    "exactCampsiteLocation": false,
    "costIsFree": false,
    "verificationStatus": "verified-public-visitor-camping-and-footprint",
    "verificationDate": "2026-12-18",
    "dataCorrectionDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.313",
    "id": "mi-v231313-iron-dawson-lake-campground",
    "name": "Dawson Lake Campground — Mansfield Township",
    "lat": 46.07828,
    "lng": -88.18317,
    "owner": "Mansfield Township",
    "subtype": "designated rustic campground",
    "layer": "local",
    "rawCategory": "local rustic",
    "categoryLabel": "Local Campgrounds",
    "layerLabel": "Local campgrounds",
    "description": "The township’s paid campground has 18 designated wooded campsites for tents and RVs. Distinct from its other park and from the WE Energies Michigamme Reservoir sites.",
    "access": "Follow Mansfield Township wayfinding to Dawson Lake Park. The pin represents the park camping approach behind the lakeside recreation area; verify current dates, parking and trailer fit with the township.",
    "amenities": "The township lists three vault toilets, swimming, boat launch, a pavilion and a playground; no hookup promise.",
    "cost": "Paid overnight camping; ask the township for current rates and instructions.",
    "costNeedsReview": true,
    "season": "Confirm dates before travel.",
    "website": "https://mansfieldtownship.org/PDF/MasterPlan.pdf#page=12",
    "sourceUrl": "https://mansfieldtownship.org/PDF/MasterPlan.pdf#page=12",
    "sourceUrls": [
      "https://mansfieldtownship.org/PDF/MasterPlan.pdf#page=12",
      "https://mansfieldtownship.org/PDF/Recreation-Plan.pdf",
      "https://mansfieldtownship.org/recreation.htm",
      "https://mapcarta.com/26613534",
      "https://app.powerbigov.us/view?r=eyJrIjoiZjQ1MTFlYjAtNzQ0My00ODgxLTk4MWMtYzM1ODA4OWMzNjdiIiwidCI6ImQ1ZmI3MDg3LTM3NzctNDJhZC05NjZhLTg5MmVmNDcyMjVkMSJ9",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Current operator camping information and mapped campground vicinity",
    "locationPrecision": "Representative campground access lane from named park locator, town planning documents and aerial; not a launch or pad."
  },
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "county": "Iron",
    "siteForm": "campground",
    "exactCampsiteLocation": false,
    "costIsFree": false,
    "verificationStatus": "verified-public-visitor-camping-and-footprint",
    "verificationDate": "2026-12-18",
    "dataCorrectionDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.313",
    "id": "mi-v231313-iron-paint-river-hills",
    "name": "Paint River Hills Campground and Cabins",
    "lat": 46.10273,
    "lng": -88.33352,
    "owner": "Private operator",
    "subtype": "private RV and tent campground",
    "layer": "private",
    "rawCategory": "private campground",
    "categoryLabel": "Private Campgrounds",
    "layerLabel": "Private Campgrounds",
    "description": "Paid private camping on the bluff over the Paint River in Crystal Falls. Tent and RV sites, pull-through options and rental cabins; no boat access from the campground.",
    "access": "220 Railway Street, Crystal Falls. Book with the operator; verify site fit and service.",
    "amenities": "Operator lists showers, 18 RV/tent sites, 10 pull-through sites (four full hookups), Wi-Fi and a riverside trail.",
    "cost": "Paid, with advance payment for reservations; confirm your nightly rate.",
    "costNeedsReview": true,
    "season": "Operator expects to reopen in early May 2027.",
    "website": "https://www.prhcamp.com/",
    "sourceUrl": "https://www.prhcamp.com/",
    "sourceUrls": [
      "https://www.prhcamp.com/",
      "https://www.openstreetmap.org/node/2907829987",
      "https://app.powerbigov.us/view?r=eyJrIjoiZjQ1MTFlYjAtNzQ0My00ODgxLTk4MWMtYzM1ODA4OWMzNjdiIiwidCI6ImQ1ZmI3MDg3LTM3NzctNDJhZC05NjZhLTg5MmVmNDcyMjVkMSJ9",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Current operator camping information and mapped campground vicinity",
    "locationPrecision": "Named campsite locator confirmed inside visible operator campground rows; not a river access point."
  },
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "county": "Iron",
    "siteForm": "campground",
    "exactCampsiteLocation": false,
    "costIsFree": false,
    "verificationStatus": "verified-public-visitor-camping-and-footprint",
    "verificationDate": "2026-12-18",
    "dataCorrectionDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.313",
    "id": "mi-v231313-iron-gibson-lake-campground",
    "name": "Gibson Lake Campground — Crystal Falls Township",
    "lat": 46.20002,
    "lng": -88.43704,
    "owner": "Crystal Falls Township",
    "subtype": "designated rustic campground",
    "layer": "local",
    "rawCategory": "local rustic",
    "categoryLabel": "Local Campgrounds",
    "layerLabel": "Local campgrounds",
    "description": "Paid designated rustic camping at Gibson Lake Township Park. Township rules supersede directory claims that it is free.",
    "access": "Use signed park access near Amasa and only occupied designated sites. Campground vicinity marker, not a beach, launch or individual site.",
    "amenities": "Township lists bathrooms, registration by the changing house and fires only in provided fire pits. Do not assume hookups.",
    "cost": "$15/night; register and pay on arrival, exact cash or check.",
    "costNeedsReview": false,
    "season": "Sites close October 1; limits apply, including at most 15 consecutive nights.",
    "website": "https://crystalfallstownship.org/parks-recreation/",
    "sourceUrl": "https://crystalfallstownship.org/parks-recreation/",
    "sourceUrls": [
      "https://crystalfallstownship.org/parks-recreation/",
      "https://crystalfallstownship.org/wp-content/uploads/2026/07/Gibson-Lake-Camping-Rules.pdf",
      "https://outdoormichigan.org/feature/14543",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Current operator camping information and mapped campground vicinity",
    "locationPrecision": "Published campground vicinity corroborated by Michigan aerial and township materials; use signed camp positions.",
    "costSourceUrl": "https://crystalfallstownship.org/parks-recreation/",
    "costCheckedDate": "2026-12-18"
  }
];
  for(const site of additions) if(!list.some(row=>row.id===site.id))list.push(site);
  const hou=list.find(row=>row.id==='s1058');
  if(hou){
    const city='https://www.cityofhoughton.com/rv-park/';
    Object.assign(hou,{website:city,sourceUrl:city,costSourceUrl:city,costCheckedDate:'2026-12-18',
      cost:'City publishes $60/night, $60 nonrefundable deposit not credited toward the camping fee; telephone reservations only.',
      costDisplay:'$60/night plus published deposit terms; see City page.',costIsFree:false,costNeedsReview:false,
      season:'City says reopen May 1, 2027. Check telephone reservation availability.',
      reviewSummary:'EGLE CG-1463 Raymond Kestner RV Park is this city campground, not an extra pin or a beach camping site.',
      verificationDate:'2026-12-18',dataCorrectionVersion:'v23.1.313',dataCorrectionDate:'2026-12-18'});
  }
})();

/* v23.1.314: distinguish Stambaugh Township campground from launch and namesake. */
(function(){
  const list=window.CAMPING_STATE_DATA?.MI;
  if(!Array.isArray(list))return;
  const site={
  "id": "mi-v231314-iron-holmes-little-smokey-campground",
  "name": "Holmes Park Campground — Little Smokey Lake",
  "lat": 46.08776,
  "lng": -88.92914,
  "stateCode": "MI",
  "stateName": "Michigan",
  "county": "Iron",
  "layer": "local",
  "rawCategory": "local rustic",
  "categoryLabel": "Local Campgrounds",
  "layerLabel": "Local campgrounds",
  "owner": "Stambaugh Township",
  "siteForm": "campground",
  "exactCampsiteLocation": false,
  "subtype": "designated rustic campground",
  "description": "Small public rustic campground on the northwest shore of Little Smokey Lake. Not the separately named Holmes Lake Park in Mastodon Township or the larger Smoky Lake on the state line.",
  "access": "Township park on Little Smokey Lake. Use signed park access and the gravel campground drives, not the boat launch. Verify current road conditions, space and campground availability.",
  "amenities": "Historic township site plan depicts four numbered rustic sites, including a host site, plus fire rings, picnic tables, pit toilet and a nearby small unimproved launch. Confirm currently available sites before travel.",
  "cost": "Fee campground; township plan shows a payment station. Current fee amount not confirmed.",
  "costIsFree": false,
  "costNeedsReview": true,
  "season": "Confirm current dates with the township. No promise of snow clearing or winter camping.",
  "locationPrecision": "Representative part of campground loop confirmed by township plan and Michigan aerial, not the launch or a pad.",
  "website": "https://stambaughtownship.org/parks-and-recreation/",
  "sourceUrl": "https://stambaughtownship.org/parks-and-recreation/",
  "sourceUrls": [
    "https://stambaughtownship.org/parks-and-recreation/",
    "https://stambaughtownship.org/PDF/1702677-Stambaugh_5-Year_Rec_Plan_DRAFT_010518.pdf#page=17",
    "https://openboatlaunch.org/launch/little-smoky-lake-boat-launch-mi/",
    "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
  ],
  "sourceName": "Stambaugh Township current park page, historic campground site plan and Michigan aerial",
  "verificationStatus": "verified-current-township-campground-and-location",
  "verificationDate": "2026-12-18",
  "dataCorrectionVersion": "v23.1.314",
  "dataCorrectionDate": "2026-12-18"
};
  if(!list.some(row=>row.id===site.id))list.push(site);
})();

/* v23.1.315: six visitor campgrounds (one voluntary-donation), not parking pins. */
(function(){
  const list=window.CAMPING_STATE_DATA?.MI;
  if(!Array.isArray(list))return;
  const additions=[
  {
    "id": "mi-v231315-dickinson-norway-lake-felch",
    "name": "Norway Lake Park Campground — Felch Township",
    "stateCode": "MI",
    "stateName": "Michigan",
    "county": "Dickinson",
    "lat": 46.06791,
    "lng": -87.83196,
    "website": "https://felchtownship.gov/recreation/",
    "sourceUrl": "https://felchtownship.gov/recreation/",
    "sourceUrls": [
      "https://felchtownship.gov/recreation/",
      "https://felchtownship.gov/wp-content/uploads/2025/10/2022-2027-Felch-Township-Recreation-Plan.pdf#page=13",
      "https://outdoormichigan.org/feature/11541",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Camping operator or local public inventory, licensed campground source when applicable, and aerial/official location evidence",
    "description": "Paid township camping on the eastern side of County Road 581. This is not the Ottawa National Forest campground of the same name in Iron County or nearby Gene’s Pond.",
    "access": "County Road 581 north of Felch. Follow the signed campground entrance east of the road; the beach and launch are on the west side.",
    "amenities": "Township confirms 20 electric sites, no water or sewer hookups, a pump house and first-come, on-site registration.",
    "cost": "Paid; confirm the current rate at the campground.",
    "costDisplay": "Paid; confirm the current rate at the campground.",
    "costSourceUrl": "https://felchtownship.gov/recreation/",
    "costIsFree": false,
    "costNeedsReview": true,
    "verificationStatus": "verified-named-campground-and-representative-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.315",
    "owner": "Felch Township",
    "siteForm": "campground",
    "layer": "local",
    "categoryLabel": "Local Campgrounds",
    "rawCategory": "local campground",
    "exactCampsiteLocation": false,
    "locationPrecision": "Representative of the east-side camping vicinity shown in the township plan, not a numbered pad or the west-side launch.",
    "season": "Ask the operator about current operating dates and access; no promise of winter access."
  },
  {
    "id": "mi-v231315-dickinson-stromberg",
    "name": "Stromberg Park Campground — Hardwood Impoundment",
    "stateCode": "MI",
    "stateName": "Michigan",
    "county": "Dickinson",
    "lat": 45.9731,
    "lng": -87.67932,
    "website": "https://www.ironmountain.org/stay/places-to-stay/camping/",
    "sourceUrl": "https://www.ironmountain.org/stay/places-to-stay/camping/",
    "sourceUrls": [
      "https://www.ironmountain.org/stay/places-to-stay/camping/",
      "https://thedyrt.com/camping/michigan/stromberg-park",
      "https://outdoormichigan.org/feature/11545",
      "https://didhd.org/campgrounds",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Camping operator or local public inventory, licensed campground source when applicable, and aerial/official location evidence",
    "description": "Paid, designated small public camping area near Foster City on Hardwood Impoundment. It is not the boat-launch parking lot, nor permission to camp on other reservoir shores.",
    "access": "Follow signed park access from the Foster City area. This campground-area pin is not an assigned site or a turn-by-turn driveway; verify large rig fit.",
    "amenities": "County tourism lists toilets and potable water. Local descriptions disagree on site count and electric hookups, so verify service before relying on it.",
    "cost": "Paid per firsthand overnight reports; confirm posted rates.",
    "costDisplay": "Paid per firsthand overnight reports; confirm posted rates.",
    "costSourceUrl": "https://www.ironmountain.org/stay/places-to-stay/camping/",
    "costIsFree": false,
    "costNeedsReview": true,
    "verificationStatus": "verified-named-campground-and-representative-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.315",
    "owner": "Local public campground",
    "siteForm": "campground",
    "layer": "local",
    "categoryLabel": "Local Campgrounds",
    "rawCategory": "local campground",
    "exactCampsiteLocation": false,
    "locationPrecision": "Representative park camping access vicinity inland of the launch, not an individual pad.",
    "season": "Ask the operator about current operating dates and access; no promise of winter access."
  },
  {
    "id": "mi-v231315-dickinson-silver-lake-channing",
    "name": "Silver Lake Resort Campground — Channing",
    "stateCode": "MI",
    "stateName": "Michigan",
    "county": "Dickinson",
    "lat": 46.19885,
    "lng": -88.02086,
    "website": "https://www.michigan.org/property/silver-lake-resort",
    "sourceUrl": "https://www.michigan.org/property/silver-lake-resort",
    "sourceUrls": [
      "https://www.michigan.org/property/silver-lake-resort",
      "https://www.openstreetmap.org/way/1238643335",
      "https://maps.campendium.com/us/channing-mi/food-drink/silver-lake-resort-channing",
      "https://didhd.org/campgrounds",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Camping operator or local public inventory, licensed campground source when applicable, and aerial/official location evidence",
    "description": "Paid private camping at Silver Lake Resort near Channing. Not the similarly named Silver Lake campground at the Lake Michigan dunes.",
    "access": "N13195 M-95, Channing. The camping runs behind the roadside resort business and is separate from the public boat launch; confirm bookings and dates.",
    "amenities": "Visitor and operator-facing listings report rustic and hookup sites; confirm current services by site.",
    "cost": "Paid; current nightly fees not independently verified.",
    "costDisplay": "Paid; current nightly fees not independently verified.",
    "costSourceUrl": "https://www.michigan.org/property/silver-lake-resort",
    "costIsFree": false,
    "costNeedsReview": true,
    "verificationStatus": "verified-named-campground-and-representative-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.315",
    "owner": "Private operator",
    "siteForm": "campground",
    "layer": "private",
    "categoryLabel": "Private Campgrounds",
    "rawCategory": "private campground",
    "exactCampsiteLocation": false,
    "locationPrecision": "Named campground footprint with visible RV rows in Michigan aerial.",
    "season": "Ask the operator about current operating dates and access; no promise of winter access."
  },
  {
    "id": "mi-v231315-dickinson-fairgrounds-norway",
    "name": "Dickinson County Fairgrounds Campground",
    "stateCode": "MI",
    "stateName": "Michigan",
    "county": "Dickinson",
    "lat": 45.7701,
    "lng": -87.9056,
    "website": "https://www.dickinsoncountyfair.com/",
    "sourceUrl": "https://www.dickinsoncountyfair.com/",
    "sourceUrls": [
      "https://www.dickinsoncountyfair.com/",
      "https://www.norwaymi.com/trailheads/biggest-little-fair-in-the-up-norway-michigan",
      "https://www.michigan.org/property/dickinson-county-fairgrounds",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Camping operator or local public inventory, licensed campground source when applicable, and aerial/official location evidence",
    "description": "Paid campground at the county fair property in Norway. Local Downtown Norway describes seasonal daily, weekly and monthly stays. Fair-week spaces have separate arrangements; confirm before arrival, particularly around events.",
    "access": "N1476 US-8, Norway. Follow the fair operator’s instructions for the campground south of the main fair facilities, not the fair entrance or racetrack apron.",
    "amenities": "Local public information and equestrian association list utility hookups. Ask the operator which facilities are offered for your stay.",
    "cost": "Paid; rates and eligibility vary with the dates and events.",
    "costDisplay": "Paid; rates and eligibility vary with the dates and events.",
    "costSourceUrl": "https://www.dickinsoncountyfair.com/",
    "costIsFree": false,
    "costNeedsReview": true,
    "verificationStatus": "verified-named-campground-and-representative-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.315",
    "owner": "Dickinson County Fairgrounds",
    "siteForm": "campground",
    "layer": "local",
    "categoryLabel": "Local Campgrounds",
    "rawCategory": "local campground",
    "exactCampsiteLocation": false,
    "locationPrecision": "Representative southern campground zone corroborated by local description and aerial; not a numbered site or parking aisle.",
    "season": "Ask the operator about current operating dates and access; no promise of winter access."
  },
  {
    "id": "mi-v231315-marquette-northern-lights-republic",
    "name": "Northern Lights Campground — Republic",
    "stateCode": "MI",
    "stateName": "Michigan",
    "county": "Marquette",
    "lat": 46.40506,
    "lng": -87.98256,
    "website": "https://www.republicmichigan.com/organizations/campgrounds/northern-lights-campground/",
    "sourceUrl": "https://www.republicmichigan.com/organizations/campgrounds/northern-lights-campground/",
    "sourceUrls": [
      "https://www.republicmichigan.com/organizations/campgrounds/northern-lights-campground/",
      "https://www.roverpass.com/c/northern-lights-campground-republic-mi/",
      "https://www.openstreetmap.org/way/1037286558",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Camping operator or local public inventory, licensed campground source when applicable, and aerial/official location evidence",
    "description": "Paid township tent and RV camping between the Michigamme River and School Lake. Not the separate $10 tenting area at Republic Beach or Moose Rapids.",
    "access": "Park City Road, North Republic. Book the correct site type and follow campground signs.",
    "amenities": "Township offers designated tent and RV sites; site utilities vary, so check reservations.",
    "cost": "Paid; use the township’s booking link for current rates.",
    "costDisplay": "Paid; use the township’s booking link for current rates.",
    "costSourceUrl": "https://www.republicmichigan.com/organizations/campgrounds/northern-lights-campground/",
    "costIsFree": false,
    "costNeedsReview": true,
    "verificationStatus": "verified-named-campground-and-representative-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.315",
    "owner": "Republic Township",
    "siteForm": "campground",
    "layer": "local",
    "categoryLabel": "Local Campgrounds",
    "rawCategory": "local campground",
    "exactCampsiteLocation": false,
    "locationPrecision": "Named campsite polygon matches the developed camping lanes in Michigan aerial.",
    "season": "Ask the operator about current operating dates and access; no promise of winter access."
  },
  {
    "id": "mi-v231315-marquette-moose-rapids-republic",
    "name": "Moose Rapids Campground — Republic Township",
    "stateCode": "MI",
    "stateName": "Michigan",
    "county": "Marquette",
    "lat": 46.45773,
    "lng": -88.07299,
    "website": "https://www.republicmichigan.com/organizations/campgrounds/moose-rapids-campground/",
    "sourceUrl": "https://www.republicmichigan.com/organizations/campgrounds/moose-rapids-campground/",
    "sourceUrls": [
      "https://www.republicmichigan.com/organizations/campgrounds/moose-rapids-campground/",
      "https://takethetruck.squarespace.com/blog/free-camping-michigan-up",
      "https://thedyrt.com/camping/michigan/near/republic",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Camping operator or local public inventory, licensed campground source when applicable, and aerial/official location evidence",
    "description": "No mandatory camping fee in the township’s rules; it recommends a donation for operating the campground. Designated rustic sites only, not unrestricted boondocking or canoe-launch overnight parking.",
    "access": "West of Republic on River Road / County Road LG. Follow posted signs and assess rough surfaces, rig fit and season before attempting access.",
    "amenities": "Primitive camping; do not assume utility hookups. Township rules limit one camping unit per site, up to 21 consecutive days and 35 total per year, with a minimum seven-day break and no more than two sessions.",
    "cost": "No mandatory fee; township requests a voluntary donation.",
    "costDisplay": "No mandatory fee; township requests a voluntary donation.",
    "costSourceUrl": "https://www.republicmichigan.com/organizations/campgrounds/moose-rapids-campground/",
    "costIsFree": true,
    "costNeedsReview": false,
    "verificationStatus": "verified-named-campground-and-representative-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.315",
    "owner": "Republic Township",
    "siteForm": "campground",
    "layer": "rustic",
    "categoryLabel": "Rustic / Primitive",
    "rawCategory": "designated rustic campground",
    "exactCampsiteLocation": false,
    "locationPrecision": "Representative established camping drive south of Moose Rapids, corroborated by aerial, township confirmation and independent campers.",
    "season": "Ask the operator about current operating dates and access; no promise of winter access.",
    "costCheckedDate": "2026-12-18"
  }
];
  for(const r of additions) if(!list.some(x=>x.id===r.id))list.push(r);
})();

/* v23.1.317: three licensed visitor facility omissions, not boondocking. */
(function(){
  const list=window.CAMPING_STATE_DATA?.MI;
  if(!Array.isArray(list))return;
  const additions=[
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "layer": "private",
    "rawCategory": "private campground",
    "layerLabel": "Private Campgrounds",
    "categoryLabel": "Private Campgrounds",
    "owner": "Private operator",
    "siteForm": "campground",
    "exactCampsiteLocation": false,
    "subtype": "paid tent and RV campground",
    "costIsFree": false,
    "costNeedsReview": true,
    "verificationStatus": "verified-licensed-visitor-camping-and-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.317",
    "dataCorrectionDate": "2026-12-18",
    "id": "mi-v231317-schoolcraft-jack-pine-lodge",
    "name": "Jack Pine Lodge Campground",
    "county": "Schoolcraft",
    "lat": 46.15192,
    "lng": -86.39382,
    "website": "https://www.jackpinelodgeup.com/index.php?page=Home",
    "sourceUrl": "https://www.jackpinelodgeup.com/index.php?page=Home",
    "sourceUrls": [
      "https://www.jackpinelodgeup.com/index.php?page=Home",
      "https://www.michiganrvandcampgrounds.org/member-info/jack-pine-lodge-and-campground/",
      "https://www.openstreetmap.org/node/7779184515",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Michigan active campground license, operator or regional visitor evidence and state aerial",
    "description": "Paid private visitor campground next to its lodge and the Haywire trail in Schoolcraft County, not the federal Jackpine Lake dispersed campsite or the ORV parking lot.",
    "access": "5350N State Highway M-94 north of Manistique, use the operator’s campground check-in and signed lanes north of the road.",
    "amenities": "Published water and electric sites, many full hookups, showers and lodge/camp store; verify exact setup by site.",
    "season": "Industry listing reports roughly early May to late October; check current operating dates.",
    "locationPrecision": "Named campground point in actual signed campground footprint, aerial corroborated. No particular site implied.",
    "cost": "Paid; confirm current fees and dates with the operator."
  },
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "layer": "private",
    "rawCategory": "private campground",
    "layerLabel": "Private Campgrounds",
    "categoryLabel": "Private Campgrounds",
    "owner": "Private operator",
    "siteForm": "campground",
    "exactCampsiteLocation": false,
    "subtype": "paid tent and RV campground",
    "costIsFree": false,
    "costNeedsReview": true,
    "verificationStatus": "verified-licensed-visitor-camping-and-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.317",
    "dataCorrectionDate": "2026-12-18",
    "id": "mi-v231317-schoolcraft-woodstar-beach",
    "name": "Woodstar Beach Campground",
    "county": "Schoolcraft",
    "lat": 45.8712825,
    "lng": -86.3364552,
    "website": "https://www.michigan.org/property/woodstar-beach-campground",
    "sourceUrl": "https://www.michigan.org/property/woodstar-beach-campground",
    "sourceUrls": [
      "https://www.michigan.org/property/woodstar-beach-campground",
      "https://www.michiganwatertrails.org/location.asp?aid=504&ait=av",
      "https://www.openstreetmap.org/node/2917986978",
      "https://cms3.revize.com/revize/manistique/ManistiqueVisitorsGuide2024%28web%29.pdf#page=40",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Michigan active campground license, operator or regional visitor evidence and state aerial",
    "description": "Paid private Lake Michigan campground away from downtown Manistique on the Thompson shore; tents and RVs. Not the nearby roadside shore or a free beach overnight.",
    "access": "1786 South Little Harbor Road, Manistique mailing address. Follow campground signage; it is not the Cedar/Indian Lake State Park location in some secondary directories.",
    "amenities": "Tourism and water trails report 30-amp RV options, tent sites, showers, potable water and a dump station. Verify availability with the campground.",
    "season": "Seasonal; published prior-year dates are not a 2027 schedule.",
    "locationPrecision": "Address-matched GNIS/OSM campground location and Michigan aerial coastal track; conflicting far-away directory positions rejected.",
    "cost": "Paid; confirm current fees and dates with the operator."
  },
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "layer": "private",
    "rawCategory": "private campground",
    "layerLabel": "Private Campgrounds",
    "categoryLabel": "Private Campgrounds",
    "owner": "Private operator",
    "siteForm": "campground",
    "exactCampsiteLocation": false,
    "subtype": "paid tent and RV campground",
    "costIsFree": false,
    "costNeedsReview": true,
    "verificationStatus": "verified-licensed-visitor-camping-and-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.317",
    "dataCorrectionDate": "2026-12-18",
    "id": "mi-v231317-luce-big-lake-mcmillan",
    "name": "Big Lake Campground — McMillan",
    "county": "Luce",
    "lat": 46.24932,
    "lng": -85.7215,
    "website": "https://tahquamenoncountry.com/pdfs/2024-Explore-Tahquamenon-Area-Summer-Guide.pdf#page=25",
    "sourceUrl": "https://tahquamenoncountry.com/pdfs/2024-Explore-Tahquamenon-Area-Summer-Guide.pdf#page=25",
    "sourceUrls": [
      "https://tahquamenoncountry.com/pdfs/2024-Explore-Tahquamenon-Area-Summer-Guide.pdf#page=25",
      "https://www.hipcamp.com/en-US/land/michigan-big-lake-campground-3-06yhzdze",
      "https://thedyrt.com/camping/michigan/big-lake-campground-2",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Michigan active campground license, operator or regional visitor evidence and state aerial",
    "description": "Licensed private lakeside campground on Big Lake in Luce County, not the state forest Big Lake Campground in Baraga County or a campground in Vilas County.",
    "access": "1255 County Road 135, McMillan. Follow campground signs and contact the operator to confirm they have a transient site for your dates.",
    "amenities": "Lake and beach access, tent and RV camping; confirm hookups and services by assigned site.",
    "season": "Ask for current open dates and site availability.",
    "locationPrecision": "Address and two named campground locators align with the narrow south shore camping area shown in aerial; not a cottage pin or individual pad.",
    "cost": "Paid; confirm current fees and dates with the operator."
  }
];
  for(const r of additions) if(!list.some(x=>x.id===r.id))list.push(r);
})();

/* v23.1.318: six licensed paid campground omissions, not overnight parking. */
(function(){
  const list=window.CAMPING_STATE_DATA?.MI;
  if(!Array.isArray(list))return;
  const additions=[
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "layer": "private",
    "rawCategory": "private campground",
    "layerLabel": "Private Campgrounds",
    "categoryLabel": "Private Campgrounds",
    "owner": "Private operator",
    "siteForm": "campground",
    "exactCampsiteLocation": false,
    "subtype": "paid private campground",
    "costIsFree": false,
    "costNeedsReview": true,
    "verificationStatus": "verified-licensed-visitor-camping-and-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.318",
    "dataCorrectionDate": "2026-12-18",
    "id": "mi-v231318-schoolcraft-geromettas-indian-lake",
    "name": "Gerometta’s Resort Campground — Indian Lake",
    "county": "Schoolcraft",
    "lat": 45.99931,
    "lng": -86.3758,
    "website": "https://geromettasresortup.com/",
    "sourceUrl": "https://geromettasresortup.com/",
    "sourceUrls": [
      "https://geromettasresortup.com/",
      "https://www.michigan.org/property/geromettas-resort",
      "https://maps.campendium.com/us/manistique-mi/camping-rv/geromettas-resort",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Active Michigan campground license and public operator/visitor evidence; location source identified in details",
    "description": "Privately operated paid fishing resort and campground on Indian Lake, with nightly stays offered. Not Palm Book State Park or a free boat-landing campsite.",
    "access": "9766W N Geromettas Drive, Manistique. Follow operator directions to campground check-in; not any state park’s drive.",
    "amenities": "Operator lists full hookups and tents, showers, laundry, pool, fish-cleaning area and boat rentals.",
    "season": "Ask about current dates; no winter camping assumed.",
    "locationPrecision": "Representative point in developed shoreline campground lanes confirmed by named resort and Michigan aerial.",
    "cost": "Paid; verify current rate and availability with the campground."
  },
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "layer": "private",
    "rawCategory": "private campground",
    "layerLabel": "Private Campgrounds",
    "categoryLabel": "Private Campgrounds",
    "owner": "Private operator",
    "siteForm": "campground",
    "exactCampsiteLocation": false,
    "subtype": "paid private campground",
    "costIsFree": false,
    "costNeedsReview": true,
    "verificationStatus": "verified-licensed-visitor-camping-and-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.318",
    "dataCorrectionDate": "2026-12-18",
    "id": "mi-v231318-schoolcraft-ellis-lazy-days",
    "name": "Elli’s Lazy Days Resort & Campground",
    "county": "Schoolcraft",
    "lat": 45.97623,
    "lng": -86.36442,
    "website": "https://www.hipcamp.com/en-US/land/michigan-elli-s-lazy-days-resort-campground-kk9hjqo9",
    "sourceUrl": "https://www.hipcamp.com/en-US/land/michigan-elli-s-lazy-days-resort-campground-kk9hjqo9",
    "sourceUrls": [
      "https://www.hipcamp.com/en-US/land/michigan-elli-s-lazy-days-resort-campground-kk9hjqo9",
      "https://wanderlog.com/place/details/7147592/ellis-lazy-days-resort--camground",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Active Michigan campground license and public operator/visitor evidence; location source identified in details",
    "description": "Paid private campground on the west side of Indian Lake. Host lists tent, RV and prepared accommodations. Not the same as nearby Gerometta’s Resort or the lake’s state park.",
    "access": "606 N County Road 455, Manistique. Use your booking instructions to reach the appropriate camping area off the public road.",
    "amenities": "By-site services shown by the host; picnic facilities and shower facilities in guest reports.",
    "season": "Check available dates in campground booking.",
    "locationPrecision": "Publicly identified campground approach coordinate corroborated by the street-address geocoder, not private site coordinates, lake access or a pad.",
    "cost": "Paid; verify current rate and availability with the campground."
  },
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "layer": "private",
    "rawCategory": "private campground",
    "layerLabel": "Private Campgrounds",
    "categoryLabel": "Private Campgrounds",
    "owner": "Private operator",
    "siteForm": "campground",
    "exactCampsiteLocation": false,
    "subtype": "paid private campground",
    "costIsFree": false,
    "costNeedsReview": true,
    "verificationStatus": "verified-licensed-visitor-camping-and-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.318",
    "dataCorrectionDate": "2026-12-18",
    "id": "mi-v231318-schoolcraft-sandy-shores-indian-lake",
    "name": "Sandy Shores Campground — Indian Lake",
    "county": "Schoolcraft",
    "lat": 45.94404,
    "lng": -86.34737,
    "website": "https://maps.campendium.com/us/manistique-mi/camping-rv/sandy-shores-campground-manistique",
    "sourceUrl": "https://maps.campendium.com/us/manistique-mi/camping-rv/sandy-shores-campground-manistique",
    "sourceUrls": [
      "https://maps.campendium.com/us/manistique-mi/camping-rv/sandy-shores-campground-manistique",
      "https://www.rvparkstore.com/rv-lots/1239697-sandy-shores-campground-for-sale-in-manistique-mi",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Active Michigan campground license and public operator/visitor evidence; location source identified in details",
    "description": "Paid private campground on Indian Lake near Manistique. It has a separate Michigan license and entrance from Campfire Shores and is not the identically named Silver Lake campground in Mears.",
    "access": "9290 W State Highway M-149, Manistique. Follow onsite camping signs from M-149. Do not use any unrelated Silver Lake booking website.",
    "amenities": "Published visitor and operator-facing listings describe tent/RV camping and some electric service; verify current facilities and availability.",
    "season": "Verify dates and current transient rates before travel.",
    "locationPrecision": "Representative visible lakeshore campground lane north of the matching signed approach, not the water facility south of M-149 or a tent pad.",
    "cost": "Paid; verify current rate and availability with the campground."
  },
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "layer": "private",
    "rawCategory": "private campground",
    "layerLabel": "Private Campgrounds",
    "categoryLabel": "Private Campgrounds",
    "owner": "Private operator",
    "siteForm": "campground",
    "exactCampsiteLocation": false,
    "subtype": "paid private campground",
    "costIsFree": false,
    "costNeedsReview": true,
    "verificationStatus": "verified-licensed-visitor-camping-and-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.318",
    "dataCorrectionDate": "2026-12-18",
    "id": "mi-v231318-marquette-country-village",
    "name": "Country Village RV Park — Ishpeming",
    "county": "Marquette",
    "lat": 46.50414,
    "lng": -87.67889,
    "website": "https://www.michigan.org/property/country-village-rv-park",
    "sourceUrl": "https://www.michigan.org/property/country-village-rv-park",
    "sourceUrls": [
      "https://www.michigan.org/property/country-village-rv-park",
      "https://www.openstreetmap.org/way/1583111458",
      "https://maps.campendium.com/us/ishpeming-mi/camping-rv/country-village-rv-park",
      "https://www.habitat.org/rv/builds/rv27-0103",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Active Michigan campground license and public operator/visitor evidence; location source identified in details",
    "description": "Paid private campground in Ishpeming. Current licensing and 2027 group camping corroborate ongoing use; no claim of statewide availability.",
    "access": "1200 Country Lane, Ishpeming. Use the signed campground drive behind the commercial frontage.",
    "amenities": "Published full/partial RV hookup and primitive options, check actual lot services.",
    "season": "Seasonal; check access and rates with the operator.",
    "locationPrecision": "Aerial-confirmed campground footprint, separate from adjacent office, hotel or business parking.",
    "cost": "Paid; verify current rate and availability with the campground."
  },
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "layer": "private",
    "rawCategory": "private campground",
    "layerLabel": "Private Campgrounds",
    "categoryLabel": "Private Campgrounds",
    "owner": "Private operator",
    "siteForm": "campground",
    "exactCampsiteLocation": false,
    "subtype": "paid private campground",
    "costIsFree": false,
    "costNeedsReview": true,
    "verificationStatus": "verified-licensed-visitor-camping-and-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.318",
    "dataCorrectionDate": "2026-12-18",
    "id": "mi-v231318-marquette-raging-river",
    "name": "Raging River Resort Campground",
    "county": "Marquette",
    "lat": 46.471027,
    "lng": -87.423615,
    "website": "https://www.ragingriverresort.com/",
    "sourceUrl": "https://www.ragingriverresort.com/",
    "sourceUrls": [
      "https://www.ragingriverresort.com/",
      "https://www.ragingriverresort.com/electric-hook-up-campsites",
      "https://www.campspot.com/park/raging-river-resort-marquette-mi",
      "https://www.travelmarquette.com/directory/raging-river-resort/",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Active Michigan campground license and public operator/visitor evidence; location source identified in details",
    "description": "Paid campsite and glamping resort near Marquette. Different campground and license from Rippling River Resort even though the operator offers both.",
    "access": "611 M-553, Marquette mailing address. Follow campground signage and get directions directly from your campsite booking rather than turning into an unmarked driveway.",
    "amenities": "Operator offers electricity at designated sites with shared water, bathhouse and riding trail access; separate lodging options.",
    "season": "Operator lists campsite and glamping season May 15–November 1. Winter cabins are separate from camping.",
    "locationPrecision": "Operator’s booking map check-in vicinity, corroborated by its public address and independent campground locator; not a particular pad or unofficial driveway.",
    "cost": "Paid; verify current rate and availability with the campground."
  },
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "layer": "private",
    "rawCategory": "private campground",
    "layerLabel": "Private Campgrounds",
    "categoryLabel": "Private Campgrounds",
    "owner": "Private operator",
    "siteForm": "campground",
    "exactCampsiteLocation": false,
    "subtype": "paid private campground",
    "costIsFree": false,
    "costNeedsReview": true,
    "verificationStatus": "verified-licensed-visitor-camping-and-location",
    "verificationDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.318",
    "dataCorrectionDate": "2026-12-18",
    "id": "mi-v231318-marquette-charleys-little-lake",
    "name": "Charley’s RV Resort Campground — Little Lake",
    "county": "Marquette",
    "lat": 46.2888,
    "lng": -87.341,
    "website": "https://www.charleysrvcampground.com/",
    "sourceUrl": "https://www.charleysrvcampground.com/",
    "sourceUrls": [
      "https://www.charleysrvcampground.com/",
      "https://www.charleysrvcampground.com/rv-sites.htm",
      "https://www.campspot.com/park/charleys-rv-resort-campground-littlelake-mi",
      "https://www.travelmarquette.com/directory/charleys-rv-resort-campground/",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "sourceName": "Active Michigan campground license and public operator/visitor evidence; location source identified in details",
    "description": "Paid private campground registered as Charlies RV Resort Campground in Forsyth Township, not the nearby Little Lake State Forest Campground.",
    "access": "1690 East County Road 456, Little Lake. Follow current operator turnout and check-in instructions.",
    "amenities": "Operator offers full hookups with water, sewer, 30-/50-amp service, pull-through and back-in RV sites. Cabins are a separate offering.",
    "season": "Year-round cabins advertised; winter RV site availability not confirmed.",
    "locationPrecision": "Public campground approach/check-in location from matching operator booking data and travel listing; no promise of an exact pad.",
    "cost": "Paid; verify current rate and availability with the campground."
  }
];
  for(const r of additions) if(!list.some(x=>x.id===r.id))list.push(r);
})();

/* v23.1.319: two independently verified named Michigamme Reservoir campgrounds. */
(function(){
  const list=window.CAMPING_STATE_DATA?.MI;
  if(!Array.isArray(list))return;
  const additions=[
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "county": "Iron",
    "layer": "private",
    "rawCategory": "Private Campgrounds",
    "layerLabel": "Private Campgrounds",
    "categoryLabel": "Private Campgrounds",
    "owner": "We Energies",
    "siteForm": "campground",
    "subtype": "utility-operated designated rustic campground",
    "exactCampsiteLocation": false,
    "costIsFree": false,
    "costNeedsReview": false,
    "costSourceUrl": "https://www.we-energies.com/environment/wilderness-shores",
    "costCheckedDate": "2026-12-18",
    "verificationStatus": "verified-operator-labeled-campground-and-aerial",
    "verificationDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.319",
    "dataCorrectionDate": "2026-12-18",
    "season": "Generally Memorial Day weekend to September 30; operator rules prohibit camping after the seasonal close.",
    "website": "https://www.we-energies.com/environment/wilderness-shores",
    "sourceUrl": "https://www.we-energies.com/environment/pdf/wilderness-shores-nwarea-map.pdf",
    "sourceName": "WE Energies NW-area designated campground map and current fee rules, health district license crosswalk and Michigan aerial",
    "id": "mi-v231319-iron-wilderness-shores-area-19",
    "name": "Wilderness Shores Area 19 — Challancin Landing",
    "lat": 46.17543,
    "lng": -88.30236,
    "description": "Utility-operated paid rustic campground on Michigamme Reservoir. Area 19 is the named Challancin Landing campground; the adjoining launch is not a separate campground or a place to sleep in a vehicle.",
    "access": "Use the signed Challancin Landing approach from the Iron County side. The marker denotes part of the campground loop, not the boat ramp, an individual reservation or any shortcut around the dam.",
    "amenities": "Operator map lists 20 designated campsites with drinking water and toilets. Do not assume utility hookups or trailer access to every numbered site.",
    "cost": "$15/night standard; register and pay upon arrival. Operator limit: 15 days per season per recreation area.",
    "costDisplay": "$15/night, designated sites only.",
    "sourceUrls": [
      "https://www.we-energies.com/environment/wilderness-shores",
      "https://www.we-energies.com/environment/pdf/wilderness-shores-nwarea-map.pdf",
      "https://didhd.org/campgrounds",
      "https://outdoormichigan.org/feature/11389",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "locationPrecision": "Representative branching lane in the named camping zone on the peninsula. Different from the adjacent boat ramp and launch lot."
  },
  {
    "stateCode": "MI",
    "stateName": "Michigan",
    "county": "Iron",
    "layer": "private",
    "rawCategory": "Private Campgrounds",
    "layerLabel": "Private Campgrounds",
    "categoryLabel": "Private Campgrounds",
    "owner": "We Energies",
    "siteForm": "campground",
    "subtype": "utility-operated designated rustic campground",
    "exactCampsiteLocation": false,
    "costIsFree": false,
    "costNeedsReview": false,
    "costSourceUrl": "https://www.we-energies.com/environment/wilderness-shores",
    "costCheckedDate": "2026-12-18",
    "verificationStatus": "verified-operator-labeled-campground-and-aerial",
    "verificationDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.319",
    "dataCorrectionDate": "2026-12-18",
    "season": "Generally Memorial Day weekend to September 30; operator rules prohibit camping after the seasonal close.",
    "website": "https://www.we-energies.com/environment/wilderness-shores",
    "sourceUrl": "https://www.we-energies.com/environment/pdf/wilderness-shores-nwarea-map.pdf",
    "sourceName": "WE Energies NW-area designated campground map and current fee rules, health district license crosswalk and Michigan aerial",
    "id": "mi-v231319-iron-wilderness-shores-area-20",
    "name": "Wilderness Shores Area 20 — South Bay / Way Dam Road",
    "lat": 46.14718,
    "lng": -88.2037,
    "description": "Utility-operated paid, designated 22-site rustic campground on the Michigamme Reservoir’s south shore. Not Area 19, a free public pull-off or a separate Way Dam Road campground pin.",
    "access": "Use signed access from Way Dam Road on the south side and move into the appropriate numbered camping area. Never use a dam or boat ramp as a road or overnight stop.",
    "amenities": "Operator lists drinking water and toilets; standard and premium site fees apply. Verify road conditions and rig fit.",
    "cost": "$15/night standard or $20/night for posted premium sites; register and pay on arrival. Operator limit: 15 days per season per area.",
    "costDisplay": "$15 standard / $20 premium per night.",
    "sourceUrls": [
      "https://www.we-energies.com/environment/wilderness-shores",
      "https://www.we-energies.com/environment/pdf/wilderness-shores-nwarea-map.pdf",
      "https://didhd.org/campgrounds",
      "https://outdoormichigan.org/feature/11391",
      "https://imagery.michigan.gov/server/rest/services/Michigan_NAIP_2022/ImageServer"
    ],
    "locationPrecision": "Representative location in signed shoreline campsite lane inland of the reservoir and east of the ramp; no exact site assignment implied."
  }
];
  for(const r of additions) if(!list.some(x=>x.id===r.id))list.push(r);
})();


/* v23.1.323: official DNR facility and access corrections, existing stable IDs. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const verified={
  "s50": {
    "website": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/BassLakeMQT",
    "sourceUrl": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/BassLakeMQT",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/sfcampgroundsa-m/BassLakeMQT",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table"
    ],
    "sourceName": "Michigan DNR facility page and state forest campground amenity table",
    "verificationStatus": "verified-current-dnr-facility-and-fee",
    "layer": "rustic",
    "subtype": "rustic",
    "categoryLabel": "Rustic / Primitive",
    "layerLabel": "Rustic / Primitive",
    "cost": "$20/night listed by Michigan DNR.",
    "costDisplay": "$20/night listed by Michigan DNR.",
    "costSourceName": "Michigan DNR state forest campground amenity table",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table",
    "showers": "No",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false,
    "name": "Bass Lake State Forest Campground (Marquette)",
    "countyRegion": "Marquette",
    "description": "22 first-come rustic campsites on eastern Bass Lake west of Gwinn; distinct from the similarly named Luce campground.",
    "access": "M-35 to Horseshoe Lake Road and West Crooked Lake Lane. The campground, fishing/picnic area and ramp are distinct; posted conditions apply. Recreation Passport required."
  },
  "s51": {
    "website": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/BassLakeLuce",
    "sourceUrl": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/BassLakeLuce",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/sfcampgroundsa-m/BassLakeLuce",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table"
    ],
    "sourceName": "Michigan DNR facility page and state forest campground amenity table",
    "verificationStatus": "verified-current-dnr-facility-and-fee",
    "layer": "rustic",
    "subtype": "rustic",
    "categoryLabel": "Rustic / Primitive",
    "layerLabel": "Rustic / Primitive",
    "cost": "$20/night listed by Michigan DNR.",
    "costDisplay": "$20/night listed by Michigan DNR.",
    "costSourceName": "Michigan DNR state forest campground amenity table",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table",
    "showers": "No",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false,
    "countyRegion": "Luce",
    "description": "18 first-come rustic campsites for tents and small trailers northwest of Newberry. Do not confuse with the Marquette County campground.",
    "access": "Approach via M-123, County Road 407 and Carlson Camp Road. Walk down from the campground to Bass Lake. Recreation Passport required.",
    "season": "DNR lists the campground open all year; that does not guarantee winter plowing or access."
  },
  "s549": {
    "name": "Little Presque Isle — Rustic Hike-In Cabins",
    "layer": "info",
    "subtype": "rental cabins only",
    "categoryLabel": "Info / Reference",
    "layerLabel": "Info / Reference",
    "markerType": "system",
    "website": "https://www.michigan.gov/recsearch/parks/LittlePresque",
    "sourceName": "Michigan DNR Little Presque Isle lodging and 2027 reservation rates",
    "sourceUrl": "https://www.michigan.gov/recsearch/parks/LittlePresque",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/parks/LittlePresque",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates"
    ],
    "description": "DNR offers six reservable walk-in cabins near Harlow Lake. No tent or RV camping is allowed in this recreation area. The map marker is a general reference, not a campsite, cabin or car access.",
    "access": "Follow the DNR cabin map and booking directions. A marked walk of up to 0.75 mile is required. Recreation Passport required for vehicle entry.",
    "amenities": "Each cabin sleeps up to eight. Wood stove, bunks, table and fire ring; hand-pump water and vault toilet nearby; no electricity or running water. Cabins 4 and 5 have a paid pet option.",
    "showers": "No",
    "cost": "DNR 2027 listed rate: $100/night.",
    "costDisplay": "DNR 2027 listed rate: $100/night; confirm at booking.",
    "costSourceName": "Michigan DNR 2027 camping and lodging rates",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2027,
    "costNeedsReview": false,
    "season": "DNR lists year-round cabin reservations; book before travel.",
    "reviewSummary": "Cabin lodging only. Not a drive-up campground.",
    "verificationStatus": "verified-dnr-cabin-only-no-camping"
  },
  "s604": {
    "website": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/MerwinCreek",
    "sourceUrl": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/MerwinCreek",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/sfcampgroundsa-m/MerwinCreek",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table"
    ],
    "sourceName": "Michigan DNR facility page and state forest campground amenity table",
    "verificationStatus": "verified-current-dnr-facility-and-fee",
    "layer": "rustic",
    "subtype": "rustic",
    "categoryLabel": "Rustic / Primitive",
    "layerLabel": "Rustic / Primitive",
    "cost": "$20/night listed by Michigan DNR.",
    "costDisplay": "$20/night listed by Michigan DNR.",
    "costSourceName": "Michigan DNR state forest campground amenity table",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table",
    "showers": "No",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false,
    "name": "Merwin Creek State Forest Campground",
    "countyRegion": "Schoolcraft",
    "owner": "Schoolcraft County (campground manager)",
    "description": "Ten paid rustic campsites managed by Schoolcraft County on the Manistique River.",
    "access": "Merwin Creek Road. Confirm opening and local road conditions with the county before travel.",
    "amenities": "Vault toilets and hand-pump water reported; no hookups. First come, first served.",
    "season": "The state directs users to Schoolcraft County for current opening and operation.",
    "reviewSummary": "DNR table lists $20, while an older camper report gives $15. Confirm the posted county fee on arrival."
  },
  "s609": {
    "website": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/MilakokiaLake",
    "sourceUrl": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/MilakokiaLake",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/sfcampgroundsa-m/MilakokiaLake",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table"
    ],
    "sourceName": "Michigan DNR facility page and state forest campground amenity table",
    "verificationStatus": "verified-current-dnr-facility-and-fee",
    "layer": "rustic",
    "subtype": "rustic",
    "categoryLabel": "Rustic / Primitive",
    "layerLabel": "Rustic / Primitive",
    "cost": "$20/night listed by Michigan DNR.",
    "costDisplay": "$20/night listed by Michigan DNR.",
    "costSourceName": "Michigan DNR state forest campground amenity table",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table",
    "showers": "No",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false,
    "name": "Milakokia Lake State Forest Campground",
    "countyRegion": "Mackinac",
    "description": "35 first-come campsites in two rustic loops on northeast Milakokia Lake, without hookups. Sites 12–35 are more suitable for larger trailers.",
    "access": "From US-2 use East Milakokia Lake Road and Pike Lake Grade. Recreation Passport required.",
    "amenities": "Vault toilets, hand-pump water and a small-watercraft ramp.",
    "season": "DNR lists year-round operation; verify winter approach conditions."
  },
  "s862": {
    "website": "https://www.michigan.gov/recsearch/sfcampgroundsn-z/SouthManistique",
    "sourceUrl": "https://www.michigan.gov/recsearch/sfcampgroundsn-z/SouthManistique",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/sfcampgroundsn-z/SouthManistique",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table"
    ],
    "sourceName": "Michigan DNR facility page and state forest campground amenity table",
    "verificationStatus": "verified-current-dnr-facility-and-fee",
    "layer": "rustic",
    "subtype": "rustic",
    "categoryLabel": "Rustic / Primitive",
    "layerLabel": "Rustic / Primitive",
    "cost": "$20/night listed by Michigan DNR.",
    "costDisplay": "$20/night listed by Michigan DNR.",
    "costSourceName": "Michigan DNR state forest campground amenity table",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table",
    "showers": "No",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false,
    "name": "South Manistique Lake State Forest Campground",
    "countyRegion": "Mackinac",
    "description": "30 first-come rustic campsites on South Manistique Lake. No hookups; site 27 is a pull-through.",
    "access": "From Curtis use South Curtis Road, Long Pointe Road, Sherman Road and Randall Road. Recreation Passport required.",
    "amenities": "Vault toilets, hand-pump water and carry-in paddle access at the south end of camp.",
    "season": "DNR lists year-round operation, but the campground and seasonal roads are not plowed."
  }
};
  for(const row of rows)if(Object.hasOwn(verified,row.id))Object.assign(row,verified[row.id]);
})();


/* v23.1.327: distinguish and update three existing Baraga paid campgrounds. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const facts={
  "s47": {
    "website": "https://www.michigan.gov/recsearch/parks/Baraga",
    "sourceUrl": "https://www.michigan.gov/recsearch/parks/Baraga",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/parks/Baraga",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
      "https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsA-D/baraga_camp_map.pdf?rev=a6f79b8c58974ec0a57c9f9d9e8a489f"
    ],
    "sourceName": "Michigan DNR park, campground map and 2027 rates",
    "cost": "2027: $30 or $35 electric; South Camp full hookup $40 or $45.",
    "costDisplay": "DNR 2027: $30/night (20/30 amp) or $35 (50 amp) in both loops. South full hookups: $40 (20/30 amp) or $45 (50 amp). Recreation Passport and booking fees are separate.",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
    "costSourceName": "Michigan DNR 2027 reservation rates",
    "costCheckedYear": 2027,
    "costCheckedDate": "2026-12-18",
    "costNeedsReview": false,
    "season": "South Camp: May 1–September 30, 2027. North Camp: May 1–October 31, 2027. DNR lists the modern toilet and shower building for each reservable season.",
    "amenities": "The 95-site campground has North and South loops, a toilet/shower building and sanitation station. Full-hookup options are in the South loop.",
    "showers": "Yes, during the published reservable season."
  },
  "s658": {
    "name": "Ojibwa Campground — Sand Point",
    "website": "https://www.campspot.com/park/ojibwa-campground-baraga-mi",
    "sourceUrl": "https://www.campspot.com/park/ojibwa-campground-baraga-mi",
    "sourceUrls": [
      "https://www.campspot.com/park/ojibwa-campground-baraga-mi",
      "https://www.ojibwacasino.com/tribal-enterprises",
      "https://maps.campendium.com/us/baraga-mi/camping-rv/ojibwa-campground-recreation-area"
    ],
    "sourceName": "Keweenaw Bay Indian Community enterprise listing and campground reservation page",
    "countyRegion": "Baraga",
    "owner": "Keweenaw Bay Indian Community",
    "description": "Paid tribal campground on Sand Point by its lighthouse and recreation area. It is not the smaller Ojibwa Casino RV Park beside the casino.",
    "access": "Use Sand Point campground directions, not the casino street address shown on the booking page. Reserve through the campground’s booking link. No individual pad position represented.",
    "amenities": "Electric sites, fill and dump station, playgrounds and recreation paths per booking listing. Check your site type and available amenities for your dates.",
    "cost": "Paid, see booking for your dates.",
    "costDisplay": "The campground booking page provides date-specific rates; no single current flat fee verified.",
    "costSourceUrl": "https://www.campspot.com/park/ojibwa-campground-baraga-mi",
    "costSourceName": "Campground reservation listing",
    "costCheckedYear": 2026,
    "costCheckedDate": "2026-12-18",
    "costNeedsReview": true,
    "season": "Check current campground booking dates; no year-round availability claimed.",
    "reviewSummary": "Separate Sand Point property. Do not substitute casino rates or a nearby campsite count."
  },
  "s1062": {
    "name": "Ojibwa Casino Baraga RV Park",
    "website": "https://www.ojibwacasino.com/ojibwa-casino-baraga-rv-park",
    "sourceUrl": "https://www.ojibwacasino.com/ojibwa-casino-baraga-rv-park",
    "sourceUrls": [
      "https://www.ojibwacasino.com/ojibwa-casino-baraga-rv-park",
      "https://www.ojibwacasino.com/ojibwa-casino-hotel-baraga"
    ],
    "sourceName": "Ojibwa Casino Baraga operator RV park, rate and hotel listings",
    "countyRegion": "Baraga",
    "owner": "Ojibwa Casino / Keweenaw Bay Indian Community",
    "description": "Paid 12-site full-hookup RV park east of the casino parking lot. Separate from Sand Point and from the Marquette casino RV park.",
    "access": "Use the casino RV park entrance. Call the Ojibwa Motel front desk to reserve. No consent for RV camping in the casino lot inferred.",
    "amenities": "Water, sewer and 20/30/50-amp electric service. Ask operator about other services.",
    "cost": "$30/night per operator.",
    "costDisplay": "Operator lists $30 nightly. Call motel front desk to reserve and confirm current dates.",
    "costSourceUrl": "https://www.ojibwacasino.com/ojibwa-casino-baraga-rv-park",
    "costSourceName": "Ojibwa Casino Baraga operator rates",
    "costCheckedYear": 2026,
    "costCheckedDate": "2026-12-18",
    "costNeedsReview": false,
    "season": "Operator lists reservations by phone and does not publish fixed seasonal dates on this page.",
    "reviewSummary": "Full-hookup casino RV park; existing campground marker, not a free overnight lot."
  }
};
  for(const row of rows)if(Object.hasOwn(facts,row.id))Object.assign(row,facts[row.id]);
})();


/* v23.1.329: merge Witz duplicate into stable ID and honor the existing bridge rejection. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const facts={
  "s1018": {
    "stateCode": "MI",
    "stateName": "Michigan",
    "layer": "private",
    "rawCategory": "Private",
    "categoryLabel": "Private Campgrounds",
    "layerLabel": "Private Campgrounds",
    "subtype": "private paid campground",
    "owner": "Private operator",
    "siteForm": "campground",
    "costIsFree": false,
    "exactCampsiteLocation": false,
    "verificationStatus": "verified-license-paid-public-visitor-campground",
    "verificationDate": "2026-12-18",
    "dataCorrectionDate": "2026-12-18",
    "dataCorrectionVersion": "v23.1.329",
    "id": "s1018",
    "name": "Witz Marina Campground",
    "lat": 46.886687,
    "lng": -88.210481,
    "description": "Paid campground at Witz Marina near Skanee. The camping area is distinct from the marina basin, ramp and any township strips.",
    "access": "12793 Witz Road, Skanee. Follow designated campground access around the basin; confirm site, vehicle fit and seasonal conditions.",
    "amenities": "County lists 50 campsites; waterways guide notes tent camping and restrooms. Check current hookups and services independently.",
    "cost": "Paid; confirm current fees and availability. No winter access implied.",
    "costNeedsReview": true,
    "website": "https://www.michiganwatertrails.org/location.asp?aid=310&ait=av",
    "sourceUrl": "https://www.baragacountytourism.org/attractions",
    "sourceName": "Arvon Township, Baraga visitor inventory, aerial and EGLE CG-1096",
    "sourceUrls": [
      "https://arvontownship.org/township-businesses/",
      "https://www.baragacountytourism.org/attractions",
      "https://www.michiganwatertrails.org/location.asp?aid=310&ait=av"
    ],
    "locationPrecision": "Representative point in the visible campground row, not a boat launch or individual pad.",
    "supersededDuplicateId": "mi-v231311-witz-marina-campground"
  },
  "s606": {
    "name": "Michigamme Beach Campground",
    "layer": "rustic",
    "subtype": "municipal rustic campground",
    "layerLabel": "Rustic / Primitive",
    "categoryLabel": "Rustic / Primitive",
    "website": "https://michigammetownship.com/parks-rec/",
    "sourceUrl": "https://michigammetownship.com/parks-rec/",
    "sourceUrls": [
      "https://michigammetownship.com/parks-rec/",
      "https://michigammetownship.com/important-information/",
      "https://michigammetownship.com/PDF/Recreation-Plan-2021-2026.pdf#page=7"
    ],
    "sourceName": "Michigamme Township campground rules and dated public notice",
    "owner": "Michigamme Township",
    "description": "Paid rustic township campground south of town, opposite the beach area. Separate from private Michigamme Shores, Van Riper State Park and the township ramp.",
    "access": "First come, first served. Follow township directions and payment instructions. This pin is for the campground, not the swimming beach or boat ramp.",
    "amenities": "Portable toilets when open. No hookups or dump station advertised.",
    "showers": "No",
    "season": "General township page lists June 1–September 30; its 2026 dated notice opened May 18 weather permitting. Confirm current-year opening.",
    "cost": "$15/night, 15-night maximum per township.",
    "costDisplay": "Township lists $15/night and a 15-night limit. No reservations.",
    "costSourceName": "Michigamme Township campground rules",
    "costSourceUrl": "https://michigammetownship.com/parks-rec/",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false
  },
  "s86": {
    "website": "https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsA-D/big_erics_bridge.pdf?hash=EED9B1953F28263206A35ECF97C9CDEC&rev=cf52f5acf6fb4f5390adb683d3d49aba#page=1",
    "sourceUrl": "https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsA-D/big_erics_bridge.pdf?hash=EED9B1953F28263206A35ECF97C9CDEC&rev=cf52f5acf6fb4f5390adb683d3d49aba#page=1",
    "sourceName": "Michigan DNR site or campground map and current amenity table",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsA-D/big_erics_bridge.pdf?hash=EED9B1953F28263206A35ECF97C9CDEC&rev=cf52f5acf6fb4f5390adb683d3d49aba#page=1",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table"
    ],
    "countyRegion": "Baraga",
    "description": "21 designated rustic campsites on the Huron River, as numbered on the official DNR campground plan. Distinct from the river-mouth dispersed area.",
    "access": "Use the campground approach in the state map near Big Eric’s Bridge. No unofficial bridge or shoreline camping implied.",
    "season": "DNR lists conditions as weather dependent. Check road conditions and this campground’s availability before travel.",
    "cost": "$20/night listed by Michigan DNR.",
    "costDisplay": "DNR amenity table lists $20/night. Pay at campground kiosk; Recreation Passport is separate.",
    "costSourceName": "Michigan DNR state forest campground amenity table",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table",
    "amenities": "No electric hookups. Vault toilets and potable hand-pump water when in service.",
    "showers": "No",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false
  },
  "s88": {
    "website": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/BigLakeUpper",
    "sourceUrl": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/BigLakeUpper",
    "sourceName": "Michigan DNR site or campground map and current amenity table",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/sfcampgroundsa-m/BigLakeUpper",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table"
    ],
    "countyRegion": "Baraga",
    "description": "15 rustic first-come sites for tents and small trailers on the east shore of Big Lake. Not privately operated Big Lake in Luce County.",
    "access": "From Covington use M-28, West Plains Road and Big Lake Road. Check local road and trail markings; the small campground ramp is separate.",
    "season": "DNR lists conditions as weather dependent. Check road conditions and this campground’s availability before travel.",
    "cost": "$20/night listed by Michigan DNR.",
    "costDisplay": "DNR amenity table lists $20/night. Pay at campground kiosk; Recreation Passport is separate.",
    "costSourceName": "Michigan DNR state forest campground amenity table",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table",
    "amenities": "No electric hookups. Vault toilets and potable hand-pump water when in service.",
    "showers": "No",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false
  },
  "s465": {
    "website": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/KingLake",
    "sourceUrl": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/KingLake",
    "sourceName": "Michigan DNR site or campground map and current amenity table",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/sfcampgroundsa-m/KingLake",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table"
    ],
    "countyRegion": "Baraga",
    "description": "Six rustic tent and small-trailer camps on north King Lake. No power hookups or reservations.",
    "access": "DNR directs from Covington via US-141, US-41 and King Lake Road. Check current route and road conditions.",
    "season": "DNR lists conditions as weather dependent. Check road conditions and this campground’s availability before travel.",
    "cost": "$20/night listed by Michigan DNR.",
    "costDisplay": "DNR amenity table lists $20/night. Pay at campground kiosk; Recreation Passport is separate.",
    "costSourceName": "Michigan DNR state forest campground amenity table",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table",
    "amenities": "No electric hookups. Vault toilets and potable hand-pump water when in service.",
    "showers": "No",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false
  }
};
  for(const row of rows)if(Object.hasOwn(facts,row.id))Object.assign(row,facts[row.id]);
  const omit=new Set(["mi-v231311-witz-marina-campground","s888"]);
  window.CAMPING_STATE_DATA.MI=rows.filter(row=>!omit.has(row.id));
})();

/* v23.1.330: retain the Sturgeon campsite source and display the legacy dispersed record as an area. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const camp=rows.find(x=>x.id==='s889');
  if(camp)Object.assign(camp,{
    website:'https://www.fs.usda.gov/r09/ottawa/recreation/sturgeon-river-campground',sourceUrl:'https://www.fs.usda.gov/r09/ottawa/recreation/sturgeon-river-campground',sourceUrls:['https://www.fs.usda.gov/r09/ottawa/recreation/sturgeon-river-campground','https://www.fs.usda.gov/r09/ottawa/recreation/camping-cabins'],
    sourceName:'Ottawa National Forest site-specific condition and fee page',
    cost:'Forest Service site lists $16/night, first come, first served.',
    costDisplay:'Specific Ottawa National Forest facility page lists $16 per night. Older indexes say free; confirm current posted charge.',
    costSourceUrl:'https://www.fs.usda.gov/r09/ottawa/recreation/sturgeon-river-campground',costSourceName:'Official facility fee accordion',costCheckedDate:'2026-12-18',costCheckedYear:2026,costNeedsReview:false,
    description:'Nine rustic sites per the Forest Service on FR 2200 near the river. Separate from the adjacent wilderness and the dispersed uplands north of camp.',
    season:'Reported open, reduced service after October 15, 2026. Snow can preclude access; no plowing guarantee.',
    access:'USFS directs from M-28 near Sidnaw along FR 2200. First come, first served; verify road conditions.',
    amenities:'Double vault toilet and fire rings; no supplied drinking water or winter trash service indicated.'
  });
  window.CAMPING_STATE_DATA.MI=rows.filter(x=>x.id!=='s887');
})();

/* v23.1.331: Grand Island current named booking links and approach distinctions. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const patch={
  "s1087": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288343",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ."
  },
  "mi-v231173-alger-grand-island-shelter-ridge-historic-ridb": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10290671",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ.",
    "layer": "boat-backpack",
    "layerLabel": "Boat / Backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "hike-bike-in",
    "access": "Reach Grand Island by passenger ferry or suitable private watercraft, then follow the signed trail from William’s Landing. Not a boat landing or drive-in campsite.",
    "sourceUrls": [
      "https://www.recreation.gov/camping/campsites/10290671",
      "https://cdn.recreation.gov/webphotos/facilitymaps/93068_C068.pdf"
    ]
  },
  "s783": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288337",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ."
  },
  "mi-v231173-alger-grand-island-gull-point-historic-ridb": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288334",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ.",
    "layer": "boat-backpack",
    "layerLabel": "Boat / Backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "hike-bike-in",
    "access": "Reach Grand Island by passenger ferry or suitable private watercraft, then follow the signed trail from William’s Landing. Not a boat landing or drive-in campsite.",
    "sourceUrls": [
      "https://www.recreation.gov/camping/campsites/10288334",
      "https://cdn.recreation.gov/webphotos/facilitymaps/93068_C068.pdf"
    ],
    "verificationNotes": "Forest Service site map and original site-specific booking records agree on this named campsite. The operator’s current list reverses the coordinate pair with the other point; use the official map to navigate and the named reservation link to book."
  },
  "s1086": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288342",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ."
  },
  "s543": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288339",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ."
  },
  "s325": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288333",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ.",
    "cost": "Forest Service posts $10/night; check live booking total.",
    "costDisplay": "Forest Service site-specific fee lists $10 per night. Rec.gov fee metadata differs; confirm final price at booking. Island access/transport is separate.",
    "costSourceName": "Forest Service facility fee and current reservation inventory",
    "costSourceUrl": "https://www.fs.usda.gov/r09/hiawatha/recreation/gamefence-campsite-grand-island",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true
  },
  "mi-v231153-alger-grand-island-juniper-flats-group": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288345",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ.",
    "cost": "Forest Service posts $35/night; confirm at booking.",
    "costDisplay": "Forest Service lists $35 a night for the group campsite; confirm booking and separate island access/transport fees.",
    "costSourceName": "Forest Service group site fee",
    "costSourceUrl": "https://www.fs.usda.gov/r09/hiawatha/recreation/juniper-flats-group-campsite-grand-island",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false
  },
  "mi-v231173-alger-grand-island-preservation-point-historic-ridb": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288335",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ.",
    "layer": "boat-backpack",
    "layerLabel": "Boat / Backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "hike-bike-in",
    "access": "Reach Grand Island by passenger ferry or suitable private watercraft, then follow the signed trail from William’s Landing. Not a boat landing or drive-in campsite.",
    "sourceUrls": [
      "https://www.recreation.gov/camping/campsites/10288335",
      "https://cdn.recreation.gov/webphotos/facilitymaps/93068_C068.pdf"
    ],
    "verificationNotes": "Forest Service site map and original site-specific booking records agree on this named campsite. The operator’s current list reverses the coordinate pair with the other point; use the official map to navigate and the named reservation link to book."
  },
  "mi-v231154-alger-grand-island-little-dune-2": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288341",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ."
  },
  "s544": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288340",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ."
  },
  "s1085": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288338",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ."
  },
  "mi-hemlock-campsite-grand-island-v23084": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288332",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ.",
    "cost": "Forest Service posts $10/night; check live booking total.",
    "costDisplay": "Forest Service site-specific fee lists $10 per night. Rec.gov fee metadata differs; confirm final price at booking. Island access/transport is separate.",
    "costSourceName": "Forest Service facility fee and current reservation inventory",
    "costSourceUrl": "https://www.fs.usda.gov/r09/hiawatha/recreation/hemlock-campsite-grand-island",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true
  },
  "mi-v231152-alger-grand-island-hardwood": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288331",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ.",
    "cost": "Forest Service posts $10/night; check live booking total.",
    "costDisplay": "Forest Service site-specific fee lists $10 per night. Rec.gov fee metadata differs; confirm final price at booking. Island access/transport is separate.",
    "costSourceName": "Forest Service facility fee and current reservation inventory",
    "costSourceUrl": "https://www.fs.usda.gov/r09/hiawatha/recreation/hardwood-campsite-grand-island",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true
  },
  "s1084": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288344",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ."
  },
  "mi-v231152-alger-grand-island-channel-marker": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288330",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ.",
    "cost": "Forest Service posts $10/night; check live booking total.",
    "costDisplay": "Forest Service site-specific fee lists $10 per night. Rec.gov fee metadata differs; confirm final price at booking. Island access/transport is separate.",
    "costSourceName": "Forest Service facility fee and current reservation inventory",
    "costSourceUrl": "https://www.fs.usda.gov/r09/hiawatha/recreation/channel-marker-campsite-grand-island",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true
  },
  "s318": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288336",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ.",
    "layer": "boat-backpack",
    "layerLabel": "Boat / Backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "hike-bike-in",
    "access": "Reach Grand Island by passenger ferry or suitable private watercraft, then follow the signed trail from William’s Landing. Not a boat landing or drive-in campsite.",
    "sourceUrls": [
      "https://www.recreation.gov/camping/campsites/10288336",
      "https://cdn.recreation.gov/webphotos/facilitymaps/93068_C068.pdf"
    ]
  },
  "s626": {
    "bookingUrl": "https://www.recreation.gov/camping/campsites/10288346",
    "bookingSourceName": "Current Grand Island reservation inventory",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "Reservations required Memorial Day through Columbus Day. Check actual availability and transportation before travel; off-season logistics and conditions differ.",
    "cost": "Forest Service posts $35/night; confirm at booking.",
    "costDisplay": "Forest Service lists $35 a night for the group campsite; confirm booking and separate island access/transport fees.",
    "costSourceName": "Forest Service group site fee",
    "costSourceUrl": "https://www.fs.usda.gov/r09/hiawatha/recreation/murray-bay-group-campsite-grand-island",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false
  },
  "s302": {
    "bookingUrl": "",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "One of three designated first-come, first-served exceptions to the Memorial Day–Columbus Day reservation requirement. Check ferry/boat schedule and local conditions.",
    "cost": "No separate nightly rate confirmed. Island access fee applies.",
    "costDisplay": "The current official listing details $5 per person per trip for island access, included in the passenger ferry fare; any separate site fee remains unverified.",
    "costSourceName": "Recreation.gov Grand Island reservation rules",
    "costSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true
  },
  "mi-v231154-alger-grand-island-cobble-cove-coordinate-rescue": {
    "bookingUrl": "",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "One of three designated first-come, first-served exceptions to the Memorial Day–Columbus Day reservation requirement. Check ferry/boat schedule and local conditions.",
    "cost": "No separate nightly rate confirmed. Island access fee applies.",
    "costDisplay": "The current official listing details $5 per person per trip for island access, included in the passenger ferry fare; any separate site fee remains unverified.",
    "costSourceName": "Recreation.gov Grand Island reservation rules",
    "costSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true
  },
  "mi-v231154-alger-grand-island-muskrat-point-coordinate-rescue": {
    "bookingUrl": "",
    "bookingSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "season": "One of three designated first-come, first-served exceptions to the Memorial Day–Columbus Day reservation requirement. Check ferry/boat schedule and local conditions.",
    "cost": "No separate nightly rate confirmed. Island access fee applies.",
    "costDisplay": "The current official listing details $5 per person per trip for island access, included in the passenger ferry fare; any separate site fee remains unverified.",
    "costSourceName": "Recreation.gov Grand Island reservation rules",
    "costSourceUrl": "https://www.recreation.gov/camping/campgrounds/10288329",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true
  }
};
  for(const row of rows)if(Object.hasOwn(patch,row.id)){
    const update=patch[row.id];
    const originalSite=row.website;
    Object.assign(row,update);
    if(update.bookingUrl){
      if(originalSite && originalSite!==update.bookingUrl){
        row.sourceUrl=row.sourceUrl || originalSite;
        row.sourceUrls=[...new Set([...(row.sourceUrls || []),originalSite])];
      }
      row.website=update.bookingUrl;
    }
  }
})();

/* v23.1.333: city Tourist Park prices and 2027 booking window. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const site=rows.find(row=>row.id==="s624");
  if(site)Object.assign(site,{
  "website": "https://munisingtouristpark.com/",
  "sourceUrl": "https://munisingtouristpark.com/",
  "sourceName": "Munising City campground operator and adopted city fee schedule",
  "sourceUrls": [
    "https://munisingtouristpark.com/",
    "https://cityofmunising.org/wp-content/uploads/2026/10/Fee-Schedule-26-27_Final.pdf#page=3"
  ],
  "cost": "2026–27 city schedule: $40–$56 campsite base rate, plus $4 equipment fee; confirm booking total.",
  "costDisplay": "City schedule lists site-category base fees of $40–$56 per night plus $4 equipment surcharge. The campground booking total can vary. No separate fee estimate for local resident discounts.",
  "costSourceName": "City of Munising 2026–27 adopted fee schedule",
  "costSourceUrl": "https://cityofmunising.org/wp-content/uploads/2026/10/Fee-Schedule-26-27_Final.pdf#page=3",
  "costCheckedDate": "2026-12-18",
  "costCheckedYear": 2026,
  "costNeedsReview": false,
  "season": "2027 operator reservations for nights May 14–October 16 (depart October 17). If weather permits other dates, the operator says first come, first served. Fourteen-day maximum stay.",
  "description": "Municipal drive-in grounds on Lake Superior with several RV hookup types and separate rustic tent sites. Use the campground’s current reservation link; day-of stays must be arranged by phone.",
  "amenities": "Tent sites, water/electric RV sites and select full hookups; bathrooms and showers. Verify your specific site type during reservation."
});
})();

/* v23.1.334: current Dickinson facility operation and campground details. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const patch={
  "s330": {
    "website": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/genespond",
    "sourceUrl": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/genespond",
    "sourceName": "Michigan DNR site and amenity roster",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/sfcampgroundsa-m/genespond",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table"
    ],
    "cost": "$20/night in the DNR campground table; first come, first served.",
    "costDisplay": "$20 per night plus Recreation Passport for vehicle entry. Register and pay at the campground kiosk.",
    "costSourceName": "Michigan DNR state forest campground amenity table",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false,
    "season": "DNR lists open all year. Check snowfall, unplowed road conditions, and seasonal hand-pump service.",
    "description": "Fourteen rustic camps for tents and trailers on Gene’s Pond. No advance reservations; 15-day maximum and carry in/carry out.",
    "access": "DNR directs about 6.5 miles northwest of Felch via County Roads 581 and 422. Use signed campground, not the boat-launch parking lot.",
    "amenities": "Vault toilets and hand-pump drinking water when in service. No hookups, showers or trash bins."
  },
  "mi-v231315-dickinson-fairgrounds-norway": {
    "sourceUrls": [
      "https://www.norwaymi.com/trailheads/biggest-little-fair-in-the-up-norway-michigan",
      "https://www.dickinsoncountyfair.com/"
    ],
    "website": "https://www.norwaymi.com/trailheads/biggest-little-fair-in-the-up-norway-michigan",
    "sourceUrl": "https://www.norwaymi.com/trailheads/biggest-little-fair-in-the-up-norway-michigan",
    "sourceName": "Downtown Norway visitor listing for the public campground",
    "description": "Norway’s visitor listing identifies 144 campground sites on the south end of the Dickinson County Fairgrounds. General camping is distinct from event registrations.",
    "season": "Local visitor listing says spring through fall. Confirm exact operating dates and avoid assuming 2027 fair access is included.",
    "access": "Use the south-end campground, not fair event parking. Verify event restrictions and campsite availability.",
    "cost": "Paid campground; daily, weekly and monthly rates advertised, confirm current price."
  }
};
  for(const row of rows)if(Object.hasOwn(patch,row.id))Object.assign(row,patch[row.id]);
})();

/* v23.1.336: 2027 Indian Lake loops and Manistique’s separate municipal campground. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const facts={
  "s420": {
    "name": "Indian Lake State Park — South Unit Campground",
    "website": "https://www.michigan.gov/recsearch/parks/indianlake",
    "sourceUrl": "https://www.michigan.gov/recsearch/parks/indianlake",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/parks/indianlake",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates"
    ],
    "sourceName": "Michigan DNR Indian Lake facility and 2027 state park rates",
    "description": "Indian Lake’s South Unit developed campground. Separate from the West Shore campground, several road miles away.",
    "cost": "2027 DNR: $34/$39 modern electric; $29/$34 semi-modern, depending on service.",
    "costDisplay": "DNR 2027 South Unit: modern electric $34 (20/30 amp) or $39 (50 amp); semi-modern $29 or $34. Recreation Passport separate.",
    "season": "2027 DNR reservable season May 1–October 31. Modern toilets/showers listed May 15–October 14.",
    "amenities": "20/30 or selected 50 amp electric, some water views, accessible and pull-through sites, a sanitation station, toilets/showers when in season.",
    "costSourceName": "Michigan DNR 2027 rates and operating dates",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false
  },
  "s421": {
    "website": "https://www.michigan.gov/recsearch/parks/indianlake",
    "sourceName": "Michigan DNR West Shore feature and 2027 state park rates",
    "sourceUrl": "https://www.michigan.gov/recsearch/parks/indianlake",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/parks/indianlake",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates"
    ],
    "description": "Indian Lake West Shore wooded semi-modern campground off CR 455, distinct from the South Unit. 20-amp service, vault toilets and water points; no modern showers in this loop.",
    "cost": "2027 DNR: $29/night, 20-amp semi-modern electric.",
    "costDisplay": "$29 per site per night on 2027 DNR table. Recreation Passport is separate. DNR advertises showers at the other campground for a separate fee.",
    "season": "2027: June 7–September 3, local first come, first served. DNR calls this “walk-in only”; drive-up vehicle access to designated sites, self-register at the West contact station or South office.",
    "access": "Travel via County Road 455 to the West Shore entrance; not the South park entrance. Follow current on-site self-registration and weather notices.",
    "amenities": "20A electric, vault toilets, drinking fountains and jug fillers. Carry-in launch is in the associated day-use area, not a campsite.",
    "showers": "No showers at West Shore; DNR lists $5 per shower at the South campground.",
    "costSourceName": "Michigan DNR 2027 rates and operating dates",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false
  },
  "s584": {
    "layer": "modern",
    "layerLabel": "Modern campgrounds",
    "categoryLabel": "Modern Campground",
    "rawCategory": "municipal campground",
    "owner": "City of Manistique",
    "website": "https://manistiquelakeshorecampground.org/",
    "sourceUrl": "https://manistiquelakeshorecampground.org/",
    "sourceUrls": [
      "https://manistiquelakeshorecampground.org/",
      "https://www.campspot.com/book/manistiquelakeshorecampground",
      "https://cms3.revize.com/revize/manistique/5%20Year%20Rec%20Plan%202025-2029.pdf#page=29"
    ],
    "sourceName": "City of Manistique recreation plan and campground operator",
    "description": "City-operated Lake Michigan campground with full-hookup RV pads and a separate tent-only rustic section. This is not an Indian Lake state park unit.",
    "cost": "Paid municipal campground; check current nightly rate in the official booking calendar.",
    "costDisplay": "The city’s campground links to its live booking calendar for rates by site and stay. Older aggregator starting prices removed.",
    "costSourceName": "City campground booking calendar",
    "costSourceUrl": "https://www.campspot.com/book/manistiquelakeshorecampground",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true,
    "season": "Operator says 2027 bookings open January 1, 2027. Check bookable dates through its current calendar.",
    "access": "320 Traders Point, Manistique. Paid campground entrance is separate from public day-use pavilion access.",
    "amenities": "Paved pull-through options, 50/30-amp hookups, Wi-Fi, dump station, restrooms, showers, laundry and primitive tent sites.",
    "showers": "Yes, per primary operator.",
    "trailheads": "Adjacent to Manistique boardwalk and Lake Michigan shoreline.",
    "reviewSummary": "Municipal Campground on the Lake Michigan waterfront, with separate tent and RV site types."
  }
};
  for(const row of rows)if(Object.hasOwn(facts,row.id))Object.assign(row,facts[row.id]);
})();

/* v23.1.339: flag Muskallonge reservations and verify Headquarters Lake equestrian camping. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const a={
  "s628": {
    "website": "https://www.michigan.gov/recsearch/parks/muskallonge",
    "sourceUrl": "https://www.michigan.gov/recsearch/parks/muskallonge",
    "sourceName": "Michigan DNR current Muskallonge Lake State Park alert",
    "cost": "Previous posted rate $35 20/30A, $40 50A; upcoming rate not verified while reservations are paused.",
    "costDisplay": "DNR still reports reservations temporarily unavailable for an enhancement project. Rates from the previous season are not a 2027 quote.",
    "season": "DNR’s campground page still shows reservations temporarily unavailable as checked December 18, 2026. The announced December 14 target was for an update, not reopening. No confirmed 2027 dates.",
    "currentStatus": "2027 camping reservations paused according to the DNR’s currently posted notice; no verified reopening update.",
    "verificationDate": "2026-12-18",
    "costNeedsReview": true
  },
  "s373": {
    "website": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/headquarterslakeeq",
    "sourceUrl": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/headquarterslakeeq",
    "sourceName": "Michigan DNR Headquarters Lake facility and amenity table",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/sfcampgroundsa-m/headquarterslakeeq",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table"
    ],
    "description": "Nine reservable equestrian campsites at Headquarters Lake. DNR asks visitors without horses to use other nearby campgrounds when practical.",
    "cost": "$20 per night per DNR campground roster; vehicle Recreation Passport separate.",
    "costDisplay": "DNR identifies $20 nightly rustic fee. Use the site-specific state reservation link for availability.",
    "costSourceName": "DNR state forest campground amenity table",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false,
    "access": "From Newberry take M-123 and County Road 407. Reserve all nine sites in the state camping system; this is not first come, first served.",
    "season": "DNR lists open all year but roads and the campground are not plowed. Confirm actual winter access and drinking-water service.",
    "amenities": "Equestrian and normal tent/trailer sites, vault toilets, hand-pump drinking water in service, no electric hookups. Carry-in water access at the day-use area is separate.",
    "showers": "No"
  }
};
  for(const row of rows)if(Object.hasOwn(a,row.id))Object.assign(row,a[row.id]);
})();

/* v23.1.340: county reservation source and the three Tahquamenon backcountry sites. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const facts={
  "s570": {
    "website": "https://www.lucecountymi.com/parks-recreation",
    "sourceUrl": "https://www.lucecountymi.com/parks-recreation",
    "sourceUrls": [
      "https://www.lucecountymi.com/parks-recreation",
      "https://www.lucecountyparkandcampground.com/"
    ],
    "sourceName": "Luce County park agency and linked reservation site",
    "cost": "Paid county campground; verify overnight rate through the county’s linked reservation site.",
    "costDisplay": "County day-use permits, dump fees and shower charges are separate from camping. Current nightly rate not independently posted on the county page.",
    "costSourceName": "County park visitor information",
    "costSourceUrl": "https://www.lucecountymi.com/parks-recreation",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true,
    "season": "County advertises Memorial Day into October, weather permitting. Use its current booking link for individual dates.",
    "description": "County-operated 45-site back-in campground with 30/50A and water at 3266 County Road 478, McMillan. Distinct from nearby private Big Lake Campground.",
    "access": "Use the camping entrance at 3266 County Road 478. The county’s park page links the current reservation service.",
    "amenities": "45 back-in sites; county lists water and 30/50-amp power. Dump station and showers available with county charges as applicable."
  },
  "mi-tahquamenon-clark-lake-backcountry-campsite": {
    "website": "https://www.michigan.gov/recsearch/parks/TahquamenonFalls",
    "sourceUrl": "https://www.michigan.gov/recsearch/parks/TahquamenonFalls",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/parks/TahquamenonFalls",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates"
    ],
    "sourceName": "DNR Tahquamenon Falls backcountry camping and 2027 rate schedule",
    "cost": "$20/night per DNR’s 2027 backcountry campsite list. Reservation required.",
    "costDisplay": "DNR’s 2027 table lists $20 per backcountry campsite per night; park entrance and vehicle Recreation Passport are separate.",
    "costSourceName": "DNR 2027 camping and lodging rates and operating dates",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false,
    "season": "DNR 2027 table lists reservations year-round. Confirm current trail gates, weather and access before arrival.",
    "access": "Hike in to this named reservable backcountry site. Park lists a 1–5 mile hike for the three backcountry sites depending on site and trailhead; no drive-in access.",
    "amenities": "Picnic table, fire ring and primitive latrine. No modern restrooms, showers or hookups."
  },
  "mi-tahquamenon-wilderness-backcountry-campsite": {
    "website": "https://www.michigan.gov/recsearch/parks/TahquamenonFalls",
    "sourceUrl": "https://www.michigan.gov/recsearch/parks/TahquamenonFalls",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/parks/TahquamenonFalls",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates"
    ],
    "sourceName": "DNR Tahquamenon Falls backcountry camping and 2027 rate schedule",
    "cost": "$20/night per DNR’s 2027 backcountry campsite list. Reservation required.",
    "costDisplay": "DNR’s 2027 table lists $20 per backcountry campsite per night; park entrance and vehicle Recreation Passport are separate.",
    "costSourceName": "DNR 2027 camping and lodging rates and operating dates",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false,
    "season": "DNR 2027 table lists reservations year-round. Confirm current trail gates, weather and access before arrival.",
    "access": "Hike in to this named reservable backcountry site. Park lists a 1–5 mile hike for the three backcountry sites depending on site and trailhead; no drive-in access.",
    "amenities": "Picnic table, fire ring and primitive latrine. No modern restrooms, showers or hookups."
  },
  "mi-tahquamenon-old-stove-backcountry-campsite": {
    "website": "https://www.michigan.gov/recsearch/parks/TahquamenonFalls",
    "sourceUrl": "https://www.michigan.gov/recsearch/parks/TahquamenonFalls",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/parks/TahquamenonFalls",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates"
    ],
    "sourceName": "DNR Tahquamenon Falls backcountry camping and 2027 rate schedule",
    "cost": "$20/night per DNR’s 2027 backcountry campsite list. Reservation required.",
    "costDisplay": "DNR’s 2027 table lists $20 per backcountry campsite per night; park entrance and vehicle Recreation Passport are separate.",
    "costSourceName": "DNR 2027 camping and lodging rates and operating dates",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false,
    "season": "DNR 2027 table lists reservations year-round. Confirm current trail gates, weather and access before arrival.",
    "access": "Hike in to this named reservable backcountry site. Park lists a 1–5 mile hike for the three backcountry sites depending on site and trailhead; no drive-in access.",
    "amenities": "Picnic table, fire ring and primitive latrine. No modern restrooms, showers or hookups."
  }
};
  for(const row of rows)if(Object.hasOwn(facts,row.id))Object.assign(row,facts[row.id]);
})();

/* v23.1.341: consolidate Bewabic alias while keeping the verified park campground and four walk-in pads. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const facts={
  "s76": {
    "lat": 46.08877011,
    "lng": -88.43360979,
    "website": "https://www.michigan.gov/recsearch/parks/bewabic",
    "sourceUrl": "https://www.michigan.gov/recsearch/parks/bewabic",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/parks/bewabic",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
      "https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsA-D/bewabic_camp_map.pdf?rev=f8379ef420884725913e1af996f5b466",
      "https://services3.arcgis.com/Jdnp1TjADvSDxMAX/ArcGIS/rest/services/DNRRecreationSearchPointsOPENDATA/FeatureServer/0/4264"
    ],
    "sourceName": "Michigan DNR campground GIS feature 4264 and 2027 Bewabic rates",
    "siteForm": "official modern campground with walk-in tent sites",
    "locationPrecision": "Exact DNR-published campground feature 4264, a campground reference, not a particular pad.",
    "description": "One 130-site state campground in loops A, B and C, including four non-electric walk-in rustic sites. Not a separate county campground.",
    "cost": "2027 DNR: $27 (20/30A) or $32 (50A) modern; semi-modern $22/$27. Verify walk-in tent rate during booking.",
    "costDisplay": "Modern 20/30A $27, modern 50A $32; semi-modern 20/30A/toilets $22, 50A $27 per DNR for 2027. No separate walk-in rate quoted; Recreation Passport separate.",
    "season": "DNR lists 2027 May 15–October 14 reservations and open shower/toilet buildings during the reservable season.",
    "access": "Use Bewabic State Park’s campground road from the signed park entrance. Four rustic sites require a short walk of up to 125 yards from the designated parking area; site numbers were recently changed.",
    "amenities": "130-site DNR campground; electric and modern toilets/showers in service. Four no-power walk-in tent sites are part of the same campground. Sanitation station and paved roads.",
    "showers": "Yes during the published operating season.",
    "costSourceName": "Michigan DNR 2027 rates and operating dates",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false,
    "consolidatedLegacyIds": [
      "s78"
    ]
  },
  "s682": {
    "website": "https://parks.ironmi.com/parks/camping/pentoga_park/",
    "sourceUrl": "https://parks.ironmi.com/parks/camping/pentoga_park/",
    "sourceUrls": [
      "https://parks.ironmi.com/parks/camping/pentoga_park/",
      "https://ironmi.com/pentoga-park"
    ],
    "sourceName": "Iron County Pentoga Park official booking and operating page",
    "description": "Iron County’s campground on Chicagon Lake, off CR 424. Do not substitute the county fairgrounds reservation page.",
    "cost": "Paid county campground; verify the current nightly, monthly or seasonal rate at official booking.",
    "costDisplay": "The county directly books paid campsites; confirm the current price rather than relying on an older aggregator tariff. Monthly rate requires a 30-day reservation.",
    "costSourceName": "Iron County park reservation system",
    "costSourceUrl": "https://parks.ironmi.com/parks/camping/pentoga_park/",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true,
    "season": "County reports opening the Friday before Memorial Day; verify current end date and seasonal availability with the county.",
    "amenities": "Water and 30A hookups, no sewer hookups at sites, dump station; two shower/restroom buildings. County pages differ on site totals."
  }
};
  for(const row of rows)if(Object.hasOwn(facts,row.id))Object.assign(row,facts[row.id]);
  window.CAMPING_STATE_DATA.MI=rows.filter(row=>row.id!=="s78");
})();

/* v23.1.342: Deer Lake and Lake Ottawa current campground facts. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const patch={
  "s236": {
    "website": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/deerlake",
    "sourceUrl": "https://www.michigan.gov/recsearch/sfcampgroundsa-m/deerlake",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/sfcampgroundsa-m/deerlake",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table"
    ],
    "sourceName": "Michigan DNR location and current campground roster",
    "cost": "$20/night published by DNR; Recreation Passport separate.",
    "costDisplay": "DNR roster lists $20 per night. First come, first served; register at the kiosk.",
    "costSourceName": "Michigan DNR official campground roster",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/state-forest-campgrounds/amenity-table",
    "costCheckedYear": 2026,
    "costCheckedDate": "2026-12-18",
    "costNeedsReview": false,
    "season": "Weather dependent according to DNR; verify conditions before relying on the forest road.",
    "access": "State directs from Amasa via Old US 141 North, Corral Road and The Grade; use campground entrance not day-use access.",
    "description": "Twelve designated first-come rustic tent and small-trailer sites on Deer Lake. Separate from lake access/boat ramp.",
    "amenities": "Vault toilets and hand-pump drinking water when available. No hookups or showers."
  },
  "s1034": {
    "website": "https://www.fs.usda.gov/r09/ottawa/recreation/lake-ottawa-recreation-area",
    "sourceUrl": "https://www.fs.usda.gov/r09/ottawa/recreation/lake-ottawa-recreation-area",
    "sourceUrls": [
      "https://www.fs.usda.gov/r09/ottawa/recreation/lake-ottawa-recreation-area",
      "https://www.recreation.gov/camping/campgrounds/10047120"
    ],
    "sourceName": "Ottawa National Forest specific campground and linked official reservations",
    "cost": "Forest Service lists $22 per night, plus separate day-use/boat fees when applicable.",
    "costDisplay": "Posted camping $22/night. Verify next season during booking. Day use/boat launch listed at $5 per vehicle/day or $30 per season, not an overnight charge.",
    "costSourceName": "Ottawa official facility fee panel",
    "costSourceUrl": "https://www.fs.usda.gov/r09/ottawa/recreation/lake-ottawa-recreation-area",
    "costCheckedYear": 2026,
    "costCheckedDate": "2026-12-18",
    "costNeedsReview": false,
    "description": "32 developed non-electric Ottawa National Forest sites; campground is distinct from the day-use boat ramp and picnic facility.",
    "season": "Last posted campground season May 22–September 30, 2026; verify 2027 reservation availability. Day-use pavilion listed closed for rehabilitation.",
    "access": "Use posted campground access, not the lakeside day-use launch; see Forest Service’s booking link.",
    "amenities": "Water and a dump station, flush toilets; no hookups. Do not assume the day-use pavilion has reopened."
  }
};
  for(const row of rows)if(Object.hasOwn(patch,row.id))Object.assign(row,patch[row.id]);
})();

/* v23.1.344: verify Twin Lakes 2027 and Hart’s Trail Camp owner booking. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const patch={
  "s1064": {
    "website": "https://www.michigan.gov/recsearch/parks/twinlakes",
    "sourceUrl": "https://www.michigan.gov/recsearch/parks/twinlakes",
    "sourceName": "Michigan DNR current Twin Lakes State Park and 2027 table",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/parks/twinlakes",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates"
    ],
    "cost": "2027 DNR: $34 for 20/30A, $39 for 50A.",
    "costDisplay": "2027 DNR lists Twin Lakes State Park electric campsites at $34 (20/30 amp) or $39 (50 amp). The park’s mini-cabin is booked separately. Vehicle Recreation Passport separate.",
    "season": "2027 DNR reservations May 15–October 14; modern restrooms for the reservable season.",
    "costSourceName": "Michigan DNR 2027 rates and operating dates",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false,
    "description": "Drive-in electric campground at Twin Lakes State Park in Houghton County. Different named state forest campground in the Lower Peninsula is not this place."
  },
  "s1066": {
    "name": "Hart’s Trail Camp",
    "website": "https://www.hipcamp.com/en-US/land/michigan-hart-s-trail-camp-llc-7rvhlxk8",
    "sourceUrl": "https://www.hipcamp.com/en-US/land/michigan-hart-s-trail-camp-llc-7rvhlxk8",
    "sourceUrls": [
      "https://www.hipcamp.com/en-US/land/michigan-hart-s-trail-camp-llc-7rvhlxk8",
      "https://www.facebook.com/HartsTrailCamp/"
    ],
    "sourceName": "Camp host’s active booking listing",
    "description": "Host advertises three bookable choices: tent-only, one RV/tent option, and a parked camper rental. Private property, not public dispersed camping or the trail staging area.",
    "cost": "Paid private camping. Check host calendar and fees for your dates.",
    "costDisplay": "Paid private booking by category; verify the current quote and availability directly with the host.",
    "costSourceName": "Camp host booking listing",
    "costSourceUrl": "https://www.hipcamp.com/en-US/land/michigan-hart-s-trail-camp-llc-7rvhlxk8",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true,
    "season": "Check host’s posted dates and current access; winter camping not confirmed.",
    "access": "Use host-provided arrival directions after booking; site and trails are on separate pieces of the campground experience. No overnight access inferred along public Trail 17/B."
  }
};
  for(const row of rows)if(Object.hasOwn(patch,row.id))Object.assign(row,patch[row.id]);
})();

/* v23.1.345: Houghton township and village primary campground operating details. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const patch={
  "s1055": {
    "website": "https://www.stantontownship.com/township-agate-beach.php",
    "sourceUrl": "https://www.stantontownship.com/township-agate-beach.php",
    "sourceName": "Stanton Township Agate Beach campground operator",
    "cost": "$20/night; first-come, no reservations.",
    "costDisplay": "Township charges $20/night; self-register and pay at setup. Day use is donation optional, not free camping.",
    "costSourceUrl": "https://www.stantontownship.com/township-agate-beach.php",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false,
    "season": "Township states open year-round without plowing. Trash service May to October, depending on season.",
    "description": "Stanton Township’s 25 rustic sites on Lake Superior, separate from the North Canal/Breakers day-use property.",
    "access": "Use signed Agate Beach near Toivola. Select an open site and self-register using the mailbox and pipe. No driving or parking guarantee in snow.",
    "amenities": "No hookups. Three pit toilets and hand-pump water when operational. Verify actual rig fit on unassigned sites."
  },
  "s1057": {
    "website": "https://www.houghtoncountyarena.com/recreation-beach-campground.php",
    "sourceUrl": "https://www.houghtoncountyarena.com/recreation-beach-campground.php",
    "sourceName": "City of Hancock current campground price and reservation page",
    "cost": "City lists $18/night tent, $28 regular, and $35 for select 50A, water, or waterfront sites.",
    "costDisplay": "City’s posted nightly prices: $18 tents, $28 regular sites, and $35 select waterfront, water and 50A sites. Check final total for specific dates.",
    "costSourceUrl": "https://www.houghtoncountyarena.com/recreation-beach-campground.php",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": false,
    "season": "City says May 15–October 15. Reservations open at 9 a.m. on the first business day after January 1, per the current operator page.",
    "description": "Hancock-operated wooded campground and beach across the canal from Houghton. 58 electric RV sites and 14 tent sites are distinct from free public beach access."
  },
  "s1060": {
    "website": "https://www.lakelinden.net/campground.html",
    "sourceUrl": "https://www.lakelinden.net/campground.html",
    "sourceName": "Village of Lake Linden official campground and booking",
    "cost": "Paid village campground; check current site dates and rates in official booking.",
    "costDisplay": "Rates are not posted on the current village campground information page. Use its official linked booking tool rather than the older camper-reported rates.",
    "costSourceUrl": "https://www.lakelinden.net/campground.html",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true,
    "season": "Village page confirms campground open during the 2026 Torch Lake cleanup; the 2026 swim closure specifically applied to the beach. Check current campground booking dates and do not assume the same 2027 beach conditions.",
    "description": "The village lists 27 water/electric sites and separate rustic sites for tents, distinct from the municipal day-use beach.",
    "amenities": "27 sites with water and electric, rustic tent sites, and nearby restroom/pavilion facilities. No assurance about swimming while under advisories."
  },
  "s821": {
    "website": "https://www.schoolcrafttownship.net/campground",
    "sourceUrl": "https://www.schoolcrafttownship.net/campground",
    "sourceName": "Schoolcraft Township official Big Traverse Bay campground reservation page",
    "cost": "Paid township camping; verify posted current nightly rate at booking.",
    "costDisplay": "Township requires an online reservation before all stays. Use its site-specific reservation link to confirm price.",
    "costSourceUrl": "https://www.schoolcrafttownship.net/campground",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true,
    "season": "Township’s 2027 camp-host notice gives mid-May to mid-October as the expected season. Confirm actual booking dates.",
    "description": "Eight rustic tent sites and two rustic RV/trailer sites on Lake Superior. This is Schoolcraft Township in Houghton County, not Schoolcraft County.",
    "access": "Reserve online before camping. Day park and boat ramp are separate uses; no overnight permission by parking at either.",
    "amenities": "Hand pump and vault toilet, no hookups or Wi-Fi, limited cell service."
  }
};
  for(const row of rows)if(Object.hasOwn(patch,row.id))Object.assign(row,patch[row.id]);
})();

/* v23.1.346: verify operating rules for three Ontonagon local grounds. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const patch={
  "s666": {
    "website": "https://ontonagontownshippark.com/rates-and-rules",
    "sourceUrl": "https://ontonagontownshippark.com/rates-and-rules",
    "sourceName": "Ontonagon Township official rates, first-come and same-day hold rules",
    "cost": "Paid campground; site category and residency affect rates; see current operator’s list.",
    "costDisplay": "Separate rates for tent, inland, premium lakeside and township residents. Use the township’s current list; 2026 rates may change for next season.",
    "costSourceName": "Ontonagon Township campground rate page",
    "costSourceUrl": "https://ontonagontownshippark.com/rates-and-rules",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true,
    "description": "Township’s Lake Superior camping park in Ontonagon village vicinity, distinct from the Ontonagon County park on Lake Gogebic.",
    "access": "First come, no advance campsite reservations. Town says you may phone the park office the day you arrive for a same-day hold if a site is available. Buildings can be reserved separately.",
    "season": "Confirm the next season with the township. Restricted lakeside stay limits apply from June 1 to Labor Day."
  },
  "s1056": {
    "website": "https://ontonagoncounty.org/county-offices/county-park/",
    "sourceUrl": "https://ontonagoncounty.org/wp-content/uploads/2026/04/Park-Rules.pdf#page=1",
    "sourceUrls": [
      "https://ontonagoncounty.org/county-offices/county-park/",
      "https://ontonagoncounty.org/wp-content/uploads/2026/04/Park-Rules.pdf#page=1"
    ],
    "sourceName": "Ontonagon County park and adopted April 2026 camping rules",
    "cost": "Paid permit required; verify current charges on the county’s current park page.",
    "costDisplay": "County camping rules require payment/registration; no verified nightly fee from the current county rule sheet.",
    "costSourceName": "Ontonagon County park and current rules",
    "costSourceUrl": "https://ontonagoncounty.org/wp-content/uploads/2026/04/Park-Rules.pdf#page=1",
    "costCheckedDate": "2026-12-18",
    "costCheckedYear": 2026,
    "costNeedsReview": true,
    "description": "County park campground on Lake Gogebic. Not Ontonagon Township Park on Lake Superior or Gogebic County Park.",
    "access": "County rules accept advance site reservations only for seasonal campers. Other stays need a camping permit; register at the designated sites, not the picnic area or boat ramp.",
    "season": "County rules generally start around May 1; check current dates with the county before arrival."
  },
  "s875": {
    "sourceName": "2026 EGLE active-license roster and Peter Wolfe Chapter 2025 camper guidance",
    "sourceUrl": "https://northcountrytrail.org/files/chapters/pwc/PWC-FAQ-Dec-2025.pdf#page=5",
    "sourceUrls": [
      "https://northcountrytrail.org/files/chapters/pwc/PWC-FAQ-Dec-2025.pdf#page=5",
      "https://thedyrt.com/camping/michigan/michigan-stannard-township-park",
      "https://maps.campendium.com/us/bruce-crossing-mi/nature/stannard-township-rv-park-bruce-crossing"
    ],
    "costDisplay": "Older visitor reports quoted $15/night. Confirm current price and operation with the township.",
    "season": "Current seasonal dates not published by the township. Some directories still carry a 2020 temporary closure; later firsthand use and the 2025 trail chapter list indicate it was not a reliable permanent closure notice.",
    "description": "Licensed Stannard Township campground in Bruce Crossing. Established as a township RV option; verify current walk-in or drive-up operation before relying on it.",
    "access": "Verify present conditions through the township. Historical camping reports, the 2025 trail guide, and license status do not guarantee a site or current hookups."
  }
};
  for(const row of rows)if(Object.hasOwn(patch,row.id))Object.assign(row,patch[row.id]);
})();

/* v23.1.347: Gogebic municipal and county camping rules. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const patch={
  "s1051": {
    "website": "https://ironwoodmi.gov/curry-park-campground/",
    "sourceName": "City of Ironwood 2027 rates and opening dates",
    "sourceUrl": "https://ironwoodmi.gov/curry-park-campground/",
    "cost": "$35–$45/night by hookup (2027).",
    "costDisplay": "2027: 30 amp $35, 50 amp $40, full hookup $45. Online only; no walk-up or phone booking.",
    "costSourceName": "City of Ironwood campground rates",
    "costSourceUrl": "https://ironwoodmi.gov/curry-park-campground/",
    "costCheckedYear": 2027,
    "costCheckedDate": "2026-12-18",
    "costNeedsReview": false,
    "access": "Drive-in campsites for tents and RVs. Published address 690 W. Cloverland Dr.; online reservation only.",
    "season": "Tentatively May 19 through October 10, 2027; registration opens January 5."
  },
  "mi-v231269-eddy-park-sunday-lake-campground": {
    "sourceName": "City of Wakefield linked 2027 rates and reservation policy",
    "sourceUrl": "https://cityofwakefieldmi.gov/wp-content/uploads/2026/12/Campground-Policy-2027.pdf",
    "sourceUrls": [
      "https://cityofwakefieldmi.gov/play/",
      "https://cityofwakefieldmi.gov/wp-content/uploads/2026/12/Campground-Rates-2027.pdf",
      "https://cityofwakefieldmi.gov/wp-content/uploads/2026/12/Campground-Policy-2027.pdf"
    ],
    "cost": "$15/night for rustic walk-in tents, $35 or $50/night for RV sites (2027).",
    "costDisplay": "City’s linked 2027 policy and rate sheet: $15 walk-in tents, $35 standard RV, $50 lots 48–52.",
    "costSourceName": "City of Wakefield linked 2027 rate sheet",
    "costSourceUrl": "https://cityofwakefieldmi.gov/wp-content/uploads/2026/12/Campground-Rates-2027.pdf",
    "costCheckedYear": 2027,
    "costCheckedDate": "2026-12-18",
    "costNeedsReview": false,
    "season": "May 21 through October 3, 2027. Daily, weekly and monthly bookings open February 1, 2027 at 8 a.m. Central.",
    "access": "Use the city’s online reservation link. RV loops are drive-in; the separate rustic tent option is walk-in."
  },
  "s497": {
    "website": "https://www.gogebicforestryandparks.com/lakegogebic",
    "sourceUrl": "https://www.gogebicforestryandparks.com/county-parks",
    "sourceUrls": [
      "https://www.gogebicforestryandparks.com/lakegogebic",
      "https://www.gogebicforestryandparks.com/county-parks"
    ],
    "access": "Drive-in designated campground; reserve online before occupying a site. Separate from Ontonagon County Park and Lake Gogebic State Park.",
    "season": "County parks are currently seasonal-closed. County posts tentative May 7, 2027 opening, with nightly/monthly reservations opening the second Monday of January at 8:30 a.m. Central. Check current 2027 campground dates and rates."
  },
  "s545": {
    "website": "https://www.gogebicforestryandparks.com/littlegirlspoint",
    "sourceUrl": "https://www.gogebicforestryandparks.com/county-parks",
    "sourceUrls": [
      "https://www.gogebicforestryandparks.com/littlegirlspoint",
      "https://www.gogebicforestryandparks.com/county-parks"
    ],
    "access": "Designated campsites on Lake Road, not beach or day-use parking. Reserve online before occupying a site; cell service can be unreliable.",
    "season": "County parks are currently seasonal-closed. County posts tentative May 7, 2027 opening. Check the individual park page for dates and rates."
  },
  "mi-gogebic-county-forest-remote-camping-permit-rule-area-v23115": {
    "website": "https://www.gogebicforestryandparks.com/county-forest",
    "sourceName": "Gogebic County Forestry land-manager rules",
    "sourceUrl": "https://www.gogebicforestryandparks.com/county-forest",
    "sourceUrls": [
      "https://www.gogebicforestryandparks.com/county-forest",
      "https://northcountrytrail.org/files/chapters/nmk/NMK-Segment-Guide-2025.pdf#page=1"
    ],
    "access": "Obtain the special-use permit from county forestry before remote camping. Under general trail guidance alone, do not assume an exception to the county permit rule. Marker does not show a campsite, parking or a route.",
    "verificationStatus": "verified-current-county-remote-camping-permit",
    "verificationDate": "2026-12-18"
  },
  "mi-v231116-mcdonald-lake-county-park-rustic-sites": {
    "season": "Currently seasonal-closed; county parks tentatively open May 7, 2027. At most seven nights per 30 days during the county-defined operating season.",
    "sourceUrls": [
      "https://www.gogebicforestryandparks.com/mcdonald-lake-county-park",
      "https://www.gogebicforestryandparks.com/county-parks"
    ],
    "access": "Free first-come tent camping under this park’s specific rules, not vehicle overnighting. Shoreline sites and the island differ; the marker is the campground area, not the dam, parking lot or a pad."
  }
};
  for(const row of rows)if(Object.hasOwn(patch,row.id))Object.assign(row,patch[row.id]);
})();

/* v23.1.350: NPS off-trail permit reference at the two arrival-area campgrounds. */
(function(){
  const a=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(a))return;
  const ids=new Set(["mi-v231127-isro-washington-creek","mi-v231127-isro-rock-harbor"]);
  for(const x of a)if(ids.has(x.id)){
    x.description+=" For off-trail overnight camping, consult the NPS off-trail permit and zone map. Only the zone assigned on your permit and not currently closed is eligible. This is a designated campground, not an off-trail site.";
    x.sourceUrls=[...new Set([...(x.sourceUrls||[]),"https://www.nps.gov/isro/planyourvisit/off-trail-camping.htm","https://www.nps.gov/isro/planyourvisit/upload/ISRO_Web_Accessible_Backcountry_Camping_Zones.pdf"])];
  }
})();

/* v23.1.352: distinct Straits campground areas and verified Mackinac operators. */
(function(){
  const rows=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(rows))return;
  const patch={
  "s883": {
    "name": "Straits State Park — Upper Campground",
    "lat": 45.854078,
    "lng": -84.721921,
    "sourceUrl": "https://www.michigan.gov/recsearch/parks/straits/",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/parks/straits/",
      "https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsO-S/straits_camp_map.pdf?rev=7a01c31260bc46afb6de86caef5e7a0f#page=1",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates"
    ],
    "description": "Upper loop of Straits State Park’s three-loop system. Larger, more open bluff campsites, some pull-through, with 20/30-amp and some 50-amp sites.",
    "access": "Use the official state park reservation site; the Upper loop is distinct from both Lower loops and the memorial.",
    "season": "Published 2027 reservable camping season: May 15 through October 14.",
    "cost": "$43 or $48/night by service (2027 published modern rates).",
    "costDisplay": "Published 2027 modern rates are $43 or $48; confirm site category on booking.",
    "costNeedsReview": false,
    "costCheckedYear": 2027,
    "costCheckedDate": "2026-12-18",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
    "locationPrecision": "Representative developed Upper Campground area, not the park entrance or an individual pad."
  },
  "s884": {
    "name": "Straits State Park — Lower East and West Campgrounds",
    "lat": 45.849193,
    "lng": -84.717683,
    "sourceUrl": "https://www.michigan.gov/recsearch/parks/straits/",
    "sourceUrls": [
      "https://www.michigan.gov/recsearch/parks/straits/",
      "https://www.michigan.gov/recsearch/-/media/Project/Websites/recsearch/documents/MapsO-S/straits_camp_map.pdf?rev=7a01c31260bc46afb6de86caef5e7a0f#page=1",
      "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates"
    ],
    "description": "Two lakeshore Lower loops of the same Straits State Park campground system. Generally smaller sites for tents and short trailers, with some larger pads.",
    "access": "Reserve a specific lower site using the DNR park page. Map shows the developed Lower campground vicinity, not two extra independently priced facilities or shoreline camping.",
    "season": "Published 2027 reservable camping season: May 15 through October 14.",
    "cost": "Published 2027: $38 semi-modern no-electric and up to $48 for modern sites.",
    "costDisplay": "Confirm the 2027 rate for your exact site in the state booking system. Group sites have separate rules and fee.",
    "costNeedsReview": false,
    "costCheckedYear": 2027,
    "costCheckedDate": "2026-12-18",
    "costSourceUrl": "https://www.michigan.gov/dnr/things-to-do/camping-and-lodging/camping-and-lodging-rates-and-operating-dates",
    "locationPrecision": "Representative developed Lower campground area, not an individual pad, park entrance or beach."
  },
  "s169": {
    "website": "https://castlerockcampark.com/About/about.html",
    "sourceUrl": "https://castlerockcampark.com/About/about.html",
    "sourceName": "Castle Rock Lakefront Campark operator",
    "description": "Private paid visitor campground on Mackinac Trail. Not Castle Rock Ponds dispersed camping, federal lake frontage or a municipal park.",
    "access": "Drive-in to the operator at 2811 Mackinac Trail. Site-specific utility mix, seasonal rates and reservations through the operator."
  },
  "s564": {
    "website": "https://www.loonspointcampground.com/park-rates",
    "sourceUrl": "https://www.loonspointcampground.com/park-rates",
    "sourceName": "Loons Point private operator 2026 rates",
    "description": "Private paid campground and marina on M-134, separately operated from Cedarville RV and Hessel.",
    "cost": "Operator’s 2026 tariff: $25 rustic tent, $30 electric tent, standard RV from $40; current 2027 price not verified.",
    "costDisplay": "Published 2026 rates only; check the operator for current exact date and site rates.",
    "costSourceUrl": "https://www.loonspointcampground.com/park-rates",
    "costCheckedYear": 2026,
    "costCheckedDate": "2026-12-18",
    "costNeedsReview": true,
    "access": "Drive-in visitor campsites by reservation through the private operator."
  },
  "s915": {
    "website": "https://www.tikirvpark.com/",
    "sourceUrl": "https://www.tikirvpark.com/",
    "sourceName": "Tiki RV Park operator",
    "description": "Private paid campground at 200 S Airport Road, St. Ignace, within walking distance of ferry docks. Separate from the airport campground on Bois Blanc.",
    "access": "Use the operator’s current reservation listing for available drive-in sites and rates."
  }
};
  for(const x of rows)if(Object.hasOwn(patch,x.id))Object.assign(x,patch[x.id]);
})();

/* v23.1.353: keep inherited ID for Riverview only. */
(function(){
  const x=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(x))return;
  const row=x.find(y=>y.id==="mi-v231115-bay-mills-riverview-sunrise-rv-park");
  if(row)Object.assign(row,{
  "name": "Bay Mills Riverview Park & Campground",
  "lat": 46.449906,
  "lng": -84.597794,
  "owner": "Bay Mills Indian Community",
  "description": "Separately bookable Bay Mills campground at Riverview Park. Member and non-member bookings available; not Sunrise RV Park or Gumshoes.",
  "website": "https://www.destinationbaymills.com/riverview-park-campground/",
  "sourceUrl": "https://www.destinationbaymills.com/riverview-park-campground/",
  "sourceName": "Bay Mills Indian Community and current authorized Riverview booking",
  "sourceUrls": [
    "https://www.baymills.org/recreation",
    "https://www.destinationbaymills.com/riverview-park-campground/",
    "https://www.roverpass.com/c/riverview-park-brimley-mi/",
    "https://maps.campendium.com/us/brimley-mi/camping-rv/bay-mills-riverview-campground",
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=-84.604,46.446,-84.594,46.4541&bboxSR=4326&imageSR=4326&f=image"
  ],
  "cost": "$40/night non-member or $25/night enrolled Bay Mills member (published starting rates).",
  "costDisplay": "Current booking listings show rates from $40 general / $25 Bay Mills member. Confirm date and RV site with the park.",
  "costNeedsReview": false,
  "costSourceName": "Riverview authorized booking page",
  "costSourceUrl": "https://www.roverpass.com/c/riverview-park-brimley-mi/",
  "costCheckedYear": 2026,
  "costCheckedDate": "2026-12-18",
  "access": "Use the dedicated Riverview campground loop off West Lakeshore Drive. Operator visitor page gives 12084; booking listing gives 12061. Both describe the same park; follow posted campground directions, not the nearby resort.",
  "amenities": "Full-hookup RV campground with showers, dump, beach access and developed pads. Separate campground from the day-use sports area.",
  "season": "Current booking page gives May 10–October 18; verify your year and chosen dates there.",
  "locationPrecision": "Representative developed Riverview RV pad loop, not the adjoining beach or sports field.",
  "coordinateConfidence": "Aerial campground loop agrees with tribally promoted park and independently named overnight site.",
  "verificationStatus": "verified-separated-from-sunrise-v23.1.353",
  "verificationDate": "2026-12-18",
  "verificationNotes": "Retained the inherited ID for Riverview because its former coordinate was in the northern Riverview vicinity. Sunrise has a separate resort address and footprint.",
  "extraLinks": "Riverview booking | https://www.roverpass.com/c/riverview-park-brimley-mi/",
  "dataCorrectionVersion": "v23.1.353"
});
})();

/* v23.1.355: Delta county bookings and forest permit linkage. */
(function(){
  const z=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(z))return;
  const p={
  "s650": {
    "sourceUrl": "https://deltacountymi.gov/parks/",
    "sourceUrls": [
      "https://deltacountymi.gov/parks/",
      "https://deltacountymi.gov/parks/rates-fees-policies/"
    ],
    "season": "The county has closed the 2026 camping season. 2027 online stays opened December 1; the campground generally opens in May. Verify specific dates and site numbering.",
    "access": "Register for a designated site through the county’s campground link. Seasonal and monthly stays are handled by county park staff; camping is not permitted in the day-use area."
  },
  "s716": {
    "sourceUrl": "https://deltacountymi.gov/parks/",
    "sourceUrls": [
      "https://deltacountymi.gov/parks/",
      "https://deltacountymi.gov/parks/rates-fees-policies/"
    ],
    "cost": "$25 rustic tent, $40 electric/water, $45 full-hookup or waterfront; see current county charges.",
    "costDisplay": "Current posted county rate examples: $25 rustic tent, $40 electric/water, $45 full hookup or waterfront; Pioneer cabin price separate.",
    "costCheckedYear": 2026,
    "costCheckedDate": "2026-12-18",
    "costSourceUrl": "https://deltacountymi.gov/parks/rates-fees-policies/",
    "costNeedsReview": false,
    "season": "2027 online stays opened December 1; camping generally opens in May. Check current site number and dates on the booking page.",
    "access": "Designated sites only; book with Delta County. An announced future bathhouse project is not a current campground closure."
  },
  "mi-delta-county-forestland-rustic-camping-permit-rule-area-v23082": {
    "website": "https://deltacountymi.gov/parks/forestland/",
    "sourceUrl": "https://deltacountymi.gov/parks/forestland/",
    "sourceUrls": [
      "https://deltacountymi.gov/parks/forestland/",
      "https://deltacountymi.gov/wp-content/uploads/2026/03/parks-rules-day-use-full.pdf#page=1"
    ],
    "access": "Obtain the free county permit before camping. County warns of spring gate closure during thaw, poor southeast secondary road and no facilities. This is a rule reference, not a verified campsite or vehicle waypoint.",
    "cost": "Free county permit required.",
    "costDisplay": "Delta County publishes free rustic camping permits through the Parks Manager.",
    "costNeedsReview": false,
    "costSourceUrl": "https://deltacountymi.gov/parks/forestland/",
    "costCheckedDate": "2026-12-18"
  }
};
  for(const x of z)if(Object.hasOwn(p,x.id))Object.assign(x,p[x.id]);
})();

/* v23.1.356: Marquette operators and current posted rates. */
(function(){
  const x=window.CAMPING_STATE_DATA && window.CAMPING_STATE_DATA.MI;
  if(!Array.isArray(x))return;
  const p={
  "s922": {
    "name": "Marquette Tourist Park Campground",
    "website": "https://marquettemi.gov/community-services/parks-and-recreation/tourist-park/",
    "sourceUrl": "https://marquettemi.gov/community-services/parks-and-recreation/tourist-park/",
    "sourceUrls": [
      "https://marquettemi.gov/community-services/parks-and-recreation/tourist-park/",
      "https://marquettemi.gov/wp-content/uploads/2026/10/Fee-Schedule-FY2027_adopted.pdf#page=30"
    ],
    "access": "Use the city’s campground reservation system and designated campground driveway, not the separate beach or trail parking.",
    "cost": "$30 primitive/tent, $45 electric or $55 full hookup (2027).",
    "costDisplay": "Published 2027 nightly rates: tent $30, electric $45, full hookup $55; $7 city reservation fee.",
    "costCheckedYear": 2027,
    "costCheckedDate": "2026-12-18",
    "costSourceUrl": "https://marquettemi.gov/wp-content/uploads/2026/10/Fee-Schedule-FY2027_adopted.pdf#page=30",
    "costNeedsReview": false
  },
  "s306": {
    "website": "https://www.noquetrails.org/forestville-campground",
    "sourceUrl": "https://www.noquetrails.org/forestville-campground",
    "sourceName": "Noquemanon Trails Network operator",
    "description": "Designated paid NTN rustic campground, not the Forestville Basin or a trailhead overnight parking lot.",
    "cost": "$30/night per operator.",
    "costDisplay": "Noquemanon Trails Network lists $30/night. Trail donations and firewood are separate.",
    "costCheckedYear": 2026,
    "costCheckedDate": "2026-12-18",
    "costSourceUrl": "https://www.noquetrails.org/forestville-campground",
    "costNeedsReview": false,
    "access": "Use the NTN campsite page for size, check-in and booking details; do not camp in the adjacent trailhead lot."
  },
  "s289": {
    "website": "https://forsythtownship.org/campground/",
    "sourceUrl": "https://www.campspot.com/park/farquar-mesta-tourist-park-campground",
    "sourceUrls": [
      "https://forsythtownship.org/campground/",
      "https://www.campspot.com/park/farquar-mesta-tourist-park-campground"
    ],
    "season": "Booking lists a seasonal closure October 12 through May 7; confirm the individual nightly date online.",
    "cost": "Booking lists $30 electric or from $43 full hookup; verify tent rate separately.",
    "costDisplay": "Published booking prices depend on facility and date; standard electric from $30 and full hookups from $43.",
    "costCheckedYear": 2026,
    "costCheckedDate": "2026-12-18",
    "costSourceUrl": "https://www.campspot.com/park/farquar-mesta-tourist-park-campground",
    "costNeedsReview": true
  },
  "s687": {
    "website": "https://www.travelmarquette.com/directory/perkins-park/",
    "sourceUrl": "https://www.travelmarquette.com/directory/perkins-park/",
    "season": "Seasonal Big Bay county campground on Lake Independence; check county schedule and posted winter conditions.",
    "description": "Distinct county campground, not the Lake Independence day lot, winter fishing access or an overnight boat-launch site."
  },
  "s191": {
    "website": "https://chocolayrivercamping.com/overview/",
    "sourceUrl": "https://chocolayrivercamping.com/overview/",
    "sourceName": "Private Chocolay River RV & Campgrounds operator",
    "description": "Paid private 75-site drive-in campground off M-28 with hookups and tent sites. Separate from river township paddle-in platforms and Ojibwa Casino RV Park.",
    "access": "Use signed Eagles Pass Trail and the operator’s booking page. Don’t use the township launch or casino entrance."
  }
};
  for(const row of x)if(Object.hasOwn(p,row.id))Object.assign(row,p[row.id]);
})();
