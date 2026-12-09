window.CAMPING_APP_VERSION = "v23.1.217";
window.CAMPING_APP_BUILD = "mi-delta-bayridge-rv-verified";
window.CAMPING_DATA_VERSION = "v23.1.217";
window.CAMPING_DATA_BUILD = "mi-delta-bayridge-rv-verified";
window.CAMPING_VERSION = "v23.1.217";
window.CAMPING_BUILD = {
  version: "v23.1.217",
  build: "mi-delta-bayridge-rv-verified",
  dataVersion: "v23.1.217",
  dataBuild: "mi-delta-bayridge-rv-verified",
  released: "2026-12-09",
  label: "Add verified BayRidge RV Park in Delta County"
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
