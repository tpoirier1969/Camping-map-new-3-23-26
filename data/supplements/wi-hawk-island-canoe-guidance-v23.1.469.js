(function () {
  'use strict';
  const site = window.CAMPING_STATE_DATA?.WI?.find(x => x.id === 'wi-black-river-sf-hawk-island-canoe-sites-v23113');
  if (!site) return;
  const water = 'https://dnr.wisconsin.gov/topic/StateForests/blackriver/recreation/water';
  const camping = 'https://dnr.wisconsin.gov/topic/StateForests/blackriver/recreation/camping';
  const paddler = 'https://wisconsintrailguide.com/paddle/black-river-cormican.html';
  Object.assign(site, {
    nonRoutingReference: true, exactCampsiteLocation: false, siteGeometryType: 'Approximate canoe-camping reference',
    description: 'Two primitive canoe/kayak tent sites below Hawk Island on the Black River, described separately from Hawk Island Landing. The paddling guide reports a free, one-night, first-come stay.',
    access: 'Use a legal launch and approach by water; no vehicle access to the campsites. Check water levels, dam conditions and postings before setting out. The approximate marker does not mark the takeout or an exact tent site.',
    amenities: 'Paddling guide lists picnic tables, fire rings and a shared toilet. Bring drinking water.',
    cost: 'Free', costDisplay: 'Free per the paddling guide; confirm current rules before departure.',
    stayLimit: 'One night per the paddling guide.',
    permitRequired: 'The canoe-site guide does not specify a permit. Confirm current canoe-site rules with the forest office; the general backpack permit is not confirmation of a canoe-site requirement.',
    sourceName: 'Wisconsin DNR Black River water access and Wisconsin Trail Guide Black River Falls–Irving segment',
    sourceUrl: paddler, website: water, officialRulesUrl: camping, officialMapUrl: water,
    userFacingCaution: 'Do not camp in the landing or parking area or drive to this marker. The river campsites, general backpack camping and developed campgrounds have different rules.',
    locationPrecision: 'Unverified public-listing reference for the two-site group below Hawk Island; not a pad or navigation destination.',
    reviewSummary: 'Verified the official canoe-only landing separately from the reported two-site paddle-in camp, and did not assume the backpack permit applied.',
    sources: [water, camping, paddler], lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.469'
  });
})();
