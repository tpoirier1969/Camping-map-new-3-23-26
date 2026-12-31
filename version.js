window.CAMPING_APP_VERSION = "v23.1.1106";
window.CAMPING_APP_BUILD = "pa-tuscarora-juniata-rustic";
window.CAMPING_DATA_VERSION = "v23.1.1106";
window.CAMPING_DATA_BUILD = "pa-tuscarora-juniata-rustic";
window.CAMPING_VERSION = "v23.1.1106";
window.CAMPING_BUILD = {
  version: "v23.1.1106",
  build: "pa-tuscarora-juniata-rustic",
  dataVersion: "v23.1.1106",
  dataBuild: "pa-tuscarora-juniata-rustic",
  released: "2026-12-31",
  label: "Pennsylvania Tuscarora shelters and Juniata River camps"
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
