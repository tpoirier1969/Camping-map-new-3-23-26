(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  if (!wi) return;
  const rules = 'https://www.richlandcenterwi.gov/parksrec/page/camping-richland-center';
  const brochure = 'https://www.richlandcenterwi.gov/sites/default/files/fileattachments/parks_amp_recreation/page/2526/campsites.pdf';
  const parks = 'https://www.richlandcenterwi.gov/parksrec/page/';
  const rows = [
    ['krouskop-park', 'Krouskop Park Campground', 43.3463, -90.3876, 35,
      '1050 N. Orange Street', 'Water, electric hookups and portable restrooms.',
      'krouskop-park-1050-n-orange-st', 'https://www.pdga.com/course-directory/course/krouskop-park'],
    ['old-millpond', 'Old Millpond Park Campground', 43.3354, -90.3922, 35,
      '600 W. Seminary Street', 'Water, electric hookups and portable restrooms.',
      'old-mill-pond-park-600-w-seminary-st', 'https://rvpath.com/parks/wisconsin/old-mill-pond-park-campground'],
    ['lions-park', 'Lions Park Campground', 43.3581, -90.3883, 25,
      '23595 State Hwy 80 N.', 'Electric hookups only; no water or restrooms.',
      'lions-park-23595-state-hwy-80-n', 'https://rvpath.com/parks/wisconsin/lions-park-campground']
  ];
  for (const [key,name,lat,lng,fee,address,amenities,park,coordinateSourceUrl] of rows) {
    const id = 'wi-richland-center-' + key + '-campground-v23124';
    if (wi.some(x => x.id === id)) continue;
    wi.push({
      id,name,lat,lng,layer:'rustic',categoryLabel:'Rustic / Primitive',layerLabel:'Rustic / Primitive',
      county:'Richland',nearestTown:'Richland Center',stateCode:'WI',stateName:'Wisconsin',
      owner:'City of Richland Center',ownerLevel:'Municipal',siteForm:'campground',
      subtype:'paid municipal RV campground',legalityStatus:'Verified Legal',cost:'Paid',
      description:key==='lions-park' ? 'Two designated sites for self-contained RVs.' :
        'Designated sites for motorhomes and towable RVs.',
      access:address+'. Use the city campground map for the designated camping area; register and pay before setting up.',
      amenities,costDisplay:'$'+fee+'/night; 14 nights maximum per 30-day period.',
      season:'April 15–October 15; request off-season approval at least 7 days ahead. No water off-season.',
      userFacingCaution:'Paid campground, not boondocking. No stand-alone tent camping outside city-approved events; tents may accompany a registered RV.',
      sourceUrl:rules,website:rules,officialRulesUrl:rules,coordinateSourceUrl,
      sources:[rules,brochure,parks+park,coordinateSourceUrl],exactCampsiteLocation:false,nonRoutingReference:true,
      locationPrecision:'Park-area reference checked against the named location; not an entrance or campsite pad.',
      lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.480'
    });
  }
})();
