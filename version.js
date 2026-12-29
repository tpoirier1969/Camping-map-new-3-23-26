window.CAMPING_APP_VERSION = "v23.1.972";
window.CAMPING_APP_BUILD = "ny-vehicle-access-camping";
window.CAMPING_DATA_VERSION = "v23.1.972";
window.CAMPING_DATA_BUILD = "ny-vehicle-access-camping";
window.CAMPING_VERSION = "v23.1.972";
window.CAMPING_BUILD = {
  version: "v23.1.972",
  build: "ny-vehicle-access-camping",
  dataVersion: "v23.1.972",
  dataBuild: "ny-vehicle-access-camping",
  released: "2026-12-29",
  label: "New York vehicle-access camping verification"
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
