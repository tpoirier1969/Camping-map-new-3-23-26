window.CAMPING_APP_VERSION = "v23.1.580";
window.CAMPING_APP_BUILD = "vermont-booked-tent-seasonal-camping";
window.CAMPING_DATA_VERSION = "v23.1.580";
window.CAMPING_DATA_BUILD = "vermont-booked-tent-seasonal-camping";
window.CAMPING_VERSION = "v23.1.580";
window.CAMPING_BUILD = {
  version: "v23.1.580",
  build: "vermont-booked-tent-seasonal-camping",
  dataVersion: "v23.1.580",
  dataBuild: "vermont-booked-tent-seasonal-camping",
  released: "2026-12-22",
  label: "Vermont booked tent and seasonal camps"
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
