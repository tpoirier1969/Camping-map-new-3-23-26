window.CAMPING_APP_VERSION = "v23.1.756";
window.CAMPING_APP_BUILD = "idaho-goose-lake-creek-camp";
window.CAMPING_DATA_VERSION = "v23.1.756";
window.CAMPING_DATA_BUILD = "idaho-goose-lake-creek-camp";
window.CAMPING_VERSION = "v23.1.756";
window.CAMPING_BUILD = {
  version: "v23.1.756",
  build: "idaho-goose-lake-creek-camp",
  dataVersion: "v23.1.756",
  dataBuild: "idaho-goose-lake-creek-camp",
  released: "2026-12-24",
  label: "Idaho Goose Creek / Lake Creek campground"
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
