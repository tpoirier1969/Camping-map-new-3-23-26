window.CAMPING_APP_VERSION = "v23.1.539";
window.CAMPING_APP_BUILD = "vermont-event-camping";
window.CAMPING_DATA_VERSION = "v23.1.539";
window.CAMPING_DATA_BUILD = "vermont-event-camping";
window.CAMPING_VERSION = "v23.1.539";
window.CAMPING_BUILD = {
  version: "v23.1.539",
  build: "vermont-event-camping",
  dataVersion: "v23.1.539",
  dataBuild: "vermont-event-camping",
  released: "2026-12-22",
  label: "Vermont event camping"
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
