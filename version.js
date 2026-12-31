window.CAMPING_APP_VERSION = "v23.1.1101";
window.CAMPING_APP_BUILD = "pa-red-mill-sheffield-quehanna";
window.CAMPING_DATA_VERSION = "v23.1.1101";
window.CAMPING_DATA_BUILD = "pa-red-mill-sheffield-quehanna";
window.CAMPING_VERSION = "v23.1.1101";
window.CAMPING_BUILD = {
  version: "v23.1.1101",
  build: "pa-red-mill-sheffield-quehanna",
  dataVersion: "v23.1.1101",
  dataBuild: "pa-red-mill-sheffield-quehanna",
  released: "2026-12-31",
  label: "Pennsylvania forest and state park primitive camping"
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
