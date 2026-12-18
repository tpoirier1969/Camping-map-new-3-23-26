window.CAMPING_APP_VERSION = "v23.1.256";
window.CAMPING_APP_BUILD = "mi-schoolcraft-triangle-steuben-access-cleanup";
window.CAMPING_DATA_VERSION = "v23.1.256";
window.CAMPING_DATA_BUILD = "mi-schoolcraft-triangle-steuben-access-cleanup";
window.CAMPING_VERSION = "v23.1.256";
window.CAMPING_BUILD = {
  version: "v23.1.256",
  build: "mi-schoolcraft-triangle-steuben-access-cleanup",
  dataVersion: "v23.1.256",
  dataBuild: "mi-schoolcraft-triangle-steuben-access-cleanup",
  released: "2026-12-18",
  label: "Correct Triangle Lake and Steuben Lake camping and access"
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
