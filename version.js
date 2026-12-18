window.CAMPING_APP_VERSION = "v23.1.277";
window.CAMPING_APP_BUILD = "mi-brimley-and-soo-locks";
window.CAMPING_DATA_VERSION = "v23.1.277";
window.CAMPING_DATA_BUILD = "mi-brimley-and-soo-locks";
window.CAMPING_VERSION = "v23.1.277";
window.CAMPING_BUILD = {
  version: "v23.1.277",
  build: "mi-brimley-and-soo-locks",
  dataVersion: "v23.1.277",
  dataBuild: "mi-brimley-and-soo-locks",
  released: "2026-12-18",
  label: "Map Soo Locks Campground and correct the Brimley campground pin"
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
