window.CAMPING_APP_VERSION = "v23.1.1162";
window.CAMPING_APP_BUILD = "pa-gis-verified-trail-backpacking";
window.CAMPING_DATA_VERSION = "v23.1.1162";
window.CAMPING_DATA_BUILD = "pa-gis-verified-trail-backpacking";
window.CAMPING_VERSION = "v23.1.1162";
window.CAMPING_BUILD = {
  version: "v23.1.1162",
  build: "pa-gis-verified-trail-backpacking",
  dataVersion: "v23.1.1162",
  dataBuild: "pa-gis-verified-trail-backpacking",
  released: "2026-12-31",
  label: "Pennsylvania ten forest trail backpacking areas"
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
