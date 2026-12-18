window.CAMPING_APP_VERSION = "v23.1.298";
window.CAMPING_APP_BUILD = "mi-ottawa-sylvania-roster";
window.CAMPING_DATA_VERSION = "v23.1.298";
window.CAMPING_DATA_BUILD = "mi-ottawa-sylvania-roster";
window.CAMPING_VERSION = "v23.1.298";
window.CAMPING_BUILD = {
  version: "v23.1.298",
  build: "mi-ottawa-sylvania-roster",
  dataVersion: "v23.1.298",
  dataBuild: "mi-ottawa-sylvania-roster",
  released: "2026-12-18",
  label: "Verify Sylvania’s 50-site wilderness roster and Clark Lake campground"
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
