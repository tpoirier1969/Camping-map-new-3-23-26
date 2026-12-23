window.CAMPING_APP_VERSION = "v23.1.634";
window.CAMPING_APP_BUILD = "idaho-community-and-blm-gaps";
window.CAMPING_DATA_VERSION = "v23.1.634";
window.CAMPING_DATA_BUILD = "idaho-community-and-blm-gaps";
window.CAMPING_VERSION = "v23.1.634";
window.CAMPING_BUILD = {
  version: "v23.1.634",
  build: "idaho-community-and-blm-gaps",
  dataVersion: "v23.1.634",
  dataBuild: "idaho-community-and-blm-gaps",
  released: "2026-12-23",
  label: "Idaho community and public-land camping area gaps"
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
