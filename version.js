window.CAMPING_APP_VERSION = "v23.1.1016";
window.CAMPING_APP_BUILD = "ny-nine-mile-peaceful-acres";
window.CAMPING_DATA_VERSION = "v23.1.1016";
window.CAMPING_DATA_BUILD = "ny-nine-mile-peaceful-acres";
window.CAMPING_VERSION = "v23.1.1016";
window.CAMPING_BUILD = {
  version: "v23.1.1016",
  build: "ny-nine-mile-peaceful-acres",
  dataVersion: "v23.1.1016",
  dataBuild: "ny-nine-mile-peaceful-acres",
  released: "2026-12-30",
  label: "New York Nine Mile Island and Peaceful Acres camping"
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
