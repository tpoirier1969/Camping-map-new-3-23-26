window.CAMPING_APP_VERSION = "v23.1.404";
window.CAMPING_APP_BUILD = "wi-mississippi-refuge-area";
window.CAMPING_DATA_VERSION = "v23.1.404";
window.CAMPING_DATA_BUILD = "wi-mississippi-refuge-area";
window.CAMPING_VERSION = "v23.1.404";
window.CAMPING_BUILD = {
  version: "v23.1.404",
  build: "wi-mississippi-refuge-area",
  dataVersion: "v23.1.404",
  dataBuild: "wi-mississippi-refuge-area",
  released: "2026-12-19",
  label: "Map free eligible Mississippi River refuge island camping"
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
