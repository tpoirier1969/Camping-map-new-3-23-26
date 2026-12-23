window.CAMPING_APP_VERSION = "v23.1.701";
window.CAMPING_APP_BUILD = "idaho-salmon-and-bruneau-camps";
window.CAMPING_DATA_VERSION = "v23.1.701";
window.CAMPING_DATA_BUILD = "idaho-salmon-and-bruneau-camps";
window.CAMPING_VERSION = "v23.1.701";
window.CAMPING_BUILD = {
  version: "v23.1.701",
  build: "idaho-salmon-and-bruneau-camps",
  dataVersion: "v23.1.701",
  dataBuild: "idaho-salmon-and-bruneau-camps",
  released: "2026-12-23",
  label: "Idaho Salmon and Bruneau camps"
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
