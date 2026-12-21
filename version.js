window.CAMPING_APP_VERSION = "v23.1.499";
window.CAMPING_APP_BUILD = "wi-peninsula-campgrounds";
window.CAMPING_DATA_VERSION = "v23.1.499";
window.CAMPING_DATA_BUILD = "wi-peninsula-campgrounds";
window.CAMPING_VERSION = "v23.1.499";
window.CAMPING_BUILD = {
  version: "v23.1.499",
  build: "wi-peninsula-campgrounds",
  dataVersion: "v23.1.499",
  dataBuild: "wi-peninsula-campgrounds",
  released: "2026-12-21",
  label: "Add four Wisconsin Peninsula State Park campgrounds"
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
