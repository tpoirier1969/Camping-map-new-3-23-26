window.CAMPING_APP_VERSION = "v23.1.1220";
window.CAMPING_APP_BUILD = "stable-local-clusters";
window.CAMPING_DATA_VERSION = "v23.1.1220";
window.CAMPING_DATA_BUILD = "stable-local-clusters";
window.CAMPING_VERSION = "v23.1.1220";
window.CAMPING_BUILD = {
  version: "v23.1.1220",
  build: "stable-local-clusters",
  dataVersion: "v23.1.1220",
  dataBuild: "stable-local-clusters",
  released: "2027-01-02",
  label: "Pan-stable local clustering"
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
