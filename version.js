window.CAMPING_APP_VERSION = "v23.1.716";
window.CAMPING_APP_BUILD = "idaho-clover-and-kennally-camps";
window.CAMPING_DATA_VERSION = "v23.1.716";
window.CAMPING_DATA_BUILD = "idaho-clover-and-kennally-camps";
window.CAMPING_VERSION = "v23.1.716";
window.CAMPING_BUILD = {
  version: "v23.1.716",
  build: "idaho-clover-and-kennally-camps",
  dataVersion: "v23.1.716",
  dataBuild: "idaho-clover-and-kennally-camps",
  released: "2026-12-24",
  label: "Idaho Clover farm and Kennally Creek stock camping"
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
