window.CAMPING_APP_VERSION = "v23.1.983";
window.CAMPING_APP_BUILD = "ny-genesee-seaway-commercial";
window.CAMPING_DATA_VERSION = "v23.1.983";
window.CAMPING_DATA_BUILD = "ny-genesee-seaway-commercial";
window.CAMPING_VERSION = "v23.1.983";
window.CAMPING_BUILD = {
  version: "v23.1.983",
  build: "ny-genesee-seaway-commercial",
  dataVersion: "v23.1.983",
  dataBuild: "ny-genesee-seaway-commercial",
  released: "2026-12-29",
  label: "New York Genesee and Seaway commercial campground additions"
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
