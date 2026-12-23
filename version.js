window.CAMPING_APP_VERSION = "v23.1.603";
window.CAMPING_APP_BUILD = "idaho-usfs-first-pass";
window.CAMPING_DATA_VERSION = "v23.1.603";
window.CAMPING_DATA_BUILD = "idaho-usfs-first-pass";
window.CAMPING_VERSION = "v23.1.603";
window.CAMPING_BUILD = {
  version: "v23.1.603",
  build: "idaho-usfs-first-pass",
  dataVersion: "v23.1.603",
  dataBuild: "idaho-usfs-first-pass",
  released: "2026-12-23",
  label: "Idaho Forest Service initial camping inventory"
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
