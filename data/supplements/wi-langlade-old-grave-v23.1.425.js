(function () {
  'use strict';
  const rows = window.CAMPING_STATE_DATA?.WI;
  if (!rows) return;
  const inventory = 'https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/query?where=SITE_ID%3D%2756120%27&outFields=SITE_ID%2CSITE_NAME%2CSITE_TYPE%2CSEASONAL_OPERATIONAL_STATUS%2CFEE_CHARGED&returnGeometry=true&outSR=4326&f=pjson';
  const road = 'https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_RoadBasic_01/MapServer/0/61620626';
  const mvum = 'https://apps.fs.usda.gov/arcx/rest/services/EDW/EDW_MVUM_01/MapServer/1';
  const history = 'https://www.fs.usda.gov/Internet/FSE_DOCUMENTS/stelprdb5424063.pdf#page=5';
  const conditions = 'https://www.fs.usda.gov/r09/chequamegon-nicolet/conditions';
  const site = {
    id: 'wi-cnf-old-grave-road-camping-area-56120',
    name: 'Old Grave Road Primitive Camping (Area Reference)',
    stateCode: 'WI', stateName: 'Wisconsin', county: 'Langlade', nearestTown: 'Langlade',
    lat: 45.177527, lng: -88.646488,
    layer: 'rustic', categoryLabel: 'Rustic / Primitive', layerLabel: 'Rustic / Primitive',
    owner: 'USDA Forest Service — Chequamegon-Nicolet National Forest', ownerLevel: 'Federal',
    markerType: 'system', subtype: 'fee-bearing primitive camping area',
    siteGeometryType: 'Non-routing camping area reference', exactCampsiteLocation: false, nonRoutingReference: true,
    description: 'The Forest Service inventory lists Old Graves CA as an open, fee-bearing camping area in the Nicolet National Forest. The older November 2021 out-of-service listing is historical; verify current signs and conditions before travel.',
    costDisplay: 'Fee shown in current Forest Service inventory. Amount and payment method not verified.',
    access: 'Near Old Grave Road (FR 2317) along the Oconto River. The Forest Service classifies the nearby road as high-clearance. Legal vehicle access to the camping pull-in and trailer turnaround were not verified. Follow the current Motor Vehicle Use Map and on-site closures; this marker is not a driving destination.',
    userFacingCaution: 'Camping area reference only; no exact campsite, parking or verified drive-in approach.',
    sourceName: 'USDA Forest Service recreation inventory site 56120 and Road Basic GIS; Census county boundary',
    sourceUrl: inventory, coordinateSourceUrl: inventory, website: conditions, officialRulesUrl: conditions, motorVehicleSourceUrl: mvum,
    sources: [inventory, road, mvum, history, conditions],
    locationPrecision: 'Rounded Forest Service recreation inventory area coordinate, checked against Census county boundary and Wisconsin DNR managed-lands GIS.',
    lastChecked: '2026-12-20', verificationStatus: 'verified-official-area-fee-access-unconfirmed',
    dataCorrectionVersion: 'v23.1.425'
  };
  if (!rows.some(row => row.id === site.id || row.name === site.name)) rows.push(site);
})();
