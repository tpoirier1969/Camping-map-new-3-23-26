window.CAMPING_APP_VERSION = "v23.1.264";
window.CAMPING_APP_BUILD = "mi-ottawa-courtney-moosehead-location-corrections";
window.CAMPING_DATA_VERSION = "v23.1.264";
window.CAMPING_DATA_BUILD = "mi-ottawa-courtney-moosehead-location-corrections";
window.CAMPING_VERSION = "v23.1.264";
window.CAMPING_BUILD = {
  version: "v23.1.264",
  build: "mi-ottawa-courtney-moosehead-location-corrections",
  dataVersion: "v23.1.264",
  dataBuild: "mi-ottawa-courtney-moosehead-location-corrections",
  released: "2026-12-18",
  label: "Correct Courtney Lake and Moosehead Lake campground map locations"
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
