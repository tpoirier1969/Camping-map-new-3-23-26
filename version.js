window.CAMPING_APP_VERSION = "v23.1.440";
window.CAMPING_APP_BUILD = "wi-barron-kelly-kirby-rules";
window.CAMPING_DATA_VERSION = "v23.1.440";
window.CAMPING_DATA_BUILD = "wi-barron-kelly-kirby-rules";
window.CAMPING_VERSION = "v23.1.440";
window.CAMPING_BUILD = {
  version: "v23.1.440",
  build: "wi-barron-kelly-kirby-rules",
  dataVersion: "v23.1.440",
  dataBuild: "wi-barron-kelly-kirby-rules",
  released: "2026-12-20",
  label: "Map Kelly Lake and verify Barron tent camping rules"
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
