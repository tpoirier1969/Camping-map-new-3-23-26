(function(){
'use strict';
const vt=window.CAMPING_STATE_DATA?.VT;if(!vt)return;
const old=vt.find(r=>r.id==='vt-hazens-notch-campground'),idx=vt.findIndex(r=>r.id==='vt-hazens-notch-campground-lowell');
if(!old||idx<0)return;
const dup=vt[idx];old.sources=[...new Set([...(old.sources||[]),...(dup.sources||[])])];old.legacyIds=[...new Set([...(old.legacyIds||[]),dup.id])];old.costDisplay=dup.costDisplay;old.lastChecked='2026-12-23';old.dataCorrectionVersion='v23.1.601';vt.splice(idx,1);
})();
