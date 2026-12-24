window.CAMPING_APP_VERSION = "v23.1.752";
window.CAMPING_APP_BUILD = "idaho-twenty-six-cabins-big-flat-closure";
window.CAMPING_DATA_VERSION = "v23.1.752";
window.CAMPING_DATA_BUILD = "idaho-twenty-six-cabins-big-flat-closure";
window.CAMPING_VERSION = "v23.1.752";
window.CAMPING_BUILD = {
  version: "v23.1.752",
  build: "idaho-twenty-six-cabins-big-flat-closure",
  dataVersion: "v23.1.752",
  dataBuild: "idaho-twenty-six-cabins-big-flat-closure",
  released: "2026-12-24",
  label: "Idaho twenty-six remote cabins and Big Flat closure"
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
