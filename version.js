window.CAMPING_APP_VERSION = "v23.1.535";
window.CAMPING_APP_BUILD = "vermont-danby-corridor";
window.CAMPING_DATA_VERSION = "v23.1.535";
window.CAMPING_DATA_BUILD = "vermont-danby-corridor";
window.CAMPING_VERSION = "v23.1.535";
window.CAMPING_BUILD = {
  version: "v23.1.535",
  build: "vermont-danby-corridor",
  dataVersion: "v23.1.535",
  dataBuild: "vermont-danby-corridor",
  released: "2026-12-22",
  label: "Vermont Danby–Mount Tabor dispersed corridor"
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
