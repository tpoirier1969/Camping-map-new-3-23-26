window.CAMPING_APP_VERSION = "v23.1.495";
window.CAMPING_APP_BUILD = "wi-horn-lake-area";
window.CAMPING_DATA_VERSION = "v23.1.495";
window.CAMPING_DATA_BUILD = "wi-horn-lake-area";
window.CAMPING_VERSION = "v23.1.495";
window.CAMPING_BUILD = {
  version: "v23.1.495",
  build: "wi-horn-lake-area",
  dataVersion: "v23.1.495",
  dataBuild: "wi-horn-lake-area",
  released: "2026-12-21",
  label: "Verify Horn Lake area without campsite routing"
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
