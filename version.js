window.CAMPING_APP_VERSION = "v23.1.976";
window.CAMPING_APP_BUILD = "ny-finger-lakes-backcountry";
window.CAMPING_DATA_VERSION = "v23.1.976";
window.CAMPING_DATA_BUILD = "ny-finger-lakes-backcountry";
window.CAMPING_VERSION = "v23.1.976";
window.CAMPING_BUILD = {
  version: "v23.1.976",
  build: "ny-finger-lakes-backcountry",
  dataVersion: "v23.1.976",
  dataBuild: "ny-finger-lakes-backcountry",
  released: "2026-12-29",
  label: "New York named backcountry camping references"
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
