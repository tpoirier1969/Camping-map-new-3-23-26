window.CAMPING_APP_VERSION = "v23.1.750";
window.CAMPING_APP_BUILD = "idaho-three-lookouts";
window.CAMPING_DATA_VERSION = "v23.1.750";
window.CAMPING_DATA_BUILD = "idaho-three-lookouts";
window.CAMPING_VERSION = "v23.1.750";
window.CAMPING_BUILD = {
  version: "v23.1.750",
  build: "idaho-three-lookouts",
  dataVersion: "v23.1.750",
  dataBuild: "idaho-three-lookouts",
  released: "2026-12-24",
  label: "Idaho Bald Mountain, Surveyors, and Deadwood Lookouts"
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
