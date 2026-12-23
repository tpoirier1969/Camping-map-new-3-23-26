window.CAMPING_APP_VERSION = "v23.1.673";
window.CAMPING_APP_BUILD = "idaho-selway-ridges-and-lakes";
window.CAMPING_DATA_VERSION = "v23.1.673";
window.CAMPING_DATA_BUILD = "idaho-selway-ridges-and-lakes";
window.CAMPING_VERSION = "v23.1.673";
window.CAMPING_BUILD = {
  version: "v23.1.673",
  build: "idaho-selway-ridges-and-lakes",
  dataVersion: "v23.1.673",
  dataBuild: "idaho-selway-ridges-and-lakes",
  released: "2026-12-23",
  label: "Idaho Selway ridges and lakes"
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
