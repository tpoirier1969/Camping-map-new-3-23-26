window.CAMPING_APP_VERSION = "v23.1.311";
window.CAMPING_APP_BUILD = "mi-baraga-keweenaw-license-crosswalk";
window.CAMPING_DATA_VERSION = "v23.1.311";
window.CAMPING_DATA_BUILD = "mi-baraga-keweenaw-license-crosswalk";
window.CAMPING_VERSION = "v23.1.311";
window.CAMPING_BUILD = {
  version: "v23.1.311",
  build: "mi-baraga-keweenaw-license-crosswalk",
  dataVersion: "v23.1.311",
  dataBuild: "mi-baraga-keweenaw-license-crosswalk",
  released: "2026-12-18",
  label: "Reconcile Baraga and Keweenaw campground licenses"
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
