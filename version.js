window.CAMPING_APP_VERSION = "v23.1.310";
window.CAMPING_APP_BUILD = "mi-gogebic-lake-campgrounds";
window.CAMPING_DATA_VERSION = "v23.1.310";
window.CAMPING_DATA_BUILD = "mi-gogebic-lake-campgrounds";
window.CAMPING_VERSION = "v23.1.310";
window.CAMPING_BUILD = {
  version: "v23.1.310",
  build: "mi-gogebic-lake-campgrounds",
  dataVersion: "v23.1.310",
  dataBuild: "mi-gogebic-lake-campgrounds",
  released: "2026-12-18",
  label: "Verify McDonald Lake and map Timbers camping"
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
