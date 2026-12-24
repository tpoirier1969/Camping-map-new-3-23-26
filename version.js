window.CAMPING_APP_VERSION = "v23.1.746";
window.CAMPING_APP_BUILD = "idaho-pilot-camping";
window.CAMPING_DATA_VERSION = "v23.1.746";
window.CAMPING_DATA_BUILD = "idaho-pilot-camping";
window.CAMPING_VERSION = "v23.1.746";
window.CAMPING_BUILD = {
  version: "v23.1.746",
  build: "idaho-pilot-camping",
  dataVersion: "v23.1.746",
  dataBuild: "idaho-pilot-camping",
  released: "2026-12-24",
  label: "Idaho pilot-only camping areas"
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
