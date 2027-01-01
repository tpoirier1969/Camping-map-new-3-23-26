window.CAMPING_APP_VERSION = "v23.1.1214";
window.CAMPING_APP_BUILD = "wv-mp62-backcountry";
window.CAMPING_DATA_VERSION = "v23.1.1214";
window.CAMPING_DATA_BUILD = "wv-mp62-backcountry";
window.CAMPING_VERSION = "v23.1.1214";
window.CAMPING_BUILD = {
  version: "v23.1.1214",
  build: "wv-mp62-backcountry",
  dataVersion: "v23.1.1214",
  dataBuild: "wv-mp62-backcountry",
  released: "2027-01-01",
  label: "West Virginia designated roadless backcountry camping areas"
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
