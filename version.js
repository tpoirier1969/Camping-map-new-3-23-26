window.CAMPING_APP_VERSION = "v23.1.553";
window.CAMPING_APP_BUILD = "vermont-farm-shelter-event-camps";
window.CAMPING_DATA_VERSION = "v23.1.553";
window.CAMPING_DATA_BUILD = "vermont-farm-shelter-event-camps";
window.CAMPING_VERSION = "v23.1.553";
window.CAMPING_BUILD = {
  version: "v23.1.553",
  build: "vermont-farm-shelter-event-camps",
  dataVersion: "v23.1.553",
  dataBuild: "vermont-farm-shelter-event-camps",
  released: "2026-12-22",
  label: "Vermont farm, shelter, and event camping"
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
