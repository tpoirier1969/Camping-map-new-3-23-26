window.CAMPING_APP_VERSION = "v23.1.514";
window.CAMPING_APP_BUILD = "vermont-community-boondocking";
window.CAMPING_DATA_VERSION = "v23.1.514";
window.CAMPING_DATA_BUILD = "vermont-community-boondocking";
window.CAMPING_VERSION = "v23.1.514";
window.CAMPING_BUILD = {
  version: "v23.1.514",
  build: "vermont-community-boondocking",
  dataVersion: "v23.1.514",
  dataBuild: "vermont-community-boondocking",
  released: "2026-12-22",
  label: "Corroborate three Vermont dispersed corridors and add Camp Kelly"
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
