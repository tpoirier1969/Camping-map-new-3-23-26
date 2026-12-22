window.CAMPING_APP_VERSION = "v23.1.532";
window.CAMPING_APP_BUILD = "vermont-shrine-hogback";
window.CAMPING_DATA_VERSION = "v23.1.532";
window.CAMPING_DATA_BUILD = "vermont-shrine-hogback";
window.CAMPING_VERSION = "v23.1.532";
window.CAMPING_BUILD = {
  version: "v23.1.532",
  build: "vermont-shrine-hogback",
  dataVersion: "v23.1.532",
  dataBuild: "vermont-shrine-hogback",
  released: "2026-12-22",
  label: "Vermont shrine RV camping and Hogback overnight parking"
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
