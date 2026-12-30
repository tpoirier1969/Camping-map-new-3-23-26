window.CAMPING_APP_VERSION = "v23.1.1015";
window.CAMPING_APP_BUILD = "ny-tmr-lakeside-lenape-hempstead";
window.CAMPING_DATA_VERSION = "v23.1.1015";
window.CAMPING_DATA_BUILD = "ny-tmr-lakeside-lenape-hempstead";
window.CAMPING_VERSION = "v23.1.1015";
window.CAMPING_BUILD = {
  version: "v23.1.1015",
  build: "ny-tmr-lakeside-lenape-hempstead",
  dataVersion: "v23.1.1015",
  dataBuild: "ny-tmr-lakeside-lenape-hempstead",
  released: "2026-12-30",
  label: "New York TMR Lakeside, Lenape and Hempstead group camping"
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
