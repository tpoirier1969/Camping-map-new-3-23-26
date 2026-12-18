window.CAMPING_APP_VERSION = "v23.1.290";
window.CAMPING_APP_BUILD = "mi-government-brevoort-and-marion";
window.CAMPING_DATA_VERSION = "v23.1.290";
window.CAMPING_DATA_BUILD = "mi-government-brevoort-and-marion";
window.CAMPING_VERSION = "v23.1.290";
window.CAMPING_BUILD = {
  version: "v23.1.290",
  build: "mi-government-brevoort-and-marion",
  dataVersion: "v23.1.290",
  dataBuild: "mi-government-brevoort-and-marion",
  released: "2026-12-18",
  label: "Correct Government Island and Marion Lake, add walk-in and group camping"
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
