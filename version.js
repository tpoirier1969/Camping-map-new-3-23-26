window.CAMPING_APP_VERSION = "v23.1.1120";
window.CAMPING_APP_BUILD = "pa-mason-dixon-forks-rustic";
window.CAMPING_DATA_VERSION = "v23.1.1120";
window.CAMPING_DATA_BUILD = "pa-mason-dixon-forks-rustic";
window.CAMPING_VERSION = "v23.1.1120";
window.CAMPING_BUILD = {
  version: "v23.1.1120",
  build: "pa-mason-dixon-forks-rustic",
  dataVersion: "v23.1.1120",
  dataBuild: "pa-mason-dixon-forks-rustic",
  released: "2026-12-31",
  label: "Pennsylvania Mason-Dixon hiker and Forks Farm rustic camping"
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
