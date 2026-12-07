window.CAMPING_APP_VERSION = "v23.1.202";
window.CAMPING_APP_BUILD = "mi-alger-historic-dispersed-leads";
window.CAMPING_DATA_VERSION = "v23.1.202";
window.CAMPING_DATA_BUILD = "mi-alger-historic-dispersed-leads";
window.CAMPING_VERSION = "v23.1.202";
window.CAMPING_BUILD = {
  version: "v23.1.202",
  build: "mi-alger-historic-dispersed-leads",
  dataVersion: "v23.1.202",
  dataBuild: "mi-alger-historic-dispersed-leads",
  released: "2026-12-07",
  label: "Preserve historical Alger camping leads without adding map pins"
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
