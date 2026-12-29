(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const rows=[
  {
    "id": "ny-permaculture-living-ellenville",
    "name": "Permaculture Living — Ellenville area",
    "lat": 41.7170379,
    "lng": -74.39571,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Ulster",
    "nearestTown": "Ellenville",
    "owner": "Permaculture Living",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved rustic walk-in tent camping",
    "cost": "Paid or conditional",
    "costDisplay": "Confirm reservation rate",
    "description": "Bookable off-grid tent site; moderate walk from parking, 2WD parking per host, one site, composting toilet and cold shower. Same-day booking up to three months ahead. Recent 2026 stays. Do not use the blocked-off damaged deck; bring needed supplies and verify amenities before arrival.",
    "website": "https://www.hipcamp.com/en-US/land/new-york-permaculture-living-9mxh11l0",
    "sourceUrl": "https://www.hipcamp.com/en-US/land/new-york-permaculture-living-9mxh11l0",
    "coordinateSourceUrl": "https://edits.nationalmap.gov/apps/gaz-domestic/public/search/names/0949508",
    "officialRulesUrl": "https://www.hipcamp.com/en-US/land/new-york-permaculture-living-9mxh11l0",
    "sources": [
      "https://www.hipcamp.com/en-US/land/new-york-permaculture-living-9mxh11l0",
      "https://edits.nationalmap.gov/apps/gaz-domestic/public/search/names/0949508",
      "https://www.permaculturenewyork.com/ellenville-ny"
    ],
    "access": "Reserve with operator; obtain exact arrival instructions before travel.",
    "legalityStatus": "Private reserved overnight camping; no unrestricted camping.",
    "userFacingCaution": "Nonrouting locality marker only, no exact site or road direction. Do not use damaged deck.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.1002",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "GNIS Ellenville populated-place reference only; private campsite location withheld by host."
  },
  {
    "id": "ny-lakeview-camp-sites-dundee",
    "name": "Lakeview Camp Sites — Dundee area",
    "lat": 42.492525358099,
    "lng": -77.11953343317,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Steuben",
    "nearestTown": "Dundee",
    "owner": "Lakeview Camp Sites",
    "layer": "private",
    "categoryLabel": "Private campgrounds",
    "subtype": "Reserved private tent/RV campground",
    "cost": "Paid or conditional",
    "costDisplay": "Confirm reservation rate",
    "description": "Small seasonal campground overlooking Keuka Lake with limited overnight RV (under 30 ft) and tent sites per listing. NY health department 2026 public water list corroborates 14916 State Route 54; older tourism/listings show 14994. Confirm current overnight availability, fees, hookups, and exact entrance before travel.",
    "website": "https://thedyrt.com/camping/new-york/lakeview-camp-sites",
    "sourceUrl": "https://thedyrt.com/camping/new-york/lakeview-camp-sites",
    "coordinateSourceUrl": "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=14916%20State%20Route%2054%20Dundee%20NY%2014837&benchmark=Public_AR_Current&format=json",
    "officialRulesUrl": "https://thedyrt.com/camping/new-york/lakeview-camp-sites",
    "sources": [
      "https://thedyrt.com/camping/new-york/lakeview-camp-sites",
      "https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=14916%20State%20Route%2054%20Dundee%20NY%2014837&benchmark=Public_AR_Current&format=json",
      "https://www.health.ny.gov/environmental/water/drinking/pws_contacts/steu_contacts.htm",
      "https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/corningfingerlakes/2020_OfficialExperienceGuide_08ec667f-7a2e-4ad5-aaa9-87d1af8cfdcc.pdf#page=95",
      "https://www.camping.org/campgrounds/new-york/dundee/lakeview-camp-sites"
    ],
    "access": "Reserve with operator; obtain exact arrival instructions before travel.",
    "legalityStatus": "Private reserved overnight camping; no unrestricted camping.",
    "userFacingCaution": "Nonrouting address reference only; confirm current overnight availability and exact entrance.",
    "lastChecked": "2026-12-29",
    "dataCorrectionVersion": "v23.1.1002",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "US Census interpolated street-address reference, not surveyed entrance/pad; other listings differ by several hundred meters."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
