window.CAMPING_APP_VERSION = "v23.1.1200";
window.CAMPING_APP_BUILD = "pa-exact-duplicate-and-coordinate-audit";
window.CAMPING_DATA_VERSION = "v23.1.1200";
window.CAMPING_DATA_BUILD = "pa-exact-duplicate-and-coordinate-audit";
window.CAMPING_VERSION = "v23.1.1200";
window.CAMPING_BUILD = {
  version: "v23.1.1200",
  build: "pa-exact-duplicate-and-coordinate-audit",
  dataVersion: "v23.1.1200",
  dataBuild: "pa-exact-duplicate-and-coordinate-audit",
  released: "2026-12-31",
  label: "Deduplicate three Pennsylvania destinations and improve hostel reference"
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
