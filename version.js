window.CAMPING_APP_VERSION = "v23.1.231";
window.CAMPING_APP_BUILD = "mi-menominee-three-campground-rescues";
window.CAMPING_DATA_VERSION = "v23.1.231";
window.CAMPING_DATA_BUILD = "mi-menominee-three-campground-rescues";
window.CAMPING_VERSION = "v23.1.231";
window.CAMPING_BUILD = {
  version: "v23.1.231",
  build: "mi-menominee-three-campground-rescues",
  dataVersion: "v23.1.231",
  dataBuild: "mi-menominee-three-campground-rescues",
  released: "2026-12-17",
  label: "Map Fox Park, Shakey Lakes and Kleinke"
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
