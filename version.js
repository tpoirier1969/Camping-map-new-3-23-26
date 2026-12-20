window.CAMPING_APP_VERSION = "v23.1.415";
window.CAMPING_APP_BUILD = "wi-murphy-flowage-campground";
window.CAMPING_DATA_VERSION = "v23.1.415";
window.CAMPING_DATA_BUILD = "wi-murphy-flowage-campground";
window.CAMPING_VERSION = "v23.1.415";
window.CAMPING_BUILD = {
  version: "v23.1.415",
  build: "wi-murphy-flowage-campground",
  dataVersion: "v23.1.415",
  dataBuild: "wi-murphy-flowage-campground",
  released: "2026-12-19",
  label: "Add Murphy Flowage County Campground and walk-in site"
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
