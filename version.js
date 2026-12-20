window.CAMPING_APP_VERSION = "v23.1.414";
window.CAMPING_APP_BUILD = "wi-polk-forest-guide";
window.CAMPING_DATA_VERSION = "v23.1.414";
window.CAMPING_DATA_BUILD = "wi-polk-forest-guide";
window.CAMPING_VERSION = "v23.1.414";
window.CAMPING_BUILD = {
  version: "v23.1.414",
  build: "wi-polk-forest-guide",
  dataVersion: "v23.1.414",
  dataBuild: "wi-polk-forest-guide",
  released: "2026-12-19",
  label: "Add Polk County Forest seasonal dispersed camping guide"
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
