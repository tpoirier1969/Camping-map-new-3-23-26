window.CAMPING_APP_VERSION = "v23.1.612";
window.CAMPING_APP_BUILD = "idaho-state-and-forest-additions";
window.CAMPING_DATA_VERSION = "v23.1.612";
window.CAMPING_DATA_BUILD = "idaho-state-and-forest-additions";
window.CAMPING_VERSION = "v23.1.612";
window.CAMPING_BUILD = {
  version: "v23.1.612",
  build: "idaho-state-and-forest-additions",
  dataVersion: "v23.1.612",
  dataBuild: "idaho-state-and-forest-additions",
  released: "2026-12-23",
  label: "Idaho new state and forest camping additions"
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
