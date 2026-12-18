window.CAMPING_APP_VERSION = "v23.1.273";
window.CAMPING_APP_BUILD = "mi-mackinac-round-island-wilderness";
window.CAMPING_DATA_VERSION = "v23.1.273";
window.CAMPING_DATA_BUILD = "mi-mackinac-round-island-wilderness";
window.CAMPING_VERSION = "v23.1.273";
window.CAMPING_BUILD = {
  version: "v23.1.273",
  build: "mi-mackinac-round-island-wilderness",
  dataVersion: "v23.1.273",
  dataBuild: "mi-mackinac-round-island-wilderness",
  released: "2026-12-18",
  label: "Map the Round Island Wilderness boat-in camping area"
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
