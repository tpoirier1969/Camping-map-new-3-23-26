window.CAMPING_APP_VERSION = "v23.1.730";
window.CAMPING_APP_BUILD = "idaho-clear-lake-rv";
window.CAMPING_DATA_VERSION = "v23.1.730";
window.CAMPING_DATA_BUILD = "idaho-clear-lake-rv";
window.CAMPING_VERSION = "v23.1.730";
window.CAMPING_BUILD = {
  version: "v23.1.730",
  build: "idaho-clear-lake-rv",
  dataVersion: "v23.1.730",
  dataBuild: "idaho-clear-lake-rv",
  released: "2026-12-24",
  label: "Idaho Clear Lake Country Club RV campground"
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
