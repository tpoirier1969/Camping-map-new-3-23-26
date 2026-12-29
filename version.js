window.CAMPING_APP_VERSION = "v23.1.1000";
window.CAMPING_APP_BUILD = "ny-lighthouse-kazooli";
window.CAMPING_DATA_VERSION = "v23.1.1000";
window.CAMPING_DATA_BUILD = "ny-lighthouse-kazooli";
window.CAMPING_VERSION = "v23.1.1000";
window.CAMPING_BUILD = {
  version: "v23.1.1000",
  build: "ny-lighthouse-kazooli",
  dataVersion: "v23.1.1000",
  dataBuild: "ny-lighthouse-kazooli",
  released: "2026-12-29",
  label: "New York Lighthouse Landing and Camp Kazooli"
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
