window.CAMPING_APP_VERSION = "v23.1.744";
window.CAMPING_APP_BUILD = "idaho-westfork-porcupine-iron";
window.CAMPING_DATA_VERSION = "v23.1.744";
window.CAMPING_DATA_BUILD = "idaho-westfork-porcupine-iron";
window.CAMPING_VERSION = "v23.1.744";
window.CAMPING_BUILD = {
  version: "v23.1.744",
  build: "idaho-westfork-porcupine-iron",
  dataVersion: "v23.1.744",
  dataBuild: "idaho-westfork-porcupine-iron",
  released: "2026-12-24",
  label: "Idaho West Fork, Porcupine and Iron Basin backcountry camping"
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
