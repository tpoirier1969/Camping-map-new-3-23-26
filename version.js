window.CAMPING_APP_VERSION = "v23.1.675";
window.CAMPING_APP_BUILD = "idaho-boiling-springs-and-rv-camps";
window.CAMPING_DATA_VERSION = "v23.1.675";
window.CAMPING_DATA_BUILD = "idaho-boiling-springs-and-rv-camps";
window.CAMPING_VERSION = "v23.1.675";
window.CAMPING_BUILD = {
  version: "v23.1.675",
  build: "idaho-boiling-springs-and-rv-camps",
  dataVersion: "v23.1.675",
  dataBuild: "idaho-boiling-springs-and-rv-camps",
  released: "2026-12-23",
  label: "Idaho Boiling Springs and RV camps"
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
