window.CAMPING_APP_VERSION = "v23.1.1014";
window.CAMPING_APP_BUILD = "ny-squiretown-hoyt-scout";
window.CAMPING_DATA_VERSION = "v23.1.1014";
window.CAMPING_DATA_BUILD = "ny-squiretown-hoyt-scout";
window.CAMPING_VERSION = "v23.1.1014";
window.CAMPING_BUILD = {
  version: "v23.1.1014",
  build: "ny-squiretown-hoyt-scout",
  dataVersion: "v23.1.1014",
  dataBuild: "ny-squiretown-hoyt-scout",
  released: "2026-12-30",
  label: "New York Squiretown, Hoyt Farm and Trout Pond Scout camping"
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
