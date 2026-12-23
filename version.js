window.CAMPING_APP_VERSION = "v23.1.630";
window.CAMPING_APP_BUILD = "idaho-panhandle-camps-and-silver-fire";
window.CAMPING_DATA_VERSION = "v23.1.630";
window.CAMPING_DATA_BUILD = "idaho-panhandle-camps-and-silver-fire";
window.CAMPING_VERSION = "v23.1.630";
window.CAMPING_BUILD = {
  version: "v23.1.630",
  build: "idaho-panhandle-camps-and-silver-fire",
  dataVersion: "v23.1.630",
  dataBuild: "idaho-panhandle-camps-and-silver-fire",
  released: "2026-12-23",
  label: "Idaho Panhandle camp gaps and Beehive trail closure"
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
