window.CAMPING_APP_VERSION = "v23.1.512";
window.CAMPING_APP_BUILD = "vermont-initial-public-camping";
window.CAMPING_DATA_VERSION = "v23.1.512";
window.CAMPING_DATA_BUILD = "vermont-initial-public-camping";
window.CAMPING_VERSION = "v23.1.512";
window.CAMPING_BUILD = {
  version: "v23.1.512",
  build: "vermont-initial-public-camping",
  dataVersion: "v23.1.512",
  dataBuild: "vermont-initial-public-camping",
  released: "2026-12-22",
  label: "Initial Vermont benchmark: 93 public camping locations and area guides"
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
