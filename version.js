window.CAMPING_APP_VERSION = "v23.1.1121";
window.CAMPING_APP_BUILD = "pa-north-branch-and-pot-ridge";
window.CAMPING_DATA_VERSION = "v23.1.1121";
window.CAMPING_DATA_BUILD = "pa-north-branch-and-pot-ridge";
window.CAMPING_VERSION = "v23.1.1121";
window.CAMPING_BUILD = {
  version: "v23.1.1121",
  build: "pa-north-branch-and-pot-ridge",
  dataVersion: "v23.1.1121",
  dataBuild: "pa-north-branch-and-pot-ridge",
  released: "2026-12-31",
  label: "Pennsylvania North Branch water-trail camps and Pot Ridge primitive camping"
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
