window.CAMPING_APP_VERSION = "v23.1.600";
window.CAMPING_APP_BUILD = "vermont-three-retreat-and-campground";
window.CAMPING_DATA_VERSION = "v23.1.600";
window.CAMPING_DATA_BUILD = "vermont-three-retreat-and-campground";
window.CAMPING_VERSION = "v23.1.600";
window.CAMPING_BUILD = {
  version: "v23.1.600",
  build: "vermont-three-retreat-and-campground",
  dataVersion: "v23.1.600",
  dataBuild: "vermont-three-retreat-and-campground",
  released: "2026-12-23",
  label: "Vermont campground and retreat camping"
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
