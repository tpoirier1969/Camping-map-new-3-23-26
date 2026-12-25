window.CAMPING_APP_VERSION = "v23.1.875";
window.CAMPING_APP_BUILD = "new-york-long-island-hudson-areas";
window.CAMPING_DATA_VERSION = "v23.1.875";
window.CAMPING_DATA_BUILD = "new-york-long-island-hudson-areas";
window.CAMPING_VERSION = "v23.1.875";
window.CAMPING_BUILD = {
  version: "v23.1.875",
  build: "new-york-long-island-hudson-areas",
  dataVersion: "v23.1.875",
  dataBuild: "new-york-long-island-hudson-areas",
  released: "2026-12-25",
  label: "New York Long Island and Hudson camping areas"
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
