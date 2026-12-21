window.CAMPING_APP_VERSION = "v23.1.482";
window.CAMPING_APP_BUILD = "wi-lacrosse-wonewoc";
window.CAMPING_DATA_VERSION = "v23.1.482";
window.CAMPING_DATA_BUILD = "wi-lacrosse-wonewoc";
window.CAMPING_VERSION = "v23.1.482";
window.CAMPING_BUILD = {
  version: "v23.1.482",
  build: "wi-lacrosse-wonewoc",
  dataVersion: "v23.1.482",
  dataBuild: "wi-lacrosse-wonewoc",
  released: "2026-12-21",
  label: "Restore La Crosse County and Wonewoc camping"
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
