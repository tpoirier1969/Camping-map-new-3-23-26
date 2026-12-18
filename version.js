window.CAMPING_APP_VERSION = "v23.1.282";
window.CAMPING_APP_BUILD = "mi-horseshoe-mackinac-wilderness";
window.CAMPING_DATA_VERSION = "v23.1.282";
window.CAMPING_DATA_BUILD = "mi-horseshoe-mackinac-wilderness";
window.CAMPING_VERSION = "v23.1.282";
window.CAMPING_BUILD = {
  version: "v23.1.282",
  build: "mi-horseshoe-mackinac-wilderness",
  dataVersion: "v23.1.282",
  dataBuild: "mi-horseshoe-mackinac-wilderness",
  released: "2026-12-18",
  label: "Add backpack camping areas at Horseshoe Bay and Mackinac Wilderness"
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
