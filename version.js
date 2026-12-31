window.CAMPING_APP_VERSION = "v23.1.1123";
window.CAMPING_APP_BUILD = "pa-bikepack-and-elk-creek";
window.CAMPING_DATA_VERSION = "v23.1.1123";
window.CAMPING_DATA_BUILD = "pa-bikepack-and-elk-creek";
window.CAMPING_VERSION = "v23.1.1123";
window.CAMPING_BUILD = {
  version: "v23.1.1123",
  build: "pa-bikepack-and-elk-creek",
  dataVersion: "v23.1.1123",
  dataBuild: "pa-bikepack-and-elk-creek",
  released: "2026-12-31",
  label: "Pennsylvania bikepacking and Elk Creek camping"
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
