window.CAMPING_APP_VERSION = "v23.1.709";
window.CAMPING_APP_BUILD = "idaho-lower-silver-creek-camp";
window.CAMPING_DATA_VERSION = "v23.1.709";
window.CAMPING_DATA_BUILD = "idaho-lower-silver-creek-camp";
window.CAMPING_VERSION = "v23.1.709";
window.CAMPING_BUILD = {
  version: "v23.1.709",
  build: "idaho-lower-silver-creek-camp",
  dataVersion: "v23.1.709",
  dataBuild: "idaho-lower-silver-creek-camp",
  released: "2026-12-24",
  label: "Idaho Lower Silver Creek camping area"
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
