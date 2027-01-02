window.CAMPING_APP_VERSION = "v23.1.1219";
window.CAMPING_APP_BUILD = "viewport-render-performance";
window.CAMPING_DATA_VERSION = "v23.1.1219";
window.CAMPING_DATA_BUILD = "viewport-render-performance";
window.CAMPING_VERSION = "v23.1.1219";
window.CAMPING_BUILD = {
  version: "v23.1.1219",
  build: "viewport-render-performance",
  dataVersion: "v23.1.1219",
  dataBuild: "viewport-render-performance",
  released: "2027-01-02",
  label: "Viewport indexing, retained markers and lazy popups"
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
