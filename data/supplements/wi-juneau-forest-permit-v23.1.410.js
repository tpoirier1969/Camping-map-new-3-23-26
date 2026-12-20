(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA?.WI;
if(!rows)return;
const plan="https://cms2.revize.com/revize/juneaucountywi/Parks/Comp%20Plan%202021-2035.pdf";
const gis="https://gismap.co.juneau.wi.us/server/rest/services/JuneauCo_PublicGIS/MapServer/10";
const site={
 id:"wi-juneau-county-forest-dispersed-permit",
 name:"Juneau County Forest Dispersed Camping (Permit Area Guide)",
 stateCode:"WI",stateName:"Wisconsin",county:"Juneau",nearestTown:"Clearfield",
 lat:43.943008,lng:-90.125144,
 layer:"boondocking",categoryLabel:"Boondocking / dispersed",layerLabel:"Boondocking / dispersed",
 owner:"Juneau County Forestry and Parks",ownerLevel:"County",
 subtype:"location-specific dispersed camping permit",markerType:"system",siteGeometryType:"Area / Rule-Area Record",
 exactCampsiteLocation:false,nonRoutingReference:true,
 description:"Juneau County issues location-specific permits for camping outside developed campgrounds on eligible county forest land. The county form asks for township, range and section. This point is for orientation in the Clearfield unit only, not the location of a campsite.",
 permitRequired:"Obtain a county permit for the location and dates before setting up; keep a copy with you while camping.",
 stayLimit:"The county’s published permit is valid for 14 days.",
 costDisplay:"Permit required; the published form does not state a fee. Confirm with the county before traveling.",
 access:"Check the county’s current road rules and closures for your vehicle. Never drive past a gate, berm or closure sign. No approved drive-in pad, public parking space or route is verified at this reference point.",
 userFacingCaution:"Forest orientation only. Not a campsite, parking spot or driving destination. Verify the tract and access with the land manager.",
 sourceName:"Juneau County Forest Comprehensive Land Use Plan §§930.4–930.5 and 1010.6; county GIS parcels.",
 sourceUrl:plan+"#page=145",website:plan+"#page=240",officialRulesUrl:plan+"#page=240",officialMapUrl:plan+"#page=270",
 coordinateSourceUrl:gis,locationPrecision:"Interior reference in county forest parcel 1045878, T17N R3E Section 15; not an approved campsite.",
 sources:[plan+"#page=145",plan+"#page=240",plan+"#page=270",gis],
 lastChecked:"2026-12-19",verificationStatus:"verified-county-permit-and-parcel",dataCorrectionVersion:"v23.1.410"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
