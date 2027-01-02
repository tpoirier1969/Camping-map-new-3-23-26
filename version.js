window.CAMPING_APP_VERSION = "v23.1.1218";
window.CAMPING_APP_BUILD = "md-green-ridge-ledger-r001";
window.CAMPING_DATA_VERSION = "v23.1.1218";
window.CAMPING_DATA_BUILD = "md-green-ridge-ledger-r001";
window.CAMPING_VERSION = "v23.1.1218";
window.CAMPING_BUILD = {
  version: "v23.1.1218",
  build: "md-green-ridge-ledger-r001",
  dataVersion: "v23.1.1218",
  dataBuild: "md-green-ridge-ledger-r001",
  released: "2027-01-02",
  label: "Maryland Green Ridge State Forest numbered primitive campsites"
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
