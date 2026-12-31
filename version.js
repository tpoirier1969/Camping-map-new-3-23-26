window.CAMPING_APP_VERSION = "v23.1.1087";
window.CAMPING_APP_BUILD = "ny-six-rustic-tracts";
window.CAMPING_DATA_VERSION = "v23.1.1087";
window.CAMPING_DATA_BUILD = "ny-six-rustic-tracts";
window.CAMPING_VERSION = "v23.1.1087";
window.CAMPING_BUILD = {
  version: "v23.1.1087",
  build: "ny-six-rustic-tracts",
  dataVersion: "v23.1.1087",
  dataBuild: "ny-six-rustic-tracts",
  released: "2026-12-31",
  label: "New York verified rustic tracts and seasonal easement"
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
