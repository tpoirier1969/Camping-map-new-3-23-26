window.CAMPING_APP_VERSION = "v23.1.384";
window.CAMPING_APP_BUILD = "wi-flambeau-bear-run";
window.CAMPING_DATA_VERSION = "v23.1.384";
window.CAMPING_DATA_BUILD = "wi-flambeau-bear-run";
window.CAMPING_VERSION = "v23.1.384";
window.CAMPING_BUILD = {
  version: "v23.1.384",
  build: "wi-flambeau-bear-run",
  dataVersion: "v23.1.384",
  dataBuild: "wi-flambeau-bear-run",
  released: "2026-12-19",
  label: "Map the Bear Run canoe camp group"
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
