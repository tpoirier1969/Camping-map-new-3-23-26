window.CAMPING_APP_VERSION = "v23.1.350";
window.CAMPING_APP_BUILD = "mi-keweenaw-registered-camp-offtrail";
window.CAMPING_DATA_VERSION = "v23.1.350";
window.CAMPING_DATA_BUILD = "mi-keweenaw-registered-camp-offtrail";
window.CAMPING_VERSION = "v23.1.350";
window.CAMPING_BUILD = {
  version: "v23.1.350",
  build: "mi-keweenaw-registered-camp-offtrail",
  dataVersion: "v23.1.350",
  dataBuild: "mi-keweenaw-registered-camp-offtrail",
  released: "2026-12-18",
  label: "Distinguish Sturgeon River dispersed uplands and paid campground"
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
