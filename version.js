window.CAMPING_APP_VERSION = "v23.1.905";
window.CAMPING_APP_BUILD = "new-york-saratoga-schuyler-tioga-camping";
window.CAMPING_DATA_VERSION = "v23.1.905";
window.CAMPING_DATA_BUILD = "new-york-saratoga-schuyler-tioga-camping";
window.CAMPING_VERSION = "v23.1.905";
window.CAMPING_BUILD = {
  version: "v23.1.905",
  build: "new-york-saratoga-schuyler-tioga-camping",
  dataVersion: "v23.1.905",
  dataBuild: "new-york-saratoga-schuyler-tioga-camping",
  released: "2026-12-26",
  label: "New York Saratoga, Schuyler and Tioga camping"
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
