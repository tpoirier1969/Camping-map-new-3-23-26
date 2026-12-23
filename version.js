window.CAMPING_APP_VERSION = "v23.1.616";
window.CAMPING_APP_BUILD = "idaho-river-and-wilderness-camps";
window.CAMPING_DATA_VERSION = "v23.1.616";
window.CAMPING_DATA_BUILD = "idaho-river-and-wilderness-camps";
window.CAMPING_VERSION = "v23.1.616";
window.CAMPING_BUILD = {
  version: "v23.1.616",
  build: "idaho-river-and-wilderness-camps",
  dataVersion: "v23.1.616",
  dataBuild: "idaho-river-and-wilderness-camps",
  released: "2026-12-23",
  label: "Idaho named river camps and wilderness camping"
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
