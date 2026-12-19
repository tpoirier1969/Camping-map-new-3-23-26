(function(){
'use strict';
window.CAMPING_STATE_DATA=window.CAMPING_STATE_DATA||{};
const rows=window.CAMPING_STATE_DATA.WI=window.CAMPING_STATE_DATA.WI||[];
const site={
  id:"wi-pepin-morsbach-landing-camping-area",
  name:"Morsbach Shoo-Fly Landing (Camping Area Guide)",
  stateCode:"WI",stateName:"Wisconsin",county:"Pepin",nearestTown:"Ella",
  lat:44.54672,lng:-92.04092,
  layer:"boondocking",categoryLabel:"Boondocking / dispersed",
  subtype:"reported free river camping area",
  owner:"Town of Frankfort (boat access)",ownerLevel:"Municipal",
  markerType:"system",siteGeometryType:"Area / Rule-Area Record",
  exactCampsiteLocation:false,nonRoutingReference:true,
  description:"Visit Pepin County lists free overnight camping at Morsbach Landing on the Chippewa River near Ella. This map point identifies the landing area only. The exact space open to camping and whether tents or vehicle camping are allowed there have not been verified.",
  access:"The state boat-access inventory lists a town-managed public ramp. Follow local signs and confirm where camping is permitted before setting up. Do not camp in the launch lane or assume the parking lot, sandbars, adjacent land or winter approach are open for camping.",
  costDisplay:"Free according to Visit Pepin County; confirm current conditions and any requirements on site.",
  userFacingCaution:"Area guide only, not a campsite, parking recommendation, or driving destination. Check postings and water levels.",
  sourceUrl:"https://visitpepincounty.com/local-waters/",
  officialRulesUrl:"https://townoffrankfort.yolasite.com/ordinances-and-resolutions.php",
  coordinateSourceUrl:"https://openboatlaunch.org/launch/morsbach-shoo-fly-landing-wi/",
  sourceName:"Visit Pepin County camping guide; Wisconsin DNR boat-access record 915 as cited by OpenBoatLaunch; Town of Frankfort ordinances reviewed for access limits.",
  locationPrecision:"Landing reference from the boat-access inventory, not a camping pad or a parcel boundary.",
  lastChecked:"2026-12-19",verificationStatus:"v23.1.402-tourism-camping-area-access-details-unconfirmed",dataCorrectionVersion:"v23.1.402"
};
if(!rows.some(r=>r.id===site.id||r.name===site.name))rows.push(site);
})();
