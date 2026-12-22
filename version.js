window.CAMPING_APP_VERSION = "v23.1.560";
window.CAMPING_APP_BUILD = "vermont-private-camp-batch";
window.CAMPING_DATA_VERSION = "v23.1.560";
window.CAMPING_DATA_BUILD = "vermont-private-camp-batch";
window.CAMPING_VERSION = "v23.1.560";
window.CAMPING_BUILD = {
  version: "v23.1.560",
  build: "vermont-private-camp-batch",
  dataVersion: "v23.1.560",
  dataBuild: "vermont-private-camp-batch",
  released: "2026-12-22",
  label: "Vermont reservable private camping"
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
