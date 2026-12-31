window.CAMPING_APP_VERSION = "v23.1.1126";
window.CAMPING_APP_BUILD = "pa-private-rustic-localities";
window.CAMPING_DATA_VERSION = "v23.1.1126";
window.CAMPING_DATA_BUILD = "pa-private-rustic-localities";
window.CAMPING_VERSION = "v23.1.1126";
window.CAMPING_BUILD = {
  version: "v23.1.1126",
  build: "pa-private-rustic-localities",
  dataVersion: "v23.1.1126",
  dataBuild: "pa-private-rustic-localities",
  released: "2026-12-31",
  label: "Pennsylvania paid primitive hosts and incidental camping"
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
