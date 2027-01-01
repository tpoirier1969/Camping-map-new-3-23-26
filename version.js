window.CAMPING_APP_VERSION = "v23.1.1205";
window.CAMPING_APP_BUILD = "wv-gwj-wilderness";
window.CAMPING_DATA_VERSION = "v23.1.1205";
window.CAMPING_DATA_BUILD = "wv-gwj-wilderness";
window.CAMPING_VERSION = "v23.1.1205";
window.CAMPING_BUILD = {
  version: "v23.1.1205",
  build: "wv-gwj-wilderness",
  dataVersion: "v23.1.1205",
  dataBuild: "wv-gwj-wilderness",
  released: "2027-01-01",
  label: "West Virginia national forest primitive camps and wilderness area guides"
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
