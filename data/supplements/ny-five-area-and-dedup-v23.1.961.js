(function(){
'use strict';
const state=window.CAMPING_STATE_DATA?.NY;if(!state)return;
const pairs=[["ny-area-1958", "ny-east-branch-fish-creek-state-forest-walkin-area"], ["ny-area-2721", "ny-degrasse-state-forest-walkin-area"], ["ny-area-1079", "ny-whiskey-flats-state-forest-walkin-area"], ["ny-area-970", "ny-steam-mill-state-forest-walkin-area"]];
for(const [keepId,dropId] of pairs){
 const keep=state.find(r=>r.id===keepId),di=state.findIndex(r=>r.id===dropId);
 if(!keep||di<0)continue;const dup=state[di];
 // Same source, exact same access coordinate, same area concept. Preserve original outline, stable ID and enrich from later reference.
 if(keep.lat!==dup.lat||keep.lng!==dup.lng||keep.sourceUrl!==dup.sourceUrl||keep.exactCampsiteLocation!==false||dup.exactCampsiteLocation!==false||!keep.nonRoutingReference||!dup.nonRoutingReference)continue;
 keep.sources=[...new Set([...(keep.sources||[]),...(dup.sources||[])])];
 keep.legacyIds=[...new Set([...(keep.legacyIds||[]),dropId,...(dup.legacyIds||[])])];
 for(const k of ['county','nearestTown','locationPrecision','lastChecked'])if(dup[k])keep[k]=dup[k];
 if(dup.description&&!keep.description.includes(dup.description))keep.description+=' '+dup.description;
 keep.dataCorrectionVersion='v23.1.961';
 state.splice(di,1);
}
const rows=[
  {
    "id": "ny-morgan-hill-atlarge-walkin-area",
    "name": "Morgan Hill State Forest — primitive at-large camping area",
    "lat": 42.794834,
    "lng": -76.009683,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Onondaga / Cortland",
    "nearestTown": "Fabius / Truxton / Cuyler",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check permit requirements and access",
    "description": "DEC permits dispersed primitive camping outside designated pads, at least 150 feet from roads, trails and water; ranger permit required for more than three nights or ten or more campers. Spruce Pond marked campsites are excluded from at-large rules; seasonal roads may not be maintained in winter.",
    "website": "https://dec.ny.gov/places/morgan-hill-state-forest",
    "sourceUrl": "https://dec.ny.gov/places/morgan-hill-state-forest",
    "coordinateSourceUrl": "https://dec.ny.gov/places/morgan-hill-state-forest",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/morgan-hill-state-forest",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Area access reference only; hike or paddle to legal site. Check seasonal access and posted restrictions.",
    "legalityStatus": "DEC explicitly authorizes primitive at-large camping subject to specific limitations.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-28",
    "dataCorrectionVersion": "v23.1.961",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC official access reference: Shackham Road parking; not a campsite."
  },
  {
    "id": "ny-hunts-pond-atlarge-walkin-area",
    "name": "Hunts Pond State Forest — primitive at-large camping area",
    "lat": 42.594337,
    "lng": -75.369561,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "Chenango",
    "nearestTown": "New Berlin",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check permit requirements and access",
    "description": "DEC permits dispersed primitive camping outside designated pads, at least 150 feet from roads, trails and water; ranger permit required for more than three nights or ten or more campers. The former Hunts Pond State Park area is excluded from at-large camping; use designated sites there and obtain the applicable seasonal permit.",
    "website": "https://dec.ny.gov/places/hunts-pond-state-forest",
    "sourceUrl": "https://dec.ny.gov/places/hunts-pond-state-forest",
    "coordinateSourceUrl": "https://dec.ny.gov/places/hunts-pond-state-forest",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/hunts-pond-state-forest",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Area access reference only; hike or paddle to legal site. Check seasonal access and posted restrictions.",
    "legalityStatus": "DEC explicitly authorizes primitive at-large camping subject to specific limitations.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-28",
    "dataCorrectionVersion": "v23.1.961",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC official access reference: Hunts Pond Road forest approach; not a campsite."
  },
  {
    "id": "ny-wolf-lake-atlarge-walkin-area",
    "name": "Wolf Lake State Forest — primitive at-large camping area",
    "lat": 44.313014,
    "lng": -75.328309,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "St. Lawrence",
    "nearestTown": "Hermon / Edwards",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check permit requirements and access",
    "description": "DEC permits dispersed primitive camping outside designated pads, at least 150 feet from roads, trails and water; ranger permit required for more than three nights or ten or more campers. Designated campsites and lean-tos are separate.",
    "website": "https://dec.ny.gov/places/wolf-lake-state-forest",
    "sourceUrl": "https://dec.ny.gov/places/wolf-lake-state-forest",
    "coordinateSourceUrl": "https://dec.ny.gov/places/wolf-lake-state-forest",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/wolf-lake-state-forest",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Area access reference only; hike or paddle to legal site. Check seasonal access and posted restrictions.",
    "legalityStatus": "DEC explicitly authorizes primitive at-large camping subject to specific limitations.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-28",
    "dataCorrectionVersion": "v23.1.961",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC official access reference: Ames Road West parking; not a campsite."
  },
  {
    "id": "ny-horseshoe-lake-atlarge-walkin-area",
    "name": "Horseshoe Lake Wild Forest — primitive at-large camping area",
    "lat": 44.13796,
    "lng": -74.591632,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "St. Lawrence / Hamilton",
    "nearestTown": "Tupper Lake / Long Lake",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check permit requirements and access",
    "description": "DEC permits dispersed primitive camping outside designated pads, at least 150 feet from roads, trails and water; ranger permit required for more than three nights or ten or more campers. Respect posted closures, private lands, and separate designated campsites.",
    "website": "https://dec.ny.gov/places/bog-river-complex",
    "sourceUrl": "https://dec.ny.gov/places/bog-river-complex",
    "coordinateSourceUrl": "https://dec.ny.gov/places/bog-river-complex",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/bog-river-complex",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Area access reference only; hike or paddle to legal site. Check seasonal access and posted restrictions.",
    "legalityStatus": "DEC explicitly authorizes primitive at-large camping subject to specific limitations.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-28",
    "dataCorrectionVersion": "v23.1.961",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC official access reference: Bridge Brook Pond parking and trailhead; not a campsite."
  },
  {
    "id": "ny-lows-lake-atlarge-walkin-area",
    "name": "Lows Lake (Bog River Flow) state-land camping area — primitive at-large camping area",
    "lat": 44.11558,
    "lng": -74.62622,
    "stateCode": "NY",
    "stateName": "New York",
    "county": "St. Lawrence / Hamilton",
    "nearestTown": "Tupper Lake / Long Lake",
    "owner": "New York State DEC",
    "layer": "boat-backpack",
    "categoryLabel": "Boat / Backpack",
    "subtype": "Official primitive at-large camping area",
    "cost": "Free",
    "costDisplay": "Free; check permit requirements and access",
    "description": "DEC allows camping on eligible state land outside the 39 designated sites, with 150-foot setbacks from roads, paths, and water; no private land. Parties of no more than nine; permits required for stays beyond three nights and for shared landings June–August. Pole, Gooseneck, and Frying Pan islands closed to public camping; no public motorboat use. Lower Dam is a paddle access reference only.",
    "website": "https://dec.ny.gov/places/bog-river-complex",
    "sourceUrl": "https://dec.ny.gov/places/bog-river-complex",
    "coordinateSourceUrl": "https://dec.ny.gov/places/bog-river-complex",
    "officialRulesUrl": "https://dec.ny.gov/things-to-do/camping/primitive",
    "sources": [
      "https://dec.ny.gov/places/bog-river-complex",
      "https://dec.ny.gov/things-to-do/camping/primitive"
    ],
    "access": "Area access reference only; hike or paddle to legal site. Check seasonal access and posted restrictions.",
    "legalityStatus": "DEC explicitly authorizes primitive at-large camping subject to specific limitations.",
    "userFacingCaution": "Not a campsite, vehicle overnight location or navigation pin.",
    "lastChecked": "2026-12-28",
    "dataCorrectionVersion": "v23.1.961",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false,
    "locationPrecision": "DEC official access reference: Lower Dam hand launch; not a campsite."
  }
];
const ids=new Set(state.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){state.push(row);ids.add(row.id);}
})();
