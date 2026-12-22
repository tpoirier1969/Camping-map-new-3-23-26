window.CAMPING_APP_VERSION = "v23.1.541";
window.CAMPING_APP_BUILD = "vermont-brooks-road";
window.CAMPING_DATA_VERSION = "v23.1.541";
window.CAMPING_DATA_BUILD = "vermont-brooks-road";
window.CAMPING_VERSION = "v23.1.541";
window.CAMPING_BUILD = {
  version: "v23.1.541",
  build: "vermont-brooks-road",
  dataVersion: "v23.1.541",
  dataBuild: "vermont-brooks-road",
  released: "2026-12-22",
  label: "Vermont Brooks Road primitive camping area"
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
