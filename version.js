window.CAMPING_APP_VERSION = "v23.1.741";
window.CAMPING_APP_BUILD = "idaho-stjoe-chesterfield";
window.CAMPING_DATA_VERSION = "v23.1.741";
window.CAMPING_DATA_BUILD = "idaho-stjoe-chesterfield";
window.CAMPING_VERSION = "v23.1.741";
window.CAMPING_BUILD = {
  version: "v23.1.741",
  build: "idaho-stjoe-chesterfield",
  dataVersion: "v23.1.741",
  dataBuild: "idaho-stjoe-chesterfield",
  released: "2026-12-24",
  label: "Idaho St Joe and Chesterfield camping"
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
