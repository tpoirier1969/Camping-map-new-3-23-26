(function(){
'use strict';
const rows=window.CAMPING_STATE_DATA.WI;
const order='https://www.fs.usda.gov/r09/chequamegon-nicolet/alerts/forest-order-09-13-25-02-general-occupancy-and-use-restrictions';
const ids=new Set([
  "wi-cnf-mountain-lake-road-1-oconto-river-v2318",
  "wi-cnf-mountain-lake-road-2-v2318",
  "wi-cnf-mountain-lake-road-4-v2318",
  "wi-cnf-north-end-waubee-lake-v2318",
  "wi-cnf-knowles-creek-road-v2318",
  "wi-cnf-south-end-long-lake-v2318",
  "wi-cnf-peshtigo-river-fr2136-v2318",
  "wi-cnf-fr2140-hidden-lakes-dispersed-v23110",
  "wi-cnf-mckinley-lake-dispersed-v23110",
  "wi-cnf-bose-lake-campsite-v23110",
  "wi-cnf-mayflower-lake-dispersed-v23110",
  "wi-cnf-harriet-lake-campsite-v23110",
  "wi-cnf-wolf-lake-campsite-v23110",
  "wi-cnf-woodbury-lake-campsite-v23110",
  "wi-cnf-indian-lake-dispersed-v23110",
  "wi-cnf-lone-wolf-lake-site-v23110",
  "wi-cnf-two-sisters-lake-dispersed-v23110",
  "wi-cnf-three-johns-lake-walk-in-v23110",
  "wi-cnf-camp-3-dispersed-v23111",
  "wi-cnf-burnt-bridge-dispersed-v23111",
  "wi-cnf-turtle-lake-dispersed-v23112",
  "wi-cnf-dispersed-camping-rule-area-v23113",
  "wi-forest-quartz-lake-walk-in",
  "wi-forest-scott-lake-walk-in"
]);
for(const site of rows){
 if(!ids.has(site.id))continue;
 site.officialRulesUrl=order;
 site.stayLimit='Forest Order 09-13-25-02: maximum 21 days at the same dispersed location in a 28-day period. If moving to another site in the forest during that period, it must be at least one road mile away.';
 site.knownRestrictions=[site.knownRestrictions,'No dispersed camping within one quarter mile of a developed recreation site. Follow site-specific postings and closures.'].filter(Boolean).join(' ');
 site.dataCorrectionVersion='v23.1.454';
}
})();
