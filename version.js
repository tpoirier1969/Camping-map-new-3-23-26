window.CAMPING_APP_VERSION = "v23.1.552";
window.CAMPING_APP_BUILD = "vermont-monastery-camping";
window.CAMPING_DATA_VERSION = "v23.1.552";
window.CAMPING_DATA_BUILD = "vermont-monastery-camping";
window.CAMPING_VERSION = "v23.1.552";
window.CAMPING_BUILD = {
  version: "v23.1.552",
  build: "vermont-monastery-camping",
  dataVersion: "v23.1.552",
  dataBuild: "vermont-monastery-camping",
  released: "2026-12-22",
  label: "Vermont monastery and museum camping"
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
