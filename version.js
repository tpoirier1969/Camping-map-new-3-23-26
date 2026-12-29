window.CAMPING_APP_VERSION = "v23.1.973";
window.CAMPING_APP_BUILD = "ny-local-and-black-river-camping";
window.CAMPING_DATA_VERSION = "v23.1.973";
window.CAMPING_DATA_BUILD = "ny-local-and-black-river-camping";
window.CAMPING_VERSION = "v23.1.973";
window.CAMPING_BUILD = {
  version: "v23.1.973",
  build: "ny-local-and-black-river-camping",
  dataVersion: "v23.1.973",
  dataBuild: "ny-local-and-black-river-camping",
  released: "2026-12-29",
  label: "New York municipal and Black River camping"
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
