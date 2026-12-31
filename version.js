window.CAMPING_APP_VERSION = "v23.1.1096";
window.CAMPING_APP_BUILD = "pa-dcnr-designated-rustic-sites";
window.CAMPING_DATA_VERSION = "v23.1.1096";
window.CAMPING_DATA_BUILD = "pa-dcnr-designated-rustic-sites";
window.CAMPING_VERSION = "v23.1.1096";
window.CAMPING_BUILD = {
  version: "v23.1.1096",
  build: "pa-dcnr-designated-rustic-sites",
  dataVersion: "v23.1.1096",
  dataBuild: "pa-dcnr-designated-rustic-sites",
  released: "2026-12-31",
  label: "Pennsylvania official designated rustic campsite inventory"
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
