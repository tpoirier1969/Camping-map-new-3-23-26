window.CAMPING_APP_VERSION = "v23.1.1138";
window.CAMPING_APP_BUILD = "pa-camp-douglass";
window.CAMPING_DATA_VERSION = "v23.1.1138";
window.CAMPING_DATA_BUILD = "pa-camp-douglass";
window.CAMPING_VERSION = "v23.1.1138";
window.CAMPING_BUILD = {
  version: "v23.1.1138",
  build: "pa-camp-douglass",
  dataVersion: "v23.1.1138",
  dataBuild: "pa-camp-douglass",
  released: "2026-12-31",
  label: "Pennsylvania Camp Douglass primitive camp"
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
