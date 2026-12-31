window.CAMPING_APP_VERSION = "v23.1.1172";
window.CAMPING_APP_BUILD = "pa-lehigh-gap-at-primitive";
window.CAMPING_DATA_VERSION = "v23.1.1172";
window.CAMPING_DATA_BUILD = "pa-lehigh-gap-at-primitive";
window.CAMPING_VERSION = "v23.1.1172";
window.CAMPING_BUILD = {
  version: "v23.1.1172",
  build: "pa-lehigh-gap-at-primitive",
  dataVersion: "v23.1.1172",
  dataBuild: "pa-lehigh-gap-at-primitive",
  released: "2026-12-31",
  label: "Pennsylvania Lehigh Gap Appalachian Trail restricted primitive areas"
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
