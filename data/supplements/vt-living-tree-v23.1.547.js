(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const rows=[
  {
    "id": "vt-living-tree-alliance",
    "name": "Living Tree Alliance Seasonal Tent Camping",
    "lat": 44.24741588,
    "lng": -72.77572388,
    "stateCode": "VT",
    "stateName": "Vermont",
    "layer": "private",
    "categoryLabel": "Private Campground",
    "owner": "Living Tree Alliance",
    "subtype": "seasonal private tent camping by inquiry",
    "cost": "Not listed",
    "costDisplay": "Contact operator for general overnight camping rates; event-specific fee not general rate.",
    "description": "Nonprofit farm/community offering seasonal tent platforms or meadow campsites by inquiry for overnight guests. Composting toilets, handwashing, outdoor shower and summer kitchen. Event camping also advertised, but specific event rates do not establish general price. Facility address reference only, not a campsite.",
    "website": "https://www.livingtreealliance.com/overnight-stays",
    "sourceUrl": "https://www.livingtreealliance.com/overnight-stays",
    "coordinateSourceUrl": "https://services1.arcgis.com/BkFxaEFNwHqX3tAw/arcgis/rest/services/FS_VCGI_OPENDATA_Emergency_SiteStructureAddressPoint_point_SP_v1_VIEW/FeatureServer/0/query?where=upper%28PRIMARYADDRESS%29%20like%20%2796%20LIVING%20TREE%25%27&outFields=PRIMARYADDRESS%2CSITETYPE&f=json&outSR=4326&returnGeometry=true",
    "officialRulesUrl": "https://www.livingtreealliance.com/overnight-stays",
    "sources": [
      "https://www.livingtreealliance.com/overnight-stays",
      "https://www.livingtreealliance.com/events/farm-camp",
      "https://services1.arcgis.com/BkFxaEFNwHqX3tAw/arcgis/rest/services/FS_VCGI_OPENDATA_Emergency_SiteStructureAddressPoint_point_SP_v1_VIEW/FeatureServer/0/query?where=upper%28PRIMARYADDRESS%29%20like%20%2796%20LIVING%20TREE%25%27&outFields=PRIMARYADDRESS%2CSITETYPE&f=json&outSR=4326&returnGeometry=true"
    ],
    "access": "Reserve/inquire with operator before visiting. Tent camping; no vehicle camping or exact campsite location verified.",
    "legalityStatus": "Operator explicitly offers seasonal rustic camping to guests by inquiry.",
    "userFacingCaution": "Private property; prior reservation/inquiry required. Nonrouting published facility reference only, no exact pitch or road-to-site directions.",
    "locationPrecision": "State E911 published facility address point; individual tent pitches unknown.",
    "lastChecked": "2026-12-22",
    "dataCorrectionVersion": "v23.1.547",
    "markerType": "campground_reference",
    "nonRoutingReference": true,
    "exactCampsiteLocation": false
  }
];
const ids=new Set(vt.map(r=>r.id));for(const row of rows)if(!ids.has(row.id)){vt.push(row);ids.add(row.id);}
})();
