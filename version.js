window.CAMPING_APP_VERSION = "v23.1.1210";
window.CAMPING_APP_BUILD = "wv-trail-rustic";
window.CAMPING_DATA_VERSION = "v23.1.1210";
window.CAMPING_DATA_BUILD = "wv-trail-rustic";
window.CAMPING_VERSION = "v23.1.1210";
window.CAMPING_BUILD = {
  version: "v23.1.1210",
  build: "wv-trail-rustic",
  dataVersion: "v23.1.1210",
  dataBuild: "wv-trail-rustic",
  released: "2027-01-01",
  label: "West Virginia verified primitive trail and tent camping areas"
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
