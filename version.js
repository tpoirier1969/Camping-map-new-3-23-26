window.CAMPING_APP_VERSION = "v23.1.1008";
window.CAMPING_APP_BUILD = "ny-hill-wma-county-lean-to";
window.CAMPING_DATA_VERSION = "v23.1.1008";
window.CAMPING_DATA_BUILD = "ny-hill-wma-county-lean-to";
window.CAMPING_VERSION = "v23.1.1008";
window.CAMPING_BUILD = {
  version: "v23.1.1008",
  build: "ny-hill-wma-county-lean-to",
  dataVersion: "v23.1.1008",
  dataBuild: "ny-hill-wma-county-lean-to",
  released: "2026-12-29",
  label: "New York WMA group camping and county lean-to"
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
