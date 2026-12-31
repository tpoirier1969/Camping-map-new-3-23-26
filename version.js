window.CAMPING_APP_VERSION = "v23.1.1089";
window.CAMPING_APP_BUILD = "ny-crary-and-brown-barn-rustic";
window.CAMPING_DATA_VERSION = "v23.1.1089";
window.CAMPING_DATA_BUILD = "ny-crary-and-brown-barn-rustic";
window.CAMPING_VERSION = "v23.1.1089";
window.CAMPING_BUILD = {
  version: "v23.1.1089",
  build: "ny-crary-and-brown-barn-rustic",
  dataVersion: "v23.1.1089",
  dataBuild: "ny-crary-and-brown-barn-rustic",
  released: "2026-12-31",
  label: "New York verified public and private rustic camping"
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
