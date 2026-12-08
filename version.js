window.CAMPING_APP_VERSION = "v23.1.214";
window.CAMPING_APP_BUILD = "mi-delta-fuller-campground-day-use";
window.CAMPING_DATA_VERSION = "v23.1.214";
window.CAMPING_DATA_BUILD = "mi-delta-fuller-campground-day-use";
window.CAMPING_VERSION = "v23.1.214";
window.CAMPING_BUILD = {
  version: "v23.1.214",
  build: "mi-delta-fuller-campground-day-use",
  dataVersion: "v23.1.214",
  dataBuild: "mi-delta-fuller-campground-day-use",
  released: "2026-12-08",
  label: "Correct O.B. Fuller camping and remove the picnic-area campsite pin"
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
