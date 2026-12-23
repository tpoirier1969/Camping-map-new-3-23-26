window.CAMPING_APP_VERSION = "v23.1.601";
window.CAMPING_APP_BUILD = "vermont-campground-deduplication";
window.CAMPING_DATA_VERSION = "v23.1.601";
window.CAMPING_DATA_BUILD = "vermont-campground-deduplication";
window.CAMPING_VERSION = "v23.1.601";
window.CAMPING_BUILD = {
  version: "v23.1.601",
  build: "vermont-campground-deduplication",
  dataVersion: "v23.1.601",
  dataBuild: "vermont-campground-deduplication",
  released: "2026-12-23",
  label: "Vermont campground duplicate correction"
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
