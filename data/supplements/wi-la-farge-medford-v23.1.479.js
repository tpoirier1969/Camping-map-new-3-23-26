(function () {
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const la='https://www.lafarge-wisconsin.com/village-park',
    laRef='https://www.goodsam.com/campgrounds-rv-parks/wisconsin/la-farge/la-farge-village-park/cgid-302003680',
    med='https://medfordwi.gov/campground/',
    medRef='https://rv.report/campgrounds/medford-city-park-campground-medford-wi';
  const base={stateCode:'WI',stateName:'Wisconsin',ownerLevel:'Municipal',siteForm:'campground',legalityStatus:'Verified Legal',
    exactCampsiteLocation:false,nonRoutingReference:true,cost:'Paid',lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.479'};
  const records=[{
    ...base,id:'wi-la-farge-village-park-campground-v23124',name:'La Farge Village Park Campground',owner:'Village of La Farge',
    county:'Vernon',nearestTown:'La Farge',lat:43.57984,lng:-90.637592,
    layer:'modern',categoryLabel:'Modern Campgrounds',layerLabel:'Modern Campgrounds',
    subtype:'paid village campground with electricity and showers',
    description:'Sixteen self-service tent and RV sites with electricity, available first come, first served.',
    access:'West Adams Street at the north end of La Farge. Register at the drop box near the restrooms.',
    amenities:'Electric hookups, restrooms, showers, potable water, and a nearby dump station on Lakeview Drive.',
    costDisplay:'$20 RV site; $10 tent site. No reservations.',
    userFacingCaution:'Paid municipal campground, not unrestricted boondocking.',
    sourceUrl:la,website:la,officialRulesUrl:la,coordinateSourceUrl:laRef,
    locationPrecision:'Existing campground area coordinate cross-checked against a named directory; not a pad or route.',
    sources:[la,laRef]
  },{
    ...base,id:'wi-medford-city-park-campground-v23124',name:'Medford City Park Campground',owner:'City of Medford',
    county:'Taylor',nearestTown:'Medford',lat:45.14264,lng:-90.35308,
    layer:'rustic',categoryLabel:'Rustic / Primitive',layerLabel:'Rustic / Primitive',
    subtype:'paid municipal campground with water and electricity',
    description:'Nine first-come campsites along the City Park Millpond. The city lists four 40-foot spaces and five 36-foot spaces.',
    access:'Use marked City Park campground access on Wheelock Avenue. Sanitary disposal is north of the campground on Centennial Parkway by the ball diamonds.',
    amenities:'Water and electricity; 30–50 amp on the west side, 120-volt service on the east. Showers and modern restroom services not confirmed.',
    costDisplay:'$15/day; max 14 days. No reservations.',
    season:'May 1 through September 30, according to the city.',
    userFacingCaution:'Paid municipal campground, not unrestricted boondocking.',
    sourceUrl:med,website:med,officialRulesUrl:med,coordinateSourceUrl:medRef,
    locationPrecision:'Existing campground area coordinate corroborated by a named directory; not a pad or route.',
    sources:[med,medRef]
  }];
  for(const r of records)if(!wi.some(x=>x.id===r.id))wi.push(r);
})();
