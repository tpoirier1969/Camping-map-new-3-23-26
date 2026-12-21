window.CAMPING_APP_VERSION = "v23.1.464";
window.CAMPING_APP_BUILD = "wi-blm-wisconsin-river-islands";
window.CAMPING_DATA_VERSION = "v23.1.464";
window.CAMPING_DATA_BUILD = "wi-blm-wisconsin-river-islands";
window.CAMPING_VERSION = "v23.1.464";
window.CAMPING_BUILD = {
  version: "v23.1.464",
  build: "wi-blm-wisconsin-river-islands",
  dataVersion: "v23.1.464",
  dataBuild: "wi-blm-wisconsin-river-islands",
  released: "2026-12-21",
  label: "Add free BLM island camping guidance between Stevens Point and Nekoosa"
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
