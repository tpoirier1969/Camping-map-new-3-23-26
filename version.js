window.CAMPING_APP_VERSION = "v23.1.219";
window.CAMPING_APP_BUILD = "mi-delta-chicago-lake-federal-correction";
window.CAMPING_DATA_VERSION = "v23.1.219";
window.CAMPING_DATA_BUILD = "mi-delta-chicago-lake-federal-correction";
window.CAMPING_VERSION = "v23.1.219";
window.CAMPING_BUILD = {
  version: "v23.1.219",
  build: "mi-delta-chicago-lake-federal-correction",
  dataVersion: "v23.1.219",
  dataBuild: "mi-delta-chicago-lake-federal-correction",
  released: "2026-12-10",
  label: "Correct Chicago Lake federal campsites in Delta County"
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
