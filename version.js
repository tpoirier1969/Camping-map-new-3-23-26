window.CAMPING_APP_VERSION = "v23.1.993";
window.CAMPING_APP_BUILD = "ny-municipal-and-member-camping";
window.CAMPING_DATA_VERSION = "v23.1.993";
window.CAMPING_DATA_BUILD = "ny-municipal-and-member-camping";
window.CAMPING_VERSION = "v23.1.993";
window.CAMPING_BUILD = {
  version: "v23.1.993",
  build: "ny-municipal-and-member-camping",
  dataVersion: "v23.1.993",
  dataBuild: "ny-municipal-and-member-camping",
  released: "2026-12-29",
  label: "New York municipal and member camping additions"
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
