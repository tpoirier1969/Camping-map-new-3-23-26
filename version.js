window.CAMPING_APP_VERSION = "v23.1.175";
window.CAMPING_APP_BUILD = "mi-alger-kingston-dnr-access";
window.CAMPING_DATA_VERSION = "v23.1.175";
window.CAMPING_DATA_BUILD = "mi-alger-kingston-dnr-access";
window.CAMPING_VERSION = "v23.1.175";
window.CAMPING_BUILD = {
  version: "v23.1.175",
  build: "mi-alger-kingston-dnr-access",
  dataVersion: "v23.1.175",
  dataBuild: "mi-alger-kingston-dnr-access",
  released: "2026-12-06",
  label: "Alger Kingston Lake DNR access and winter camping details"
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
