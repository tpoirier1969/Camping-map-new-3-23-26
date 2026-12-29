window.CAMPING_APP_VERSION = "v23.1.1001";
window.CAMPING_APP_BUILD = "ny-hudson-valley-camping-pause";
window.CAMPING_DATA_VERSION = "v23.1.1001";
window.CAMPING_DATA_BUILD = "ny-hudson-valley-camping-pause";
window.CAMPING_VERSION = "v23.1.1001";
window.CAMPING_BUILD = {
  version: "v23.1.1001",
  build: "ny-hudson-valley-camping-pause",
  dataVersion: "v23.1.1001",
  dataBuild: "ny-hudson-valley-camping-pause",
  released: "2026-12-29",
  label: "New York Hudson Valley River Camp overnight pause"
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
