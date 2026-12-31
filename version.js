window.CAMPING_APP_VERSION = "v23.1.1093";
window.CAMPING_APP_BUILD = "ny-four-catskill-detached-preserves";
window.CAMPING_DATA_VERSION = "v23.1.1093";
window.CAMPING_DATA_BUILD = "ny-four-catskill-detached-preserves";
window.CAMPING_VERSION = "v23.1.1093";
window.CAMPING_BUILD = {
  version: "v23.1.1093",
  build: "ny-four-catskill-detached-preserves",
  dataVersion: "v23.1.1093",
  dataBuild: "ny-four-catskill-detached-preserves",
  released: "2026-12-31",
  label: "New York verified Catskill detached primitive areas"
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
