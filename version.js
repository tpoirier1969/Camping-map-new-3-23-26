window.CAMPING_APP_VERSION = "v23.1.360";
window.CAMPING_APP_BUILD = "wi-forest-robinson-lake-community";
window.CAMPING_DATA_VERSION = "v23.1.360";
window.CAMPING_DATA_BUILD = "wi-forest-robinson-lake-community";
window.CAMPING_VERSION = "v23.1.360";
window.CAMPING_BUILD = {
  version: "v23.1.360",
  build: "wi-forest-robinson-lake-community",
  dataVersion: "v23.1.360",
  dataBuild: "wi-forest-robinson-lake-community",
  released: "2026-12-18",
  label: "Restore Robinson Lake as a community-reported boondocking area"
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
