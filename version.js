window.CAMPING_APP_VERSION = "v23.1.320";
window.CAMPING_APP_BUILD = "mi-alger-hickey-mosquito-uplands";
window.CAMPING_DATA_VERSION = "v23.1.320";
window.CAMPING_DATA_BUILD = "mi-alger-hickey-mosquito-uplands";
window.CAMPING_VERSION = "v23.1.320";
window.CAMPING_BUILD = {
  version: "v23.1.320",
  build: "mi-alger-hickey-mosquito-uplands",
  dataVersion: "v23.1.320",
  dataBuild: "mi-alger-hickey-mosquito-uplands",
  released: "2026-12-18",
  label: "Map Hickey Creek and Mosquito Pond dispersed uplands"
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
