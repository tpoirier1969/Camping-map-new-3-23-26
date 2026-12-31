window.CAMPING_APP_VERSION = "v23.1.1180";
window.CAMPING_APP_BUILD = "pa-sproul-clendenin-backpack";
window.CAMPING_DATA_VERSION = "v23.1.1180";
window.CAMPING_DATA_BUILD = "pa-sproul-clendenin-backpack";
window.CAMPING_VERSION = "v23.1.1180";
window.CAMPING_BUILD = {
  version: "v23.1.1180",
  build: "pa-sproul-clendenin-backpack",
  dataVersion: "v23.1.1180",
  dataBuild: "pa-sproul-clendenin-backpack",
  released: "2026-12-31",
  label: "PA Sproul Clendenin and Shoemaker Ridge primitive backpacking"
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
