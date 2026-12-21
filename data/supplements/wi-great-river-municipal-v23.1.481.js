(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  if (!wi) return;
  const base={ownerLevel:'Municipal',stateCode:'WI',stateName:'Wisconsin',siteForm:'campground',legalityStatus:'Verified Legal',
    cost:'Paid',nonRoutingReference:true,exactCampsiteLocation:false,lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.481',
    userFacingCaution:'Paid municipal campground, not boondocking.',
    locationPrecision:'Campground-area coordinate, not a campsite pad or a verified driving destination.'};
  const rows=[
    {...base,id:'wi-maiden-rock-village-park-campground',name:'Maiden Rock Village Park Campground',
      county:'Pierce',nearestTown:'Maiden Rock',owner:'Village of Maiden Rock',lat:44.559452,lng:-92.310304,
      layer:'rustic',categoryLabel:'Rustic / Primitive',layerLabel:'Rustic / Primitive',
      subtype:'first-come village RV and tent campground',description:'First-come tent and RV camping on Lake Pepin.',
      amenities:'50-amp hookups at RV sites. The village does not list showers.',
      access:'Village Park off WI-35 in Maiden Rock; use the signed park access.',
      costDisplay:'$25/day for the 50-amp sites; $15/day for tent sites.',
      sourceUrl:'https://www.maidenrock.org/recreation',
      coordinateSourceUrl:'https://maps.campendium.com/us/maiden-rock-wi/camping-rv/maiden-rock-village-park-campground'},
    {...base,id:'wi-stockholm-village-park-campground',name:'Stockholm Village Park Campground',
      county:'Pepin',nearestTown:'Stockholm',owner:'Village of Stockholm',lat:44.48074,lng:-92.26352,
      layer:'rustic',categoryLabel:'Rustic / Primitive',layerLabel:'Rustic / Primitive',
      subtype:'first-come village RV and tent campground',description:'Tent and RV sites on Lake Pepin. First come only. Maximum 30 days.',
      amenities:'Restrooms, drinking water and up to 23 sites with 50-amp service, depending on water levels.',
      season:'May 15–October 15. Flooding can limit access and sites.',
      access:'From WI-35 in Stockholm, turn toward Lake Pepin on Spring Street.',
      costDisplay:'$20/day for unpowered tents; $27/night for RV sites. Weekly and monthly RV rates listed by the village.',
      sourceUrl:'https://www.villageofstockholm.com/park-information',
      coordinateSourceUrl:'https://rv.report/campgrounds/stockholm-village-park-stockholm-wi'},
    {...base,id:'wi-riecks-lake-park-campground',name:'Rieck’s Lake Park & Campground',
      county:'Buffalo',nearestTown:'Alma',owner:'City of Alma',lat:44.35518,lng:-91.93318,
      layer:'modern',categoryLabel:'Modern Campgrounds',layerLabel:'Modern Campgrounds',
      subtype:'municipal campground with electric service and showers',
      description:'Twenty first-come campsites north of Alma along the Great River Road. Register at the onsite self-service booth.',
      amenities:'20- and 30-amp hookups and restrooms with coin-operated showers; no water hookups at the campsites.',
      season:'April 15–October 15.',access:'Signed Rieck’s Lake Park off WI-35 north of Alma.',
      costDisplay:'$20/night; first come, first served.',
      sourceUrl:'https://www.cityofalmawi.gov/departments/parks-recreation/',
      coordinateSourceUrl:'https://maps.campendium.com/us/alma-wi/nature/riecks-lake-park-campground'}
  ];
  for(const r of rows)if(!wi.some(x=>x.id===r.id))wi.push({...r,website:r.sourceUrl,officialRulesUrl:r.sourceUrl,sources:[r.sourceUrl,r.coordinateSourceUrl]});
})();
