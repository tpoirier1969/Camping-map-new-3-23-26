window.CAMPING_APP_VERSION = "v23.1.723";
window.CAMPING_APP_BUILD = "idaho-lower-salmon-upper-beaches";
window.CAMPING_DATA_VERSION = "v23.1.723";
window.CAMPING_DATA_BUILD = "idaho-lower-salmon-upper-beaches";
window.CAMPING_VERSION = "v23.1.723";
window.CAMPING_BUILD = {
  version: "v23.1.723",
  build: "idaho-lower-salmon-upper-beaches",
  dataVersion: "v23.1.723",
  dataBuild: "idaho-lower-salmon-upper-beaches",
  released: "2026-12-24",
  label: "Idaho Lower Salmon River beach camping guides"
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
