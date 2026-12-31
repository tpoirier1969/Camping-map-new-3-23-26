window.CAMPING_APP_VERSION = "v23.1.1105";
window.CAMPING_APP_BUILD = "pa-loyalsock-shelters-and-rustic";
window.CAMPING_DATA_VERSION = "v23.1.1105";
window.CAMPING_DATA_BUILD = "pa-loyalsock-shelters-and-rustic";
window.CAMPING_VERSION = "v23.1.1105";
window.CAMPING_BUILD = {
  version: "v23.1.1105",
  build: "pa-loyalsock-shelters-and-rustic",
  dataVersion: "v23.1.1105",
  dataBuild: "pa-loyalsock-shelters-and-rustic",
  released: "2026-12-31",
  label: "Pennsylvania Loyalsock shelters and rustic camping"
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
