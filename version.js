window.CAMPING_APP_VERSION = "v23.1.1102";
window.CAMPING_APP_BUILD = "pa-french-creek-and-backpacking-trails";
window.CAMPING_DATA_VERSION = "v23.1.1102";
window.CAMPING_DATA_BUILD = "pa-french-creek-and-backpacking-trails";
window.CAMPING_VERSION = "v23.1.1102";
window.CAMPING_BUILD = {
  version: "v23.1.1102",
  build: "pa-french-creek-and-backpacking-trails",
  dataVersion: "v23.1.1102",
  dataBuild: "pa-french-creek-and-backpacking-trails",
  released: "2026-12-31",
  label: "Pennsylvania conservation lands and primitive trail camping"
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
