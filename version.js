window.CAMPING_APP_VERSION = "v23.1.1142";
window.CAMPING_APP_BUILD = "pa-grampys-and-greenhills";
window.CAMPING_DATA_VERSION = "v23.1.1142";
window.CAMPING_DATA_BUILD = "pa-grampys-and-greenhills";
window.CAMPING_VERSION = "v23.1.1142";
window.CAMPING_BUILD = {
  version: "v23.1.1142",
  build: "pa-grampys-and-greenhills",
  dataVersion: "v23.1.1142",
  dataBuild: "pa-grampys-and-greenhills",
  released: "2026-12-31",
  label: "Pennsylvania farm and dry camping options"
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
