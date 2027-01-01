window.CAMPING_APP_VERSION = "v23.1.1217";
window.CAMPING_APP_BUILD = "wv-ledger-r001";
window.CAMPING_DATA_VERSION = "v23.1.1217";
window.CAMPING_DATA_BUILD = "wv-ledger-r001";
window.CAMPING_VERSION = "v23.1.1217";
window.CAMPING_BUILD = {
  version: "v23.1.1217",
  build: "wv-ledger-r001",
  dataVersion: "v23.1.1217",
  dataBuild: "wv-ledger-r001",
  released: "2027-01-01",
  label: "West Virginia research ledger WV-R001: Mountwood and Glade Creek"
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
