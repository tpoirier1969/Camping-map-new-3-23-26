window.CAMPING_APP_VERSION = "v23.1.480";
window.CAMPING_APP_BUILD = "wi-richland-center-municipal";
window.CAMPING_DATA_VERSION = "v23.1.480";
window.CAMPING_DATA_BUILD = "wi-richland-center-municipal";
window.CAMPING_VERSION = "v23.1.480";
window.CAMPING_BUILD = {
  version: "v23.1.480",
  build: "wi-richland-center-municipal",
  dataVersion: "v23.1.480",
  dataBuild: "wi-richland-center-municipal",
  released: "2026-12-21",
  label: "Restore three Richland Center municipal RV camping listings"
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
