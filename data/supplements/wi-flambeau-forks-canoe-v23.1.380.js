(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const a=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const r={
  "id": "wi-flambeau-forks-canoe-camp",
  "name": "Forks Canoe Camp",
  "stateCode": "WI",
  "stateName": "Wisconsin",
  "county": "Sawyer",
  "nearestTown": "Winter",
  "lat": 45.64647,
  "lng": -90.79372,
  "layer": "boat-backpack",
  "categoryLabel": "Boat / Backpack",
  "subtype": "two designated free canoe-in campsites",
  "owner": "Wisconsin DNR — Flambeau River State Forest",
  "ownerLevel": "State",
  "siteForm": "designated canoe campground group",
  "markerType": "official-canoe-camp-area",
  "exactCampsiteLocation": false,
  "nonRoutingReference": true,
  "description": "Two secluded DNR-designated canoe campsites on river left just below the North and South Fork confluence, near river mile 48.6. The marker is the junction reference, not a tent pad or launch. This is one of the 14 camp groups in the broader Flambeau River listing.",
  "amenities": "Pit toilet, picnic tables and fire rings. Bring drinking water and pack out trash.",
  "access": "Paddle in; look for the designated camps on the left bank just downstream after the two forks join. No road approach, overnight vehicle parking or safe take-out at the junction is implied. Check water levels and local notices.",
  "costDisplay": "No fee. First come, first served; one night per stay.",
  "sourceUrl": "https://dnr.wisconsin.gov/topic/StateForests/flambeauriver/recreation/camping",
  "website": "https://dnr.wisconsin.gov/topic/StateForests/flambeauriver/recreation/camping",
  "officialMapUrl": "https://apps.dnr.wi.gov/water/waterDetail.aspx?key=1849218",
  "coordinateSourceUrl": "https://wisconsintrailguide.com/2024/paddle/pdf/guide-flambeauNorth5.pdf#page=3",
  "sourceName": "Wisconsin DNR river-camping inventory and watershed station 10030517; Wisconsin Trail Guide FN5 confluence waypoint and campsite description",
  "locationPrecision": "Published river confluence waypoint for orientation only; sites are on the nearby downstream left bank. Not vehicle navigable or an exact shoreline landing.",
  "lastChecked": "2026-12-19",
  "verificationStatus": "verified-v23.1.380-canoe-group-confluence-reference",
  "dataCorrectionVersion": "v23.1.380"
};
if(!a.some(x=>x.id===r.id||x.name===r.name))a.push(r);
})();
