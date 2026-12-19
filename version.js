window.CAMPING_APP_VERSION = "v23.1.394";
window.CAMPING_APP_BUILD = "wi-ackley-wildlife-seasonal";
window.CAMPING_DATA_VERSION = "v23.1.394";
window.CAMPING_DATA_BUILD = "wi-ackley-wildlife-seasonal";
window.CAMPING_VERSION = "v23.1.394";
window.CAMPING_BUILD = {
  version: "v23.1.394",
  build: "wi-ackley-wildlife-seasonal",
  dataVersion: "v23.1.394",
  dataBuild: "wi-ackley-wildlife-seasonal",
  released: "2026-12-19",
  label: "Map Ackley Wildlife Area seasonal camping"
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
