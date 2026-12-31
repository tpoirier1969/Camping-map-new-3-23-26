window.CAMPING_APP_VERSION = "v23.1.1160";
window.CAMPING_APP_BUILD = "pa-sproul-and-thunder-swamp";
window.CAMPING_DATA_VERSION = "v23.1.1160";
window.CAMPING_DATA_BUILD = "pa-sproul-and-thunder-swamp";
window.CAMPING_VERSION = "v23.1.1160";
window.CAMPING_BUILD = {
  version: "v23.1.1160",
  build: "pa-sproul-and-thunder-swamp",
  dataVersion: "v23.1.1160",
  dataBuild: "pa-sproul-and-thunder-swamp",
  released: "2026-12-31",
  label: "Pennsylvania Sproul and Thunder Swamp primitive areas"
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
