window.CAMPING_APP_VERSION = "v23.1.611";
window.CAMPING_APP_BUILD = "idaho-named-camps-and-forest-gaps";
window.CAMPING_DATA_VERSION = "v23.1.611";
window.CAMPING_DATA_BUILD = "idaho-named-camps-and-forest-gaps";
window.CAMPING_VERSION = "v23.1.611";
window.CAMPING_BUILD = {
  version: "v23.1.611",
  build: "idaho-named-camps-and-forest-gaps",
  dataVersion: "v23.1.611",
  dataBuild: "idaho-named-camps-and-forest-gaps",
  released: "2026-12-23",
  label: "Idaho named campground units and Forest Service camping gaps"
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
