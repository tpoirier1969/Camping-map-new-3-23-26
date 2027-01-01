window.CAMPING_APP_VERSION = "v23.1.1212";
window.CAMPING_APP_BUILD = "wv-dispersed-backcountry";
window.CAMPING_DATA_VERSION = "v23.1.1212";
window.CAMPING_DATA_BUILD = "wv-dispersed-backcountry";
window.CAMPING_VERSION = "v23.1.1212";
window.CAMPING_BUILD = {
  version: "v23.1.1212",
  build: "wv-dispersed-backcountry",
  dataVersion: "v23.1.1212",
  dataBuild: "wv-dispersed-backcountry",
  released: "2027-01-01",
  label: "West Virginia documented dispersed and backcountry camping areas"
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
