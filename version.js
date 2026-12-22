window.CAMPING_APP_VERSION = "v23.1.586";
window.CAMPING_APP_BUILD = "vermont-booked-camping-dedup";
window.CAMPING_DATA_VERSION = "v23.1.586";
window.CAMPING_DATA_BUILD = "vermont-booked-camping-dedup";
window.CAMPING_VERSION = "v23.1.586";
window.CAMPING_BUILD = {
  version: "v23.1.586",
  build: "vermont-booked-camping-dedup",
  dataVersion: "v23.1.586",
  dataBuild: "vermont-booked-camping-dedup",
  released: "2026-12-22",
  label: "Vermont booked camping and duplicate cleanup"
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
