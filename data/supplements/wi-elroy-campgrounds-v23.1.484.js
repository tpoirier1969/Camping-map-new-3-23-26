(function () {
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const city='https://www.elroywi.com/index.asp?DE=CF9BC9E5-6FFB-4567-995E-02801E7B50CB&SEC=7FC6A0F3-678A-40E2-87E3-0A8381A7750E';
  const thompson='https://www.elroywi.com/index.asp?DE=B42F81AA-A1C9-4713-A6E0-C92339CDFBAA&SEC=2042CA6F-A776-4682-923A-740973331B6A';
  const dnr='https://dnr.wisconsin.gov/topic/parks/elroysparta/recreation/camping';
  const base={stateCode:'WI',stateName:'Wisconsin',county:'Juneau',nearestTown:'Elroy',cost:'Paid',legalityStatus:'Verified Legal',
    siteForm:'campground',nonRoutingReference:true,exactCampsiteLocation:false,lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.484'};
  const rows=[{
    ...base,id:'wi-elroy-city-park-campground-v23124',name:'E.O. Schultz / Elroy City Park Campground',
    owner:'City of Elroy',ownerLevel:'Municipal',lat:43.72966,lng:-90.26821,
    layer:'modern',categoryLabel:'Modern Campgrounds',layerLabel:'Modern Campgrounds',
    subtype:'municipal RV and tent campground',description:'Developed city park camping south of Elroy. Tent sites are first come; the city recommends reserving electric RV sites.',
    access:'301 S. Main Street. Check in or pay at the Elroy Commons Trail Shop on Railroad Street as directed by the city.',
    amenities:'City lists electric, water, sewer and dump station for RV camping; bathrooms and showers are reported by state tourism.',
    costDisplay:'City camping page lists $15–$20/night for tents and $35/night for RVs. Confirm current fees with the city.',
    userFacingCaution:'Paid municipal campground, not boondocking. Distinct from the DNR Elroy walk-in campground.',
    sourceUrl:city,website:city,officialRulesUrl:city,
    coordinateSourceUrl:'https://rvpath.com/parks/wisconsin/e-o-schultz-city-park',
    locationPrecision:'Named campground area; not a campsite pad or verified campground entrance.',
    sources:[city,'https://www.travelwisconsin.com/stay/campgrounds-rv-parks/schultz-city-park','https://rvpath.com/parks/wisconsin/e-o-schultz-city-park']
  },{
    ...base,id:'wi-elroy-dnr-walk-in-campground',name:'Elroy DNR Walk-In Campground (Allen Thompson Memorial Park)',
    owner:'Wisconsin DNR',ownerLevel:'State',lat:43.7457246,lng:-90.2812555,
    layer:'boat-backpack',categoryLabel:'Boat / Backpack',layerLabel:'Boat / Backpack',
    subtype:'designated hike-in / bike-in campsites on the Elroy–Sparta State Trail',
    description:'Primitive walk-in camping along the Elroy–Sparta State Trail at Allen Thompson Memorial Park. The city park name and DNR campground refer to the same walk-in area.',
    access:'Park by the signed Highway 71 trailhead west of Elroy, use the pedestrian underpass and follow signs uphill. No vehicle access to campsites.',
    amenities:'Fire rings, picnic tables, hand-pump water, vault toilets and picnic shelter. No firewood sold onsite.',
    costDisplay:'Paid; make a reservation through the Wisconsin State Park system before setting up. See reservation site for current rates.',
    userFacingCaution:'Walk-in tent camping only; not a drive-in or boondocking location.',
    sourceUrl:dnr,website:dnr,officialRulesUrl:dnr,
    coordinateSourceUrl:'https://thedyrt.com/camping/wisconsin/elroy-campground',
    locationPrecision:'Campground-area reference, not the parking lot, a tent pad or a driving destination.',
    sources:[dnr,thompson,'https://thedyrt.com/camping/wisconsin/elroy-campground']
  }];
  for(const r of rows)if(!wi.some(x=>x.id===r.id))wi.push(r);
})();
