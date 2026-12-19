window.CAMPING_APP_VERSION = "v23.1.407";
window.CAMPING_APP_BUILD = "wi-monroe-walk-in";
window.CAMPING_DATA_VERSION = "v23.1.407";
window.CAMPING_DATA_BUILD = "wi-monroe-walk-in";
window.CAMPING_VERSION = "v23.1.407";
window.CAMPING_BUILD = {
  version: "v23.1.407",
  build: "wi-monroe-walk-in",
  dataVersion: "v23.1.407",
  dataBuild: "wi-monroe-walk-in",
  released: "2026-12-19",
  label: "Restore Sparta and McMullen camping in Monroe County"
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
