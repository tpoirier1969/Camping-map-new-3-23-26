window.CAMPING_APP_VERSION = "v23.1.666";
window.CAMPING_APP_BUILD = "idaho-selway-sawtooth-salmon-lake-camps";
window.CAMPING_DATA_VERSION = "v23.1.666";
window.CAMPING_DATA_BUILD = "idaho-selway-sawtooth-salmon-lake-camps";
window.CAMPING_VERSION = "v23.1.666";
window.CAMPING_BUILD = {
  version: "v23.1.666",
  build: "idaho-selway-sawtooth-salmon-lake-camps",
  dataVersion: "v23.1.666",
  dataBuild: "idaho-selway-sawtooth-salmon-lake-camps",
  released: "2026-12-23",
  label: "Idaho Selway, Sawtooth and Salmon lake camps"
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
