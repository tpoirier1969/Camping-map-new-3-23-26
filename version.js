window.CAMPING_APP_VERSION = "v23.1.776";
window.CAMPING_APP_BUILD = "new-york-state-forest-complete";
window.CAMPING_DATA_VERSION = "v23.1.776";
window.CAMPING_DATA_BUILD = "new-york-state-forest-complete";
window.CAMPING_VERSION = "v23.1.776";
window.CAMPING_BUILD = {
  version: "v23.1.776",
  build: "new-york-state-forest-complete",
  dataVersion: "v23.1.776",
  dataBuild: "new-york-state-forest-complete",
  released: "2026-12-24",
  label: "New York verified primitive state forest areas"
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
