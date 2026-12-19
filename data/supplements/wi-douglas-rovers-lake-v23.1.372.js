(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const a=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const record={
  "id": "wi-douglas-rovers-lake-campsite-v231372",
  "name": "Rovers Lake North Country Trail Campsite",
  "lat": 46.284242126,
  "lng": -91.85109477,
  "stateCode": "WI",
  "stateName": "Wisconsin",
  "county": "Douglas",
  "nearestTown": "Solon Springs",
  "layer": "boat-backpack",
  "subtype": "designated hike-in primitive campsite",
  "categoryLabel": "Boat / Backpack",
  "owner": "Wisconsin DNR — Douglas County Wildlife Area",
  "ownerLevel": "State",
  "markerType": "system",
  "exactCampsiteLocation": true,
  "nonRoutingReference": true,
  "description": "One legal primitive campsite on a hill above the north side of Rovers Lake in the Douglas County Wildlife Area (Bird Sanctuary). Not the clubhouse or a place to camp in a vehicle.",
  "access": "Hike in on the North Country Trail. County M / Center Bird Road is a separate signed trail access, not the campsite. Pack water: NCTA reports that the shrinking lake is an unreliable water source.",
  "costDisplay": "Douglas County special camping permit required per NCTA waypoint. County lists $25 per shelter for a five-day permit; obtain in advance.",
  "website": "https://dnr.wisconsin.gov/topic/Lands/WildlifeAreas/douglas",
  "sourceUrl": "https://dnr.wisconsin.gov/topic/Lands/WildlifeAreas/douglas",
  "officialRulesUrl": "https://douglascountywi.gov/235/Special-Camping-Permit",
  "coordinateSourceUrl": "https://northcountrytrail.org/maps/wi_nct_gpx.zip",
  "trailConditionsUrl": "https://northcountrytrail.org/the-trail/trail-alerts/",
  "sourceName": "Wisconsin DNR Wildlife Area; Douglas County permit page; NCTA Wisconsin GPX and trail alerts",
  "locationPrecision": "Official NCTA point_data_wi.gpx campsite waypoint. Nonrouting: this is a foot-access site, not a road arrival or parking point.",
  "lastChecked": "2026-12-19",
  "verificationStatus": "verified-v23.1.372-official-ncta-gpx-campsite",
  "dataCorrectionVersion": "v23.1.372"
};
if (!a.some(x=>x.id===record.id||x.name===record.name)) a.push(record);
})();