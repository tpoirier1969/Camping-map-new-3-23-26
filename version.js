window.CAMPING_APP_VERSION = "v23.1.714";
window.CAMPING_APP_BUILD = "idaho-stoddard-and-horse-ridge-camps";
window.CAMPING_DATA_VERSION = "v23.1.714";
window.CAMPING_DATA_BUILD = "idaho-stoddard-and-horse-ridge-camps";
window.CAMPING_VERSION = "v23.1.714";
window.CAMPING_BUILD = {
  version: "v23.1.714",
  build: "idaho-stoddard-and-horse-ridge-camps",
  dataVersion: "v23.1.714",
  dataBuild: "idaho-stoddard-and-horse-ridge-camps",
  released: "2026-12-24",
  label: "Idaho Stoddard Creek and Horse Ridge camping areas"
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
