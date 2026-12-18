window.CAMPING_APP_VERSION = "v23.1.283";
window.CAMPING_APP_BUILD = "mi-menominee-campground-proof";
window.CAMPING_DATA_VERSION = "v23.1.283";
window.CAMPING_DATA_BUILD = "mi-menominee-campground-proof";
window.CAMPING_VERSION = "v23.1.283";
window.CAMPING_BUILD = {
  version: "v23.1.283",
  build: "mi-menominee-campground-proof",
  dataVersion: "v23.1.283",
  dataBuild: "mi-menominee-campground-proof",
  released: "2026-12-18",
  label: "Update Chalk Hills and Wells campground details"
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
