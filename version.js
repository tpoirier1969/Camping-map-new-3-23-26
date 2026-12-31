window.CAMPING_APP_VERSION = "v23.1.1107";
window.CAMPING_APP_BUILD = "pa-raystown-tenley-camping";
window.CAMPING_DATA_VERSION = "v23.1.1107";
window.CAMPING_DATA_BUILD = "pa-raystown-tenley-camping";
window.CAMPING_VERSION = "v23.1.1107";
window.CAMPING_BUILD = {
  version: "v23.1.1107",
  build: "pa-raystown-tenley-camping",
  dataVersion: "v23.1.1107",
  dataBuild: "pa-raystown-tenley-camping",
  released: "2026-12-31",
  label: "Pennsylvania Raystown Lake and Tenley Park camping"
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
