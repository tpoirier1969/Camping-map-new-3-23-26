window.CAMPING_APP_VERSION = "v23.1.479";
window.CAMPING_APP_BUILD = "wi-la-farge-medford";
window.CAMPING_DATA_VERSION = "v23.1.479";
window.CAMPING_DATA_BUILD = "wi-la-farge-medford";
window.CAMPING_VERSION = "v23.1.479";
window.CAMPING_BUILD = {
  version: "v23.1.479",
  build: "wi-la-farge-medford",
  dataVersion: "v23.1.479",
  dataBuild: "wi-la-farge-medford",
  released: "2026-12-21",
  label: "Restore La Farge and Medford municipal campground listings"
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
