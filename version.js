window.CAMPING_APP_VERSION = "v23.1.224";
window.CAMPING_APP_BUILD = "mi-delta-haymeadow-no-fee";
window.CAMPING_DATA_VERSION = "v23.1.224";
window.CAMPING_DATA_BUILD = "mi-delta-haymeadow-no-fee";
window.CAMPING_VERSION = "v23.1.224";
window.CAMPING_BUILD = {
  version: "v23.1.224",
  build: "mi-delta-haymeadow-no-fee",
  dataVersion: "v23.1.224",
  dataBuild: "mi-delta-haymeadow-no-fee",
  released: "2026-12-11",
  label: "Verify no fee at Haymeadow Creek Campsites"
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
