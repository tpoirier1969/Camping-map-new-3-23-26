window.CAMPING_APP_VERSION = "v23.1.754";
window.CAMPING_APP_BUILD = "idaho-city-rocks-rainbow-closure";
window.CAMPING_DATA_VERSION = "v23.1.754";
window.CAMPING_DATA_BUILD = "idaho-city-rocks-rainbow-closure";
window.CAMPING_VERSION = "v23.1.754";
window.CAMPING_BUILD = {
  version: "v23.1.754",
  build: "idaho-city-rocks-rainbow-closure",
  dataVersion: "v23.1.754",
  dataBuild: "idaho-city-rocks-rainbow-closure",
  released: "2026-12-24",
  label: "Idaho eight campgrounds, state park cabins and Rainbow closure"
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
