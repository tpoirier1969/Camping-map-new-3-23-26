window.CAMPING_APP_VERSION = "v23.1.981";
window.CAMPING_APP_BUILD = "ny-hamilton-stream-npt";
window.CAMPING_DATA_VERSION = "v23.1.981";
window.CAMPING_DATA_BUILD = "ny-hamilton-stream-npt";
window.CAMPING_VERSION = "v23.1.981";
window.CAMPING_BUILD = {
  version: "v23.1.981",
  build: "ny-hamilton-stream-npt",
  dataVersion: "v23.1.981",
  dataBuild: "ny-hamilton-stream-npt",
  released: "2026-12-29",
  label: "New York Hamilton Stream and Allegany reserved camping"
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
