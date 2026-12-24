window.CAMPING_APP_VERSION = "v23.1.763";
window.CAMPING_APP_BUILD = "idaho-papoose-seven-devils";
window.CAMPING_DATA_VERSION = "v23.1.763";
window.CAMPING_DATA_BUILD = "idaho-papoose-seven-devils";
window.CAMPING_VERSION = "v23.1.763";
window.CAMPING_BUILD = {
  version: "v23.1.763",
  build: "idaho-papoose-seven-devils",
  dataVersion: "v23.1.763",
  dataBuild: "idaho-papoose-seven-devils",
  released: "2026-12-24",
  label: "Idaho Papoose Campground reference"
};
window.APP_VERSION = window.CAMPING_APP_VERSION;
window.DATA_BUILD = window.CAMPING_DATA_BUILD;
(function(){
  try{
    var s=document.createElement('script');
    s.src='ui-hotfix-v23.1.126.js?build='+encodeURIComponent(window.CAMPING_APP_VERSION)+'&ts='+Date.now();
    s.async=true;
    document.head.appendChild(s);
  }catch(_e){}
})();
