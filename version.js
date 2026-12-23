window.CAMPING_APP_VERSION = "v23.1.614";
window.CAMPING_APP_BUILD = "idaho-corridor-and-southeast-camps";
window.CAMPING_DATA_VERSION = "v23.1.614";
window.CAMPING_DATA_BUILD = "idaho-corridor-and-southeast-camps";
window.CAMPING_VERSION = "v23.1.614";
window.CAMPING_BUILD = {
  version: "v23.1.614",
  build: "idaho-corridor-and-southeast-camps",
  dataVersion: "v23.1.614",
  dataBuild: "idaho-corridor-and-southeast-camps",
  released: "2026-12-23",
  label: "Idaho dispersed corridors and southeast campgrounds"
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
