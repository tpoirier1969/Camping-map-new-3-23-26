window.CAMPING_APP_VERSION = "v23.1.1029";
window.CAMPING_APP_BUILD = "ny-private-rustic-flx-magick-davey";
window.CAMPING_DATA_VERSION = "v23.1.1029";
window.CAMPING_DATA_BUILD = "ny-private-rustic-flx-magick-davey";
window.CAMPING_VERSION = "v23.1.1029";
window.CAMPING_BUILD = {
  version: "v23.1.1029",
  build: "ny-private-rustic-flx-magick-davey",
  dataVersion: "v23.1.1029",
  dataBuild: "ny-private-rustic-flx-magick-davey",
  released: "2026-12-30",
  label: "New York private rustic camping"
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
