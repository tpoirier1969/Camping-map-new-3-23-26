window.CAMPING_APP_VERSION = "v23.1.284";
window.CAMPING_APP_BUILD = "mi-isle-royale-camp-access-review";
window.CAMPING_DATA_VERSION = "v23.1.284";
window.CAMPING_DATA_BUILD = "mi-isle-royale-camp-access-review";
window.CAMPING_VERSION = "v23.1.284";
window.CAMPING_BUILD = {
  version: "v23.1.284",
  build: "mi-isle-royale-camp-access-review",
  dataVersion: "v23.1.284",
  dataBuild: "mi-isle-royale-camp-access-review",
  released: "2026-12-18",
  label: "Correct access and season for all 36 Isle Royale campgrounds"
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
