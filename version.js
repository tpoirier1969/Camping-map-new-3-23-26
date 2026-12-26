window.CAMPING_APP_VERSION = "v23.1.900";
window.CAMPING_APP_BUILD = "new-york-orange-washington-wyoming-reserved-camping";
window.CAMPING_DATA_VERSION = "v23.1.900";
window.CAMPING_DATA_BUILD = "new-york-orange-washington-wyoming-reserved-camping";
window.CAMPING_VERSION = "v23.1.900";
window.CAMPING_BUILD = {
  version: "v23.1.900",
  build: "new-york-orange-washington-wyoming-reserved-camping",
  dataVersion: "v23.1.900",
  dataBuild: "new-york-orange-washington-wyoming-reserved-camping",
  released: "2026-12-26",
  label: "New York Orange, Washington and Wyoming reserved camping"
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
