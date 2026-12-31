window.CAMPING_APP_VERSION = "v23.1.1156";
window.CAMPING_APP_BUILD = "pa-sandy-creek-and-lockwood";
window.CAMPING_DATA_VERSION = "v23.1.1156";
window.CAMPING_DATA_BUILD = "pa-sandy-creek-and-lockwood";
window.CAMPING_VERSION = "v23.1.1156";
window.CAMPING_BUILD = {
  version: "v23.1.1156",
  build: "pa-sandy-creek-and-lockwood",
  dataVersion: "v23.1.1156",
  dataBuild: "pa-sandy-creek-and-lockwood",
  released: "2026-12-31",
  label: "Pennsylvania Sandy Creek shelter and Lockwood camping"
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
