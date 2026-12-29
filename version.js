window.CAMPING_APP_VERSION = "v23.1.971";
window.CAMPING_APP_BUILD = "new-york-dec-gap-sweep";
window.CAMPING_DATA_VERSION = "v23.1.971";
window.CAMPING_DATA_BUILD = "new-york-dec-gap-sweep";
window.CAMPING_VERSION = "v23.1.971";
window.CAMPING_BUILD = {
  version: "v23.1.971",
  build: "new-york-dec-gap-sweep",
  dataVersion: "v23.1.971",
  dataBuild: "new-york-dec-gap-sweep",
  released: "2026-12-29",
  label: "New York DEC gap sweep"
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
