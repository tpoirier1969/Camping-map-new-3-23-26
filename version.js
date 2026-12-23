window.CAMPING_APP_VERSION = "v23.1.605";
window.CAMPING_APP_BUILD = "idaho-community-and-local-camping";
window.CAMPING_DATA_VERSION = "v23.1.605";
window.CAMPING_DATA_BUILD = "idaho-community-and-local-camping";
window.CAMPING_VERSION = "v23.1.605";
window.CAMPING_BUILD = {
  version: "v23.1.605",
  build: "idaho-community-and-local-camping",
  dataVersion: "v23.1.605",
  dataBuild: "idaho-community-and-local-camping",
  released: "2026-12-23",
  label: "Idaho community boondocking and local camping"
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
