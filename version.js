window.CAMPING_APP_VERSION = "v23.1.962";
window.CAMPING_APP_BUILD = "new-york-four-adirondack-atlarge";
window.CAMPING_DATA_VERSION = "v23.1.962";
window.CAMPING_DATA_BUILD = "new-york-four-adirondack-atlarge";
window.CAMPING_VERSION = "v23.1.962";
window.CAMPING_BUILD = {
  version: "v23.1.962",
  build: "new-york-four-adirondack-atlarge",
  dataVersion: "v23.1.962",
  dataBuild: "new-york-four-adirondack-atlarge",
  released: "2026-12-28",
  label: "New York four official Adirondack at-large camping areas"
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
