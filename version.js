window.CAMPING_APP_VERSION = "v23.1.1017";
window.CAMPING_APP_BUILD = "ny-depot-hill-red-fox";
window.CAMPING_DATA_VERSION = "v23.1.1017";
window.CAMPING_DATA_BUILD = "ny-depot-hill-red-fox";
window.CAMPING_VERSION = "v23.1.1017";
window.CAMPING_BUILD = {
  version: "v23.1.1017",
  build: "ny-depot-hill-red-fox",
  dataVersion: "v23.1.1017",
  dataBuild: "ny-depot-hill-red-fox",
  released: "2026-12-30",
  label: "New York Depot Hill and Red Fox Meadow camping"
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
