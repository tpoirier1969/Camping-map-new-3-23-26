window.CAMPING_APP_VERSION = "v23.1.1077";
window.CAMPING_APP_BUILD = "ny-five-public-walk-in-camping-areas";
window.CAMPING_DATA_VERSION = "v23.1.1077";
window.CAMPING_DATA_BUILD = "ny-five-public-walk-in-camping-areas";
window.CAMPING_VERSION = "v23.1.1077";
window.CAMPING_BUILD = {
  version: "v23.1.1077",
  build: "ny-five-public-walk-in-camping-areas",
  dataVersion: "v23.1.1077",
  dataBuild: "ny-five-public-walk-in-camping-areas",
  released: "2026-12-30",
  label: "New York verified walk-in primitive camping areas"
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
