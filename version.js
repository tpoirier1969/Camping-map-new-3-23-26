window.CAMPING_APP_VERSION = "v23.1.760";
window.CAMPING_APP_BUILD = "idaho-riders-hot-springs-access";
window.CAMPING_DATA_VERSION = "v23.1.760";
window.CAMPING_DATA_BUILD = "idaho-riders-hot-springs-access";
window.CAMPING_VERSION = "v23.1.760";
window.CAMPING_BUILD = {
  version: "v23.1.760",
  build: "idaho-riders-hot-springs-access",
  dataVersion: "v23.1.760",
  dataBuild: "idaho-riders-hot-springs-access",
  released: "2026-12-24",
  label: "Idaho motorcycle camp, two hot springs campgrounds and updated access"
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
