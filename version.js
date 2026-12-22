window.CAMPING_APP_VERSION = "v23.1.547";
window.CAMPING_APP_BUILD = "vermont-living-tree";
window.CAMPING_DATA_VERSION = "v23.1.547";
window.CAMPING_DATA_BUILD = "vermont-living-tree";
window.CAMPING_VERSION = "v23.1.547";
window.CAMPING_BUILD = {
  version: "v23.1.547",
  build: "vermont-living-tree",
  dataVersion: "v23.1.547",
  dataBuild: "vermont-living-tree",
  released: "2026-12-22",
  label: "Vermont Living Tree Alliance seasonal tent camping"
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
