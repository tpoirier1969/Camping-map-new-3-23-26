window.CAMPING_APP_VERSION = "v23.1.1111";
window.CAMPING_APP_BUILD = "pa-mill-cove-and-municipal-camps";
window.CAMPING_DATA_VERSION = "v23.1.1111";
window.CAMPING_DATA_BUILD = "pa-mill-cove-and-municipal-camps";
window.CAMPING_VERSION = "v23.1.1111";
window.CAMPING_BUILD = {
  version: "v23.1.1111",
  build: "pa-mill-cove-and-municipal-camps",
  dataVersion: "v23.1.1111",
  dataBuild: "pa-mill-cove-and-municipal-camps",
  released: "2026-12-31",
  label: "Pennsylvania Mill Cove and municipal camping"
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
