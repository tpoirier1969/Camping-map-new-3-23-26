window.CAMPING_APP_VERSION = "v23.1.393";
window.CAMPING_APP_BUILD = "wi-woodboro-lakes-dispersed";
window.CAMPING_DATA_VERSION = "v23.1.393";
window.CAMPING_DATA_BUILD = "wi-woodboro-lakes-dispersed";
window.CAMPING_VERSION = "v23.1.393";
window.CAMPING_BUILD = {
  version: "v23.1.393",
  build: "wi-woodboro-lakes-dispersed",
  dataVersion: "v23.1.393",
  dataBuild: "wi-woodboro-lakes-dispersed",
  released: "2026-12-19",
  label: "Map Woodboro Lakes seasonal dispersed camping"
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
