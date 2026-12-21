window.CAMPING_APP_VERSION = "v23.1.500";
window.CAMPING_APP_BUILD = "wi-kettle-moraine-campgrounds";
window.CAMPING_DATA_VERSION = "v23.1.500";
window.CAMPING_DATA_BUILD = "wi-kettle-moraine-campgrounds";
window.CAMPING_VERSION = "v23.1.500";
window.CAMPING_BUILD = {
  version: "v23.1.500",
  build: "wi-kettle-moraine-campgrounds",
  dataVersion: "v23.1.500",
  dataBuild: "wi-kettle-moraine-campgrounds",
  released: "2026-12-21",
  label: "Add three Wisconsin Kettle Moraine campgrounds"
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
