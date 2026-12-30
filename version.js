window.CAMPING_APP_VERSION = "v23.1.1010";
window.CAMPING_APP_BUILD = "ny-hartman-lesser-hackett";
window.CAMPING_DATA_VERSION = "v23.1.1010";
window.CAMPING_DATA_BUILD = "ny-hartman-lesser-hackett";
window.CAMPING_VERSION = "v23.1.1010";
window.CAMPING_BUILD = {
  version: "v23.1.1010",
  build: "ny-hartman-lesser-hackett",
  dataVersion: "v23.1.1010",
  dataBuild: "ny-hartman-lesser-hackett",
  released: "2026-12-30",
  label: "New York Hartman, Lesser Wilderness and Hackett Hill camping areas"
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
