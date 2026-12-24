window.CAMPING_APP_VERSION = "v23.1.762";
window.CAMPING_APP_BUILD = "idaho-kimberly-horse-traveler";
window.CAMPING_DATA_VERSION = "v23.1.762";
window.CAMPING_DATA_BUILD = "idaho-kimberly-horse-traveler";
window.CAMPING_VERSION = "v23.1.762";
window.CAMPING_BUILD = {
  version: "v23.1.762",
  build: "idaho-kimberly-horse-traveler",
  dataVersion: "v23.1.762",
  dataBuild: "idaho-kimberly-horse-traveler",
  released: "2026-12-24",
  label: "Idaho horse-traveler and public camping area references"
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
