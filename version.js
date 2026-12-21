window.CAMPING_APP_VERSION = "v23.1.467";
window.CAMPING_APP_BUILD = "wi-ogema-pioneer-capacity";
window.CAMPING_DATA_VERSION = "v23.1.467";
window.CAMPING_DATA_BUILD = "wi-ogema-pioneer-capacity";
window.CAMPING_VERSION = "v23.1.467";
window.CAMPING_BUILD = {
  version: "v23.1.467",
  build: "wi-ogema-pioneer-capacity",
  dataVersion: "v23.1.467",
  dataBuild: "wi-ogema-pioneer-capacity",
  released: "2026-12-21",
  label: "Distinguish Ogema Pioneer Park campsites from open-area camping capacity"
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
