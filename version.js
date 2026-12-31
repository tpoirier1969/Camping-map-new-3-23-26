window.CAMPING_APP_VERSION = "v23.1.1150";
window.CAMPING_APP_BUILD = "pa-creekside-tent-camping";
window.CAMPING_DATA_VERSION = "v23.1.1150";
window.CAMPING_DATA_BUILD = "pa-creekside-tent-camping";
window.CAMPING_VERSION = "v23.1.1150";
window.CAMPING_BUILD = {
  version: "v23.1.1150",
  build: "pa-creekside-tent-camping",
  dataVersion: "v23.1.1150",
  dataBuild: "pa-creekside-tent-camping",
  released: "2026-12-31",
  label: "Pennsylvania creekside and walk-in tent camping"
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
