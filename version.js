window.CAMPING_APP_VERSION = "v23.1.302";
window.CAMPING_APP_BUILD = "mi-mackinac-chippewa-license-crosswalk";
window.CAMPING_DATA_VERSION = "v23.1.302";
window.CAMPING_DATA_BUILD = "mi-mackinac-chippewa-license-crosswalk";
window.CAMPING_VERSION = "v23.1.302";
window.CAMPING_BUILD = {
  version: "v23.1.302",
  build: "mi-mackinac-chippewa-license-crosswalk",
  dataVersion: "v23.1.302",
  dataBuild: "mi-mackinac-chippewa-license-crosswalk",
  released: "2026-12-18",
  label: "Reconcile Mackinac and Chippewa campground licenses"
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
