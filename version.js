window.CAMPING_APP_VERSION = "v23.1.990";
window.CAMPING_APP_BUILD = "ny-independent-family-camps";
window.CAMPING_DATA_VERSION = "v23.1.990";
window.CAMPING_DATA_BUILD = "ny-independent-family-camps";
window.CAMPING_VERSION = "v23.1.990";
window.CAMPING_BUILD = {
  version: "v23.1.990",
  build: "ny-independent-family-camps",
  dataVersion: "v23.1.990",
  dataBuild: "ny-independent-family-camps",
  released: "2026-12-29",
  label: "New York reserved family campground additions"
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
