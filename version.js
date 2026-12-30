window.CAMPING_APP_VERSION = "v23.1.1028";
window.CAMPING_APP_BUILD = "ny-permit-and-rustic-camps";
window.CAMPING_DATA_VERSION = "v23.1.1028";
window.CAMPING_DATA_BUILD = "ny-permit-and-rustic-camps";
window.CAMPING_VERSION = "v23.1.1028";
window.CAMPING_BUILD = {
  version: "v23.1.1028",
  build: "ny-permit-and-rustic-camps",
  dataVersion: "v23.1.1028",
  dataBuild: "ny-permit-and-rustic-camps",
  released: "2026-12-30",
  label: "New York permit and private rustic camps"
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
