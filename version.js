window.CAMPING_APP_VERSION = "v23.1.1112";
window.CAMPING_APP_BUILD = "pa-wild-areas-wertz";
window.CAMPING_DATA_VERSION = "v23.1.1112";
window.CAMPING_DATA_BUILD = "pa-wild-areas-wertz";
window.CAMPING_VERSION = "v23.1.1112";
window.CAMPING_BUILD = {
  version: "v23.1.1112",
  build: "pa-wild-areas-wertz",
  dataVersion: "v23.1.1112",
  dataBuild: "pa-wild-areas-wertz",
  released: "2026-12-31",
  label: "Pennsylvania wild areas and Wertz primitive camping"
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
