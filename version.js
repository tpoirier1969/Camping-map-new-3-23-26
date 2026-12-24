window.CAMPING_APP_VERSION = "v23.1.740";
window.CAMPING_APP_BUILD = "idaho-merriam-retreat-ranch";
window.CAMPING_DATA_VERSION = "v23.1.740";
window.CAMPING_DATA_BUILD = "idaho-merriam-retreat-ranch";
window.CAMPING_VERSION = "v23.1.740";
window.CAMPING_BUILD = {
  version: "v23.1.740",
  build: "idaho-merriam-retreat-ranch",
  dataVersion: "v23.1.740",
  dataBuild: "idaho-merriam-retreat-ranch",
  released: "2026-12-24",
  label: "Idaho Lower Merriam and reservation camping"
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
