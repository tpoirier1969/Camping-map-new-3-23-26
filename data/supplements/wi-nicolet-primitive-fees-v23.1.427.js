(function () {
  'use strict';
  const rows = window.CAMPING_STATE_DATA?.WI;
  if (!rows) return;
  const catalog = id => 'https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/query?where=SITE_ID%3D%27' + id + '%27&outFields=SITE_ID%2CSITE_NAME%2CSITE_TYPE%2CSEASONAL_OPERATIONAL_STATUS%2CFEE_CHARGED%2CFEE_TYPE&returnGeometry=true&outSR=4326&f=pjson';
  const checks = [
    {
      id: 'wi-cnf-farr-lake-nicolet-boondocking-v2318', federalId: '56113',
      name: 'Farr Lake Primitive Camping (Area Reference)',
      group: 'Farr Lake',
      report: 'https://thedyrt.com/camping/wisconsin/bear-paw-dispersed',
      feeNote: 'A camper listing points to Bear Paw for payment. Verify the payment point and current fee on posted signs.'
    },
    {
      id: 'wi-cnf-mountain-lake-road-3-v2318', federalId: '56118',
      name: 'Mountain Lakes Primitive Camping (Mountain Lake Road #3)',
      group: 'Mountain Lakes',
      report: 'https://thedyrt.com/camping/wisconsin/mountain-lakes-wi',
      feeNote: 'A 2024 camper reported $5 per night and a payment point off County Road T. Verify current signs; this does not establish fees for other spots along Mountain Lakes Road.'
    }
  ];
  for (const item of checks) {
    const r = rows.find(row => row.id === item.id);
    if (!r) continue;
    const fee = 'Camping fee confirmed by the Forest Service. Current rate not verified.';
    Object.assign(r, {
      name: item.name,
      layer: 'rustic', layerLabel: 'Rustic / Primitive', categoryLabel: 'Rustic / Primitive',
      subtype: 'fee-bearing primitive camping area', rawCategory: 'fee-bearing primitive camping area',
      exactCampsiteLocation: false, nonRoutingReference: true, siteGeometryType: 'Non-routing camping area reference',
      description: 'The Forest Service lists ' + item.group + ' as an open, fee-bearing primitive camping area. ' + item.feeNote,
      cost: fee, costDisplay: fee, feeSourceUrl: catalog(item.federalId),
      sourceUrl: catalog(item.federalId), sourceName: 'USDA Forest Service recreation inventory and camper payment report',
      sources: [...new Set([catalog(item.federalId), item.report, r.sourceUrl, r.coordinateSourceUrl].filter(Boolean))],
      sourceSummary: 'Current Forest Service recreation inventory lists this named camping group as open and charging a fee. The prior marker is within about 40 m of the agency area point.',
      access: 'Use signed campsites and follow posted road conditions and closures. No precise driveway or parking spot was verified.',
      userFacingCaution: 'Paid primitive camping, not a free boondocking site. Area reference only; check current signs and access.',
      locationPrecision: 'Existing area reference near the Forest Service camping-area point, not an individual campsite or driveway.',
      verificationStatus: 'verified-official-camping-area-and-fee',
      lastChecked: '2026-12-20', dataCorrectionVersion: 'v23.1.427'
    });
  }
})();
