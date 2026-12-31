window.CAMPING_APP_VERSION = "v23.1.1159";
window.CAMPING_APP_BUILD = "pa-allegheny-front-backpacking";
window.CAMPING_DATA_VERSION = "v23.1.1159";
window.CAMPING_DATA_BUILD = "pa-allegheny-front-backpacking";
window.CAMPING_VERSION = "v23.1.1159";
window.CAMPING_BUILD = {
  version: "v23.1.1159",
  build: "pa-allegheny-front-backpacking",
  dataVersion: "v23.1.1159",
  dataBuild: "pa-allegheny-front-backpacking",
  released: "2026-12-31",
  label: "Pennsylvania Allegheny Front Trail primitive backpacking"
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
