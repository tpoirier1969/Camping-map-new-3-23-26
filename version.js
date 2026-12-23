window.CAMPING_APP_VERSION = "v23.1.606";
window.CAMPING_APP_BUILD = "idaho-county-dispersed-and-rest";
window.CAMPING_DATA_VERSION = "v23.1.606";
window.CAMPING_DATA_BUILD = "idaho-county-dispersed-and-rest";
window.CAMPING_VERSION = "v23.1.606";
window.CAMPING_BUILD = {
  version: "v23.1.606",
  build: "idaho-county-dispersed-and-rest",
  dataVersion: "v23.1.606",
  dataBuild: "idaho-county-dispersed-and-rest",
  released: "2026-12-23",
  label: "Idaho rural campgrounds, dispersed areas, and travel rest"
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
