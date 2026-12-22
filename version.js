window.CAMPING_APP_VERSION = "v23.1.528";
window.CAMPING_APP_BUILD = "vermont-municipal-forests";
window.CAMPING_DATA_VERSION = "v23.1.528";
window.CAMPING_DATA_BUILD = "vermont-municipal-forests";
window.CAMPING_VERSION = "v23.1.528";
window.CAMPING_BUILD = {
  version: "v23.1.528",
  build: "vermont-municipal-forests",
  dataVersion: "v23.1.528",
  dataBuild: "vermont-municipal-forests",
  released: "2026-12-22",
  label: "Five municipal dispersed camping areas in Randolph and Newbury"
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
