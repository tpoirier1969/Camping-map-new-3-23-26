window.CAMPING_APP_VERSION = "v23.1.644";
window.CAMPING_APP_BUILD = "idaho-municipal-rv-operator-gaps";
window.CAMPING_DATA_VERSION = "v23.1.644";
window.CAMPING_DATA_BUILD = "idaho-municipal-rv-operator-gaps";
window.CAMPING_VERSION = "v23.1.644";
window.CAMPING_BUILD = {
  version: "v23.1.644",
  build: "idaho-municipal-rv-operator-gaps",
  dataVersion: "v23.1.644",
  dataBuild: "idaho-municipal-rv-operator-gaps",
  released: "2026-12-23",
  label: "Idaho municipal and operator campground gaps"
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
