window.CAMPING_APP_VERSION = "v23.1.1081";
window.CAMPING_APP_BUILD = "ny-detached-primitive-areas";
window.CAMPING_DATA_VERSION = "v23.1.1081";
window.CAMPING_DATA_BUILD = "ny-detached-primitive-areas";
window.CAMPING_VERSION = "v23.1.1081";
window.CAMPING_BUILD = {
  version: "v23.1.1081",
  build: "ny-detached-primitive-areas",
  dataVersion: "v23.1.1081",
  dataBuild: "ny-detached-primitive-areas",
  released: "2026-12-31",
  label: "New York verified detached primitive camping areas"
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
