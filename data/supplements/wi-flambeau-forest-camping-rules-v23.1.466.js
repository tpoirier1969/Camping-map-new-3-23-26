(function () {
  'use strict';
  const wi = window.CAMPING_STATE_DATA?.WI;
  const site = wi?.find(x => x.id === 'wi-flambeau-river-backpack-camping-area');
  if (!site) return;
  Object.assign(site, {
    nonRoutingReference: true, exactCampsiteLocation: false, markerType: 'system',
    description: 'Free permit-based backpack camping on eligible Flambeau River State Forest land, excluding Native Community Management Areas. Separate primitive hunter camping is available during the nine-day gun deer season with a free permit obtained before October 31.',
    access: 'Get a free backpack camping permit, land restrictions and printed trail maps at forest headquarters. Park at an authorized trailhead, then camp at least one mile from your vehicle and 100 feet from any designated trail or road. The DNR recommends Flambeau Hills trails for first-time backpackers.',
    permitRequired: 'Free special camp permit from forest headquarters; a separate permit is needed for primitive camping during the nine-day gun deer season.',
    cost: 'Free', costDisplay: 'Free with the applicable state forest permit.',
    officialRulesUrl: 'https://dnr.wisconsin.gov/topic/StateForests/flambeauriver/recreation/camping',
    officialMapUrl: 'https://dnr.wisconsin.gov/topic/StateForests/flambeauriver/maps',
    userFacingCaution: 'Forest-wide reference, not a tent pad, RV camping spot, or driving destination. Family campgrounds, canoe camps and the Elk Ridge yurt have separate rules. Check the official maps and your permit for allowed areas and access.',
    lastChecked: '2026-12-21', dataCorrectionVersion: 'v23.1.466'
  });
})();
