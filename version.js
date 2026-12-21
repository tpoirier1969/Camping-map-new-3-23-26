window.CAMPING_APP_VERSION = "v23.1.465";
window.CAMPING_APP_BUILD = "wi-ogema-pioneer";
window.CAMPING_DATA_VERSION = "v23.1.465";
window.CAMPING_DATA_BUILD = "wi-ogema-pioneer";
window.CAMPING_VERSION = "v23.1.465";
window.CAMPING_BUILD = {
  version: "v23.1.465",
  build: "wi-ogema-pioneer",
  dataVersion: "v23.1.465",
  dataBuild: "wi-ogema-pioneer",
  released: "2026-12-21",
  label: "Add free drive-in rustic camping at Ogema Pioneer Park"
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
