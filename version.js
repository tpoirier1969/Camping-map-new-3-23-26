window.CAMPING_APP_VERSION = "v23.1.267";
window.CAMPING_APP_BUILD = "mi-west-up-dnr-campground-status-and-coordinates";
window.CAMPING_DATA_VERSION = "v23.1.267";
window.CAMPING_DATA_BUILD = "mi-west-up-dnr-campground-status-and-coordinates";
window.CAMPING_VERSION = "v23.1.267";
window.CAMPING_BUILD = {
  version: "v23.1.267",
  build: "mi-west-up-dnr-campground-status-and-coordinates",
  dataVersion: "v23.1.267",
  dataBuild: "mi-west-up-dnr-campground-status-and-coordinates",
  released: "2026-12-18",
  label: "Correct western U.P. DNR campground locations and 2027 closures"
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
