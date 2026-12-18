window.CAMPING_APP_VERSION = "v23.1.297";
window.CAMPING_APP_BUILD = "mi-schoolcraft-pending-duplicates";
window.CAMPING_DATA_VERSION = "v23.1.297";
window.CAMPING_DATA_BUILD = "mi-schoolcraft-pending-duplicates";
window.CAMPING_VERSION = "v23.1.297";
window.CAMPING_BUILD = {
  version: "v23.1.297",
  build: "mi-schoolcraft-pending-duplicates",
  dataVersion: "v23.1.297",
  dataBuild: "mi-schoolcraft-pending-duplicates",
  released: "2026-12-18",
  label: "Correct two Schoolcraft campground listings and drop stale pending aliases"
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
