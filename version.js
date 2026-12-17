window.CAMPING_APP_VERSION = "v23.1.234";
window.CAMPING_APP_BUILD = "mi-oak-hill-road-dispersed-area";
window.CAMPING_DATA_VERSION = "v23.1.234";
window.CAMPING_DATA_BUILD = "mi-oak-hill-road-dispersed-area";
window.CAMPING_VERSION = "v23.1.234";
window.CAMPING_BUILD = {
  version: "v23.1.234",
  build: "mi-oak-hill-road-dispersed-area",
  dataVersion: "v23.1.234",
  dataBuild: "mi-oak-hill-road-dispersed-area",
  released: "2026-12-17",
  label: "Map Oak Hill Road dispersed camping area"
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
