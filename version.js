window.CAMPING_APP_VERSION = "v23.1.323";
window.CAMPING_APP_BUILD = "mi-up-dnr-rustic-and-cabin-records";
window.CAMPING_DATA_VERSION = "v23.1.323";
window.CAMPING_DATA_BUILD = "mi-up-dnr-rustic-and-cabin-records";
window.CAMPING_VERSION = "v23.1.323";
window.CAMPING_BUILD = {
  version: "v23.1.323",
  build: "mi-up-dnr-rustic-and-cabin-records",
  dataVersion: "v23.1.323",
  dataBuild: "mi-up-dnr-rustic-and-cabin-records",
  released: "2026-12-18",
  label: "Correct six U.P. DNR campground and cabin records"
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
