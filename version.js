window.CAMPING_APP_VERSION = "v23.1.743";
window.CAMPING_APP_BUILD = "idaho-packsaddle-bronson-devil";
window.CAMPING_DATA_VERSION = "v23.1.743";
window.CAMPING_DATA_BUILD = "idaho-packsaddle-bronson-devil";
window.CAMPING_VERSION = "v23.1.743";
window.CAMPING_BUILD = {
  version: "v23.1.743",
  build: "idaho-packsaddle-bronson-devil",
  dataVersion: "v23.1.743",
  dataBuild: "idaho-packsaddle-bronson-devil",
  released: "2026-12-24",
  label: "Idaho Packsaddle and Panhandle backcountry camping"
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
