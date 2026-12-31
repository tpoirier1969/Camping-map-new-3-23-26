window.CAMPING_APP_VERSION = "v23.1.1090";
window.CAMPING_APP_BUILD = "ny-five-verified-rustic-hosts";
window.CAMPING_DATA_VERSION = "v23.1.1090";
window.CAMPING_DATA_BUILD = "ny-five-verified-rustic-hosts";
window.CAMPING_VERSION = "v23.1.1090";
window.CAMPING_BUILD = {
  version: "v23.1.1090",
  build: "ny-five-verified-rustic-hosts",
  dataVersion: "v23.1.1090",
  dataBuild: "ny-five-verified-rustic-hosts",
  released: "2026-12-31",
  label: "New York verified rustic host camping"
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
