window.CAMPING_APP_VERSION = "v23.1.220";
window.CAMPING_APP_BUILD = "mi-delta-pioneer-trail-park-verification";
window.CAMPING_DATA_VERSION = "v23.1.220";
window.CAMPING_DATA_BUILD = "mi-delta-pioneer-trail-park-verification";
window.CAMPING_VERSION = "v23.1.220";
window.CAMPING_BUILD = {
  version: "v23.1.220",
  build: "mi-delta-pioneer-trail-park-verification",
  dataVersion: "v23.1.220",
  dataBuild: "mi-delta-pioneer-trail-park-verification",
  released: "2026-12-10",
  label: "Verify Pioneer Trail Park campground in Delta County"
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
