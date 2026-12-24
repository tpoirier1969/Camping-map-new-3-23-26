window.CAMPING_APP_VERSION = "v23.1.765";
window.CAMPING_APP_BUILD = "idaho-dam-ridge-seagull-bay";
window.CAMPING_DATA_VERSION = "v23.1.765";
window.CAMPING_DATA_BUILD = "idaho-dam-ridge-seagull-bay";
window.CAMPING_VERSION = "v23.1.765";
window.CAMPING_BUILD = {
  version: "v23.1.765",
  build: "idaho-dam-ridge-seagull-bay",
  dataVersion: "v23.1.765",
  dataBuild: "idaho-dam-ridge-seagull-bay",
  released: "2026-12-24",
  label: "Idaho Dam Ridge and Seagull Bay camping references"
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
