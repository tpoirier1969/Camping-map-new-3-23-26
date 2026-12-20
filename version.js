window.CAMPING_APP_VERSION = "v23.1.443";
window.CAMPING_APP_BUILD = "wi-sawyer-forest-permit";
window.CAMPING_DATA_VERSION = "v23.1.443";
window.CAMPING_DATA_BUILD = "wi-sawyer-forest-permit";
window.CAMPING_VERSION = "v23.1.443";
window.CAMPING_BUILD = {
  version: "v23.1.443",
  build: "wi-sawyer-forest-permit",
  dataVersion: "v23.1.443",
  dataBuild: "wi-sawyer-forest-permit",
  released: "2026-12-20",
  label: "Clarify Sawyer County Forest camping permits and prevent false routing"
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
