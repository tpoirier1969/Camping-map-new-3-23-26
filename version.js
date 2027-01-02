window.CAMPING_APP_VERSION = "v23.1.1222";
window.CAMPING_APP_BUILD = "md-ledger-r003";
window.CAMPING_DATA_VERSION = "v23.1.1222";
window.CAMPING_DATA_BUILD = "md-ledger-r003";
window.CAMPING_VERSION = "v23.1.1222";
window.CAMPING_BUILD = {
  version: "v23.1.1222",
  build: "md-ledger-r003",
  dataVersion: "v23.1.1222",
  dataBuild: "md-ledger-r003",
  released: "2027-01-02",
  label: "Maryland paddle-in and primitive camping"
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
