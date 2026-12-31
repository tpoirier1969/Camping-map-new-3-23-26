window.CAMPING_APP_VERSION = "v23.1.1110";
window.CAMPING_APP_BUILD = "pa-trail-and-municipal-primitive";
window.CAMPING_DATA_VERSION = "v23.1.1110";
window.CAMPING_DATA_BUILD = "pa-trail-and-municipal-primitive";
window.CAMPING_VERSION = "v23.1.1110";
window.CAMPING_BUILD = {
  version: "v23.1.1110",
  build: "pa-trail-and-municipal-primitive",
  dataVersion: "v23.1.1110",
  dataBuild: "pa-trail-and-municipal-primitive",
  released: "2026-12-31",
  label: "Pennsylvania trail and municipal primitive camps"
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
