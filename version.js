window.CAMPING_APP_VERSION = "v23.1.401";
window.CAMPING_APP_BUILD = "wi-bruce-village-park";
window.CAMPING_DATA_VERSION = "v23.1.401";
window.CAMPING_DATA_BUILD = "wi-bruce-village-park";
window.CAMPING_VERSION = "v23.1.401";
window.CAMPING_BUILD = {
  version: "v23.1.401",
  build: "wi-bruce-village-park",
  dataVersion: "v23.1.401",
  dataBuild: "wi-bruce-village-park",
  released: "2026-12-19",
  label: "Map Bruce Village Park primitive camping"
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
