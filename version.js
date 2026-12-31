window.CAMPING_APP_VERSION = "v23.1.1155";
window.CAMPING_APP_BUILD = "pa-soaring-eagle-river-camp";
window.CAMPING_DATA_VERSION = "v23.1.1155";
window.CAMPING_DATA_BUILD = "pa-soaring-eagle-river-camp";
window.CAMPING_VERSION = "v23.1.1155";
window.CAMPING_BUILD = {
  version: "v23.1.1155",
  build: "pa-soaring-eagle-river-camp",
  dataVersion: "v23.1.1155",
  dataBuild: "pa-soaring-eagle-river-camp",
  released: "2026-12-31",
  label: "Pennsylvania Soaring Eagle river camping"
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
