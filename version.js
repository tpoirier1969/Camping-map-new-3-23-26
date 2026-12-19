window.CAMPING_APP_VERSION = "v23.1.406";
window.CAMPING_APP_BUILD = "wi-trempealeau-campgrounds";
window.CAMPING_DATA_VERSION = "v23.1.406";
window.CAMPING_DATA_BUILD = "wi-trempealeau-campgrounds";
window.CAMPING_VERSION = "v23.1.406";
window.CAMPING_BUILD = {
  version: "v23.1.406",
  build: "wi-trempealeau-campgrounds",
  dataVersion: "v23.1.406",
  dataBuild: "wi-trempealeau-campgrounds",
  released: "2026-12-19",
  label: "Show Perrot family campground in Modern with verified hookups"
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
