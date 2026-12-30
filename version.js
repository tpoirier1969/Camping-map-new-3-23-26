window.CAMPING_APP_VERSION = "v23.1.1060";
window.CAMPING_APP_BUILD = "ny-stormy-ridge-rustic";
window.CAMPING_DATA_VERSION = "v23.1.1060";
window.CAMPING_DATA_BUILD = "ny-stormy-ridge-rustic";
window.CAMPING_VERSION = "v23.1.1060";
window.CAMPING_BUILD = {
  version: "v23.1.1060",
  build: "ny-stormy-ridge-rustic",
  dataVersion: "v23.1.1060",
  dataBuild: "ny-stormy-ridge-rustic",
  released: "2026-12-30",
  label: "New York rustic campsite"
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
