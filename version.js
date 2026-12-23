window.CAMPING_APP_VERSION = "v23.1.620";
window.CAMPING_APP_BUILD = "idaho-operator-and-wilderness-camps";
window.CAMPING_DATA_VERSION = "v23.1.620";
window.CAMPING_DATA_BUILD = "idaho-operator-and-wilderness-camps";
window.CAMPING_VERSION = "v23.1.620";
window.CAMPING_BUILD = {
  version: "v23.1.620",
  build: "idaho-operator-and-wilderness-camps",
  dataVersion: "v23.1.620",
  dataBuild: "idaho-operator-and-wilderness-camps",
  released: "2026-12-23",
  label: "Idaho operator and wilderness camping additions"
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
