window.CAMPING_APP_VERSION = "v23.1.994";
window.CAMPING_APP_BUILD = "ny-member-and-retreat-camping";
window.CAMPING_DATA_VERSION = "v23.1.994";
window.CAMPING_DATA_BUILD = "ny-member-and-retreat-camping";
window.CAMPING_VERSION = "v23.1.994";
window.CAMPING_BUILD = {
  version: "v23.1.994",
  build: "ny-member-and-retreat-camping",
  dataVersion: "v23.1.994",
  dataBuild: "ny-member-and-retreat-camping",
  released: "2026-12-29",
  label: "New York member and retreat camping additions"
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
