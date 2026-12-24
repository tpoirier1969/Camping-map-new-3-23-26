window.CAMPING_APP_VERSION = "v23.1.816";
window.CAMPING_APP_BUILD = "new-york-finger-lakes-trail-camping";
window.CAMPING_DATA_VERSION = "v23.1.816";
window.CAMPING_DATA_BUILD = "new-york-finger-lakes-trail-camping";
window.CAMPING_VERSION = "v23.1.816";
window.CAMPING_BUILD = {
  version: "v23.1.816",
  build: "new-york-finger-lakes-trail-camping",
  dataVersion: "v23.1.816",
  dataBuild: "new-york-finger-lakes-trail-camping",
  released: "2026-12-24",
  label: "New York verified private campgrounds"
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
