window.CAMPING_APP_VERSION = "v23.1.975";
window.CAMPING_APP_BUILD = "ny-hudson-watertrail-camping";
window.CAMPING_DATA_VERSION = "v23.1.975";
window.CAMPING_DATA_BUILD = "ny-hudson-watertrail-camping";
window.CAMPING_VERSION = "v23.1.975";
window.CAMPING_BUILD = {
  version: "v23.1.975",
  build: "ny-hudson-watertrail-camping",
  dataVersion: "v23.1.975",
  dataBuild: "ny-hudson-watertrail-camping",
  released: "2026-12-29",
  label: "New York Hudson water-trail camping and rustic corrections"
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
