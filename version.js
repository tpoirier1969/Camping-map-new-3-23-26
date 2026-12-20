window.CAMPING_APP_VERSION = "v23.1.410";
window.CAMPING_APP_BUILD = "wi-juneau-forest-permit";
window.CAMPING_DATA_VERSION = "v23.1.410";
window.CAMPING_DATA_BUILD = "wi-juneau-forest-permit";
window.CAMPING_VERSION = "v23.1.410";
window.CAMPING_BUILD = {
  version: "v23.1.410",
  build: "wi-juneau-forest-permit",
  dataVersion: "v23.1.410",
  dataBuild: "wi-juneau-forest-permit",
  released: "2026-12-19",
  label: "Add Juneau County Forest dispersed permit guide"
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
