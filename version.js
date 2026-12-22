window.CAMPING_APP_VERSION = "v23.1.538";
window.CAMPING_APP_BUILD = "vermont-brandon-plainfield-marshfield";
window.CAMPING_DATA_VERSION = "v23.1.538";
window.CAMPING_DATA_BUILD = "vermont-brandon-plainfield-marshfield";
window.CAMPING_VERSION = "v23.1.538";
window.CAMPING_BUILD = {
  version: "v23.1.538",
  build: "vermont-brandon-plainfield-marshfield",
  dataVersion: "v23.1.538",
  dataBuild: "vermont-brandon-plainfield-marshfield",
  released: "2026-12-22",
  label: "Vermont Brandon, Plainfield and Marshfield campgrounds"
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
