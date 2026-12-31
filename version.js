window.CAMPING_APP_VERSION = "v23.1.1201";
window.CAMPING_APP_BUILD = "wv-bluestone-new-river-primitive";
window.CAMPING_DATA_VERSION = "v23.1.1201";
window.CAMPING_DATA_BUILD = "wv-bluestone-new-river-primitive";
window.CAMPING_VERSION = "v23.1.1201";
window.CAMPING_BUILD = {
  version: "v23.1.1201",
  build: "wv-bluestone-new-river-primitive",
  dataVersion: "v23.1.1201",
  dataBuild: "wv-bluestone-new-river-primitive",
  released: "2026-12-31",
  label: "Begin West Virginia with documented primitive public camping"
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
