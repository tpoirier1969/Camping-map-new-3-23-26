window.CAMPING_APP_VERSION = "v23.1.738";
window.CAMPING_APP_BUILD = "idaho-payette-lemhi-backpack";
window.CAMPING_DATA_VERSION = "v23.1.738";
window.CAMPING_DATA_BUILD = "idaho-payette-lemhi-backpack";
window.CAMPING_VERSION = "v23.1.738";
window.CAMPING_BUILD = {
  version: "v23.1.738",
  build: "idaho-payette-lemhi-backpack",
  dataVersion: "v23.1.738",
  dataBuild: "idaho-payette-lemhi-backpack",
  released: "2026-12-24",
  label: "Idaho Payette and Lemhi backcountry camping"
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
