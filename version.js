window.CAMPING_APP_VERSION = "v23.1.984";
window.CAMPING_APP_BUILD = "ny-seaway-four-reserved-camps";
window.CAMPING_DATA_VERSION = "v23.1.984";
window.CAMPING_DATA_BUILD = "ny-seaway-four-reserved-camps";
window.CAMPING_VERSION = "v23.1.984";
window.CAMPING_BUILD = {
  version: "v23.1.984",
  build: "ny-seaway-four-reserved-camps",
  dataVersion: "v23.1.984",
  dataBuild: "ny-seaway-four-reserved-camps",
  released: "2026-12-29",
  label: "New York Seaway reserved campground and rustic farm additions"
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
