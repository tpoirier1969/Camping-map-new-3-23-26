(function () {
  'use strict';
  const wi=window.CAMPING_STATE_DATA?.WI;
  if(!wi)return;
  const viola='https://vi.viola.wi.gov/page/home';
  const violaInfo='https://www.travelwisconsin.com/stay/campgrounds-rv-parks/viola-banker-park';
  const violaMap='https://mapcarta.com/W226828787';
  const ferry='https://vi.ferryville.wi.gov/page/home';
  const ferryInfo='https://www.visitferryville.com/lodging';
  const ferryMap='https://maps.roadtrippers.com/us/ferryville-wi/nature/sugar-creek-park-campground';
  const base={stateCode:'WI',stateName:'Wisconsin',ownerLevel:'Municipal',siteForm:'campground',legalityStatus:'Verified Legal',
    exactCampsiteLocation:false,nonRoutingReference:true,cost:'Paid',lastChecked:'2026-12-21',dataCorrectionVersion:'v23.1.478'};
  const records=[{
    ...base,id:'wi-viola-banker-park-campground-v23124',name:'Viola Banker Park Campground',owner:'Village of Viola',
    county:'Vernon',nearestTown:'Viola',lat:43.505642,lng:-90.671902,
    layer:'modern',categoryLabel:'Modern Campgrounds',layerLabel:'Modern Campgrounds',
    subtype:'paid village campground on the Kickapoo River',
    description:'First-come overnight camping on the Kickapoo River; no reservations. The village posts a 21-day maximum stay.',
    access:'321 W Mill St, Viola. Pay at the Village Office or use the after-hours payment envelopes and drop box as posted.',
    amenities:'Electric campsites, accessible restrooms and showers, picnic areas, and an RV dump station.',
    costDisplay:'$20/night electric; $10/night tents or non-electric. Dump station free for paid campers, $5 for others.',
    userFacingCaution:'Paid village campground, not unrestricted boondocking; check posted river and park conditions.',
    sourceUrl:viola,website:viola,officialRulesUrl:viola,coordinateSourceUrl:violaMap,
    locationPrecision:'Existing park-area coordinate cross-checked against named park mapping; not a campsite or route.',
    sources:[viola,violaInfo,violaMap]
  },{
    ...base,id:'wi-sugar-creek-park-campground-v23124',name:'Sugar Creek Park Campground',owner:'Village of Ferryville',
    county:'Crawford',nearestTown:'Ferryville',lat:43.33995,lng:-91.08233,
    layer:'rustic',categoryLabel:'Rustic / Primitive',layerLabel:'Rustic / Primitive',
    subtype:'paid village campground with some electric',
    description:'Village park campground along Sugar Creek, with 12 electrical hookups and additional tent camping nearby.',
    access:'Highway 35 at Lagoon Street, on the south end of Ferryville. Use signed park access.',
    amenities:'Electric sites, lavatories, picnic shelters and playground equipment. Showers and modern restroom service not confirmed.',
    costDisplay:'$10/day, first come, first served, per village tourism.',
    userFacingCaution:'Paid campground beside a railroad; not boondocking.',
    sourceUrl:ferry,website:ferryInfo,officialRulesUrl:ferryInfo,coordinateSourceUrl:ferryMap,
    locationPrecision:'Existing campground-area coordinate corroborated by independent park listing; not a campsite or route.',
    sources:[ferry,ferryInfo,ferryMap]
  }];
  for(const r of records)if(!wi.some(x=>x.id===r.id))wi.push(r);
})();
