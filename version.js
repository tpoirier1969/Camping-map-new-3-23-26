window.CAMPING_APP_VERSION = "v23.1.307";
window.CAMPING_APP_BUILD = "mi-camping-area-search";
window.CAMPING_DATA_VERSION = "v23.1.307";
window.CAMPING_DATA_BUILD = "mi-camping-area-search";
window.CAMPING_VERSION = "v23.1.307";
window.CAMPING_BUILD = {
  version: "v23.1.307",
  build: "mi-camping-area-search",
  dataVersion: "v23.1.307",
  dataBuild: "mi-camping-area-search",
  released: "2026-12-18",
  label: "Find published camping area guides by name"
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
