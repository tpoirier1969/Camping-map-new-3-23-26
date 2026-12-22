window.CAMPING_STATES_MANIFEST = {
  "AL": {
    "code": "AL",
    "name": "Alabama",
    "file": "data/states/AL.js",
    "count": 2
  },
  "AR": {
    "code": "AR",
    "name": "Arkansas",
    "file": "data/states/AR.js",
    "count": 94,
    "files": [
      "data/states/AR.js",
      "data/supplements/modern-audit-cleanup-v23.1.21.js",
      "data/supplements/ar-tn-weakstate-rescue-v23.1.74.js",
      "data/supplements/ar-tn-cleanup-coordinate-rescue-v23.1.75.js"
    ],
    "dynamicSources": [
      "v23.1.21: Modern criteria audit cleanup supplement applied; moves proven non-Modern rows out of Modern and sends unproven rows to Needs Verification.",
      "v23.1.74: Arkansas/Tennessee weak-state rescue adds source-backed Buffalo/Ozark/Ouachita/USACE/USFS/NPS/TWRA campground and camping-area records; coordinate-blocked LBL/TVA/USACE/state-park/WMA/refuge systems remain in data/leads.js/data/rejected.js; UI cleanup removes public layer counts and fixes one-line state checkbox rows.",
      "v23.1.75: AR/TN cleanup coordinate-rescue adds exact-coordinate USACE/USFS/NPS/TRGT campground and primitive-site records; applies Erbie and Tennessee layer/model corrections; blocked GIS/RIDB/MVUM/state-park/refuge/private targets remain in data/leads.js/data/rejected.js instead of fake dots."
    ],
    "notes": [
      "v23.1.82: Adds Worker 5 Round 2 Community Reported Boondocking candidate for Ouachita NF FR132; additional Ouachita corridor/spot leads remain in data/leads.js until MVUM/same-spot checks are complete."
    ]
  },
  "AZ": {
    "code": "AZ",
    "name": "Arizona",
    "file": "data/states/AZ.js",
    "count": 10,
    "files": [
      "data/states/AZ.js",
      "data/supplements/modern-audit-cleanup-v23.1.21.js"
    ],
    "dynamicSources": [
      "v23.1.21: Modern criteria audit cleanup supplement applied; moves proven non-Modern rows out of Modern and sends unproven rows to Needs Verification."
    ]
  },
  "CA": {
    "code": "CA",
    "name": "California",
    "file": "data/states/CA.js",
    "count": 9,
    "files": [
      "data/states/CA.js",
      "data/supplements/modern-audit-cleanup-v23.1.21.js"
    ],
    "dynamicSources": [
      "v23.1.21: Modern criteria audit cleanup supplement applied; moves proven non-Modern rows out of Modern and sends unproven rows to Needs Verification."
    ]
  },
  "CO": {
    "code": "CO",
    "name": "Colorado",
    "file": "data/states/CO.js",
    "count": 37,
    "files": [
      "data/states/CO.js",
      "data/supplements/modern-audit-cleanup-v23.1.21.js"
    ],
    "dynamicSources": [
      "v23.1.21: Modern criteria audit cleanup supplement applied; moves proven non-Modern rows out of Modern and sends unproven rows to Needs Verification."
    ],
    "notes": [
      "v23.1.96: Integrates remaining lead rescue worker returns and correction-risk cleanup for CO; uses worker-return source trails, no fake coordinate upgrade."
    ]
  },
  "DE": {
    "code": "DE",
    "name": "Delaware",
    "file": "data/states/DE.js",
    "count": 1
  },
  "FL": {
    "code": "FL",
    "name": "Florida",
    "file": "data/states/FL.js",
    "count": 1
  },
  "IA": {
    "code": "IA",
    "name": "Iowa",
    "file": "data/states/IA.js",
    "count": 121,
    "files": [
      "data/states/IA.js",
      "data/supplements/ia-bulldog-first-pass-v23.1.63.js",
      "data/supplements/ia-area-closeout-v23.1.64.js"
    ],
    "dynamicSources": [
      "v23.1.63: Iowa Bulldog first-pass build adds 57 active records from Workers 1–3 and appends durable Iowa leads/rejects; also applies 3 existing-record source/layer corrections.",
      "v23.1.64: Iowa area-closeout adds 35 active campground/camping-area records from the closeout workers; preserves USACE/state-forest/component rows as leads when exact coordinates were still blocked."
    ],
    "notes": [
      "v23.1.96: Integrates remaining lead rescue worker returns and correction-risk cleanup for IA; uses worker-return source trails, no fake coordinate upgrade."
    ]
  },
  "IL": {
    "code": "IL",
    "name": "Illinois",
    "file": "data/states/IL.js",
    "count": 104,
    "files": [
      "data/states/IL.js",
      "data/supplements/il-bulldog-first-pass-v23.1.65.js",
      "data/supplements/oh-il-next-closeout-v23.1.66.js"
    ],
    "dynamicSources": [
      "v23.1.46: Illinois runtime data consolidated into data/states/IL.js. Active v23.1.41 Illinois cleanup supplement corrections/additions are now integrated into the owning state file. No Illinois supplement file is required for runtime loading after this cleanup. Final Illinois count remains 103.",
      "v23.1.65: Illinois Bulldog first-pass build adds 73 net active records from Workers 5–8 after duplicate QA, including USACE, county/forest-preserve, municipal, private/operator, and Shawnee NF records. Existing Illinois correction candidates and unresolved component rows remain in leads for the next research round.",
      "v23.1.66: OH/IL next-round closeout adds 16 net active records/camping-area markers and applies source-backed corrections where needed. Non-modern/component rows without honest coordinates remain in data/leads.js for GIS/official map extraction."
    ],
    "notes": [
      "v23.1.94: Integrated partial lead address/coordinate rescue worker returns (Workers 1,2,3,4,6,7,8,9). Worker 5 and 10 returns are not included yet."
    ]
  },
  "IN": {
    "code": "IN",
    "name": "Indiana",
    "file": "data/states/IN.js",
    "count": 60,
    "files": [
      "data/states/IN.js",
      "data/supplements/modern-audit-cleanup-v23.1.21.js",
      "data/supplements/in-ne-public-discovery-first-pass-v23.1.68.js",
      "data/supplements/in-ne-coordinate-rescue-closeout-v23.1.69.js"
    ],
    "dynamicSources": [
      "v23.1.68: IN/NE revised public-discovery first pass adds 38 active records/corrections for Indiana; coordinate-blocked discovered opportunities are preserved in data/leads.js for address/map/GIS/reservation rescue. Workers used public-discovery coverage controls and non-modern priority.",
      "v23.1.69: IN/NE coordinate-rescue closeout integrates accepted Indiana DNR/private/operator rows, adds Nebraska NGPC/NRD/USACE/city/private coordinate-rescue rows, and applies WMA/Niobrara/Lake McConaughy source/layer corrections. Coordinate-blocked components remain in data/leads.js."
    ]
  },
  "KS": {
    "code": "KS",
    "name": "Kansas",
    "file": "data/states/KS.js",
    "count": 89,
    "files": [
      "data/states/KS.js"
    ],
    "dynamicSources": [
      "v23.1.77: Kansas weak-state worker integration replaces two bad legacy Kansas rows with 38 source-backed active campground/camping-area records from Workers 5–8; blocked component systems remain in data/leads.js and official contradiction traps remain in data/rejected.js.",
      "v23.1.78: Kansas Worker 1/3 integration adds 18 active KDWP state-park and city/county/local-lake campground/camping-area records; Worker 2 Council Grove active rows were already present and de-duped. Additional KS leads/rejected guardrails and TN Worker 4 closure guardrails are integrated into data/leads.js and data/rejected.js; no new supplement files created."
    ],
    "notes": [
      "v23.1.79: Adds accepted KS KDWP state-park components, USACE/Recreation.gov facility metadata coordinates, local/operator campground-system records, Osage SFL area/rule marker, and additional lead/rejected ledger memory from Workers 1–3 and Worker 5; no new supplement files created."
    ]
  },
  "KY": {
    "code": "KY",
    "name": "Kentucky",
    "file": "data/states/KY.js",
    "count": 81,
    "files": [
      "data/states/KY.js",
      "data/supplements/mt-oh-ky-weakstate-rescue-v23.1.71.js",
      "data/supplements/mo-ky-oh-mt-coordinate-component-rescue-v23.1.73.js"
    ],
    "dynamicSources": [
      "v23.1.49: Kentucky runtime data consolidated into data/states/KY.js. Active v23.1.38 Kentucky State Parks coordinate-rescue supplement additions are now integrated into the owning state file. No Kentucky supplement file is required for runtime loading after this cleanup. Final Kentucky count remains 57.",
      "v23.1.36: Kentucky quick official exact batch 1 adds 51 records from official/operator proof returns: 19 Modern, 20 Rustic / Primitive, 8 Boat / Backpack, 2 Boondocking / Dispersed, and 2 Private Campgrounds. LBL, USACE/Recreation.gov, rest-area GIS, and coordinate-lacking leads are intentionally held for follow-up extraction.",
      "v23.1.38: Kentucky State Parks coordinate rescue added 6 official Modern Campgrounds from ReserveAmerica/Kentucky State Parks exact campground coordinates; these records are now folded into data/states/KY.js.",
      "v23.1.39: Kentucky area-outline context rescue adds two official fetchable area outline records: Daniel Boone NF administrative boundary context and Clifty Wilderness backcountry/wilderness context. No campsite-count changes; LBL ZIP/GIS, NPS corridor geometry, USACE facility geometry, and KYTC rest-area point extraction remain held for external GIS/API extraction.",
      "v23.1.71: MT/OH/KY weak-state rescue first wave adds accepted source-backed campground/camping-area rows and preserves coordinate-blocked USACE/ODNR/LBL/KDFWR/DBNF/private/operator/component opportunities as leads, not fake dots.",
      "v23.1.73: MO/KY/OH/MT coordinate/component rescue promotes safe Recreation.gov/USACE/KDFWR/ODNR/FWP/LBL-backed coordinates and area markers; coordinate-blocked GIS/RIDB/MDC/LBL/CMR/Fort Peck components remain in data/leads.js with no fake pins."
    ]
  },
  "LA": {
    "code": "LA",
    "name": "Louisiana",
    "file": "data/states/LA.js",
    "count": 3,
    "files": [
      "data/states/LA.js",
      "data/supplements/modern-audit-cleanup-v23.1.21.js"
    ],
    "dynamicSources": [
      "v23.1.21: Modern criteria audit cleanup supplement applied; moves proven non-Modern rows out of Modern and sends unproven rows to Needs Verification."
    ]
  },
  "ME": {
    "code": "ME",
    "name": "Maine",
    "file": "data/states/ME.js",
    "count": 6
  },
  "MI": {
    "code": "MI",
    "name": "Michigan",
    "file": "data/states/MI.js",
    "count": 898,
    "files": [
      "data/states/MI.js",
      "data/states/MI2.js",
      "data/supplements/mi-exact-rustic-primitive-v23.0.84.js",
      "data/supplements/modern-audit-cleanup-v23.1.21.js",
      "data/supplements/wi-mi-corridor-active-ui-v23.1.55.js",
      "data/supplements/wi-mi-closeout-cleanup-v23.1.56.js"
    ],
    "dynamicSources": [
      "v23.1.21: Modern criteria audit cleanup supplement applied; moves proven non-Modern rows out of Modern and sends unproven rows to Needs Verification.",
      "v23.1.55: WI/UP corridor worker reconciliation adds Camp 7 Lake Campground, Trap Hills Backpacking/Dispersed Area, Ottawa NF dispersed rule area marker, and Michigan DNR UP State Forest dispersed rule area marker; removes duplicate Bear Lake Dispersed row; corrects Bass Lake, Bear Lake, Sturgeon River, and Paint River Forks layer/coordinate details; net MI count +3.",
      "v23.1.56: WI/MI/UP combined closeout cleanup adds no new area pins; applies Worker 1/2 closeout QA corrections and memory updates. MI corrections move East Lake Campsites, Swan Lake Campsites, Lake Gogebic County Park, and Little Girls Point County Park to Rustic / Primitive where Modern proof is not met; adds closeout lead/rejected memory for official GPS extraction and the bad legacy Paint River Forks coordinate."
    ],
    "notes": [
      "v23.1.357: Document Marquette County Forest free permit and complete all fifteen U.P. county source passes.",
      "v23.1.356: Add Ojibwa Marquette RV park and Chocolay paddle-in platforms; 898 Michigan points.",
      "v23.1.355: Map Days River Pathway backpack camping and verify Delta County park booking and permit rules.",
      "v23.1.354: Map two specifically documented Drummond Island primitive camping areas, no vehicle pins.",
      "v23.1.353: Split the separately operating Bay Mills RV parks and add a registered retreat area; 897 Michigan points.",
      "v23.1.352: Map Bois Blanc designated township camping and distinguish Straits Upper and Lower loops.",
      "v23.1.351: Add Kewadin Shores RV Park and reject the closed Bay City Lake campground; 896 Michigan points.",
      "v23.1.350: Add Keweenaw reserved-program camping and clarify Isle Royale off-trail permit referrals.",
      "v23.1.349: Map Lakes Bailey and Medora paddle-in county island guides without campground pins.",
      "v23.1.348: Add Northern Waters visitor RV park after north-loop confirmation; 895 Michigan points.",
      "v23.1.347: Verify six Gogebic area roles, municipal rates, county camping and permit rules; 894 Michigan points.",
      "v23.1.346: Add Victoria NCT walk-in area; verify Ontonagon township and county rules; 894 Michigan points.",
      "v23.1.345: Verify four Houghton County municipal campground operators and conditions; 894 Michigan points.",
      "v23.1.344: Map Houghton Marsin reserved retreat and verify two campground records; 894 Michigan points.",
      "v23.1.343: Add Camp Christine call-ahead camping context and close Iron documented sources; 894 Michigan points.",
      "v23.1.342: Add Ponozzo Road dispersed uplands, verify Deer and Ottawa campground facts; 894 Michigan points.",
      "v23.1.341: Consolidate duplicate Iron park marker and correct Pentoga official booking; 894 Michigan points.",
      "v23.1.340: Verify Luce County campground and Tahquamenon backcountry booking; 895 Michigan points.",
      "v23.1.339: Add Muskallonge reservation warning and Headquarters Lake equestrian details; 895 Michigan points.",
      "v23.1.338: Map Seney Refuge seasonal permit information separately from general camping; 895 Michigan points.",
      "v23.1.337: Add eligible Fox River Pathway backpack dispersed area guidance; 895 Michigan points.",
      "v23.1.336: Distinguish Schoolcraft municipal campground and Indian Lake’s two 2027 loops; 895 Michigan points.",
      "v23.1.335: Add the Schoolcraft Thunspur FR 2613 dispersed camping area outline; 895 Michigan points.",
      "v23.1.334: Update Dickinson Gene’s Pond and Norway Fairgrounds and document Rock Lake lead; 895 Michigan points.",
      "v23.1.333: Publish Munising Tourist Park official 2027 dates and adopted rates; 895 Michigan points.",
      "v23.1.332: Show each verified Grand Island reservation link in its public popup; 895 Michigan points.",
      "v23.1.331: Refresh Grand Island current booking and access, preserve all locations; 895 Michigan points.",
      "v23.1.330: Convert a Sturgeon River legacy point to a non-routing area; 895 Michigan points.",
      "v23.1.329: Merge Witz aliases and suppress rejected bridge pin; 896 Michigan points.",
      "v23.1.328: Map two western U.P. camping area guides without routing; unchanged 898 Michigan points.",
      "v23.1.326: Map no-fee Seven Mile Marsh Road uplands; unchanged 898 Michigan points.",
      "v23.1.324: Map two no-fee Marquette North Country Trail upland area guides; 898 Michigan points unchanged.",
      "v23.1.323: Correct six U.P. DNR campground/lodging records; unchanged 898 Michigan points.",
      "v23.1.322: Add DNR Wells north rustic camping vicinity; unchanged 898 Michigan points.",
      "v23.1.321: Add paid Wilderness Shores Area 1 camping guide; unchanged 898 Michigan points.",
      "v23.1.320: Add one Hiawatha dispersed guide with two Hickey/Mosquito uplands; 898 Michigan point records unchanged.",
      "v23.1.319: Two designated paid Michigamme Reservoir campground points; 898 Michigan point records.",
      "v23.1.318: Added six paid Schoolcraft/Marquette campgrounds and completed all 15 U.P. license crosswalks; 896 Michigan points.",
      "v23.1.317: Add three Luce/Schoolcraft points and a museum camping area; 890 Michigan points.",
      "v23.1.316: Add Groveland East State Forest dispersed area guide; 887 Michigan campground point records unchanged.",
      "v23.1.315: Six Dickinson/Republic campground omissions and one tent area; 887 Michigan point records.",
      "v23.1.314: Added Holmes Park on Little Smokey Lake and a non-routing Block House dispersed guide; 881 Michigan point rows.",
      "v23.1.313: Four Iron County campground omissions added and Houghton RV seasonal details refreshed; 880 Michigan runtime points.",
      "v23.1.312: Lightfoot Bay reserved tent camping area guide; unchanged 876 Michigan runtime point rows.",
      "v23.1.311: Reconciled 18 Baraga and Keweenaw licenses and added three paid campgrounds; 876 Michigan runtime rows.",
      "v23.1.310: Add Timbers waterfront campground and correct McDonald Lake free tent camping; 873 Michigan runtime rows.",
      "v23.1.309: Reconciled 18 Ontonagon and Gogebic licenses and added three paid campgrounds; 872 Michigan runtime rows.",
      "v23.1.308: Added two no-fee Chippewa federal area guides without campsite or route claims; 869 Michigan runtime rows and 35 Michigan outlines.",
      "v23.1.306: Added three no-fee Alger federal area guides, not vehicle routing pins; 869 Michigan runtime rows and 33 Michigan outlines.",
      "v23.1.305: Added four-site Chalk Hill Area 4 after correcting its Michigan border attribution; 869 Michigan runtime rows.",
      "v23.1.304: Reconciled 22 Menominee and Delta licenses, added Vagabond and updated Nahma; 868 Michigan runtime rows.",
      "v23.1.303: Added paid Raber Bay Landing campground at verified camping-area position; 867 Michigan runtime rows.",
      "v23.1.302: Reconciled 48 Mackinac and Chippewa campground licenses and updated one existing alias; 866 Michigan runtime rows.",
      "v23.1.300: Correct Forest Road 3536 community guide and retired alias; 866 Michigan runtime rows.",
      "v23.1.299: Add the named Blue Joe Lake primitive camping area; 866 Michigan runtime rows.",
      "v23.1.298: Verify 50 Sylvania wilderness sites and distinguish Clark Lake drive-in camping; 865 Michigan runtime rows.",
      "v23.1.297: Fix two existing Schoolcraft campground listings and remove their stale pending duplicates; 865 Michigan runtime rows.",
      "v23.1.296: Map three North Country Trail overnight hiker shelters; 865 Michigan runtime rows.",
      "v23.1.295: Restore three verified eastern Chippewa camping resorts; 862 Michigan runtime rows.",
      "v23.1.294: Restore five verified Chippewa visitor campgrounds; 859 Michigan runtime rows.",
      "v23.1.293: Restore four verified Mackinac private visitor campgrounds; 854 Michigan runtime rows.",
      "v23.1.292: Add documented vehicle-access Rock Rapids primitive camping area; 850 Michigan runtime rows.",
      "v23.1.291: Add Fish Lake Island paddle-in camping area; 849 Michigan runtime rows.",
      "v23.1.290: Correct Government Island and Marion regular loops, add Brevoort Dam walk-in and Marion group camping; 848 Michigan runtime rows.",
      "v23.1.289: Reconcile the U.P. DNR state forest roster and annotate 13 winter schedules; 846 Michigan runtime rows.",
      "v23.1.288: Add Hamilton’s North Coast campground; polish Pictured Rocks access descriptions; 846 Michigan runtime rows.",
      "v23.1.287: Add verified Little Garlic River hike-in campsite; 845 Michigan runtime rows.",
      "v23.1.286: Verify Pictured Rocks backcountry fees and access across the full official list; 844 Michigan runtime rows.",
      "v23.1.285: Refresh three mainland Keweenaw campground operator records; 844 Michigan runtime rows.",
      "v23.1.284: Reconcile all 36 Isle Royale campground access and permit details; 844 Michigan runtime rows.",
      "v23.1.283: Refresh Chalk Hills and Wells campground operator details; 844 Michigan runtime rows.",
      "v23.1.282: Add Horseshoe Bay and Mackinac Wilderness backpack camping areas; 844 Michigan runtime rows.",
      "v23.1.281: Add McCormick Wilderness backpack camping area reference; 842 Michigan runtime rows.",
      "v23.1.280: Add free UPPCO Boney Falls and Prickett Lake Campgrounds; 841 Michigan runtime rows.",
      "v23.1.279: Correct Pinnacle Falls and Craig Lake camping access, and add two paddle-only sites; 839 Michigan runtime rows.",
      "v23.1.278: Verify Huron River dispersed camping and distinguish the Van Riper campground loops; 837 Michigan runtime rows.",
      "v23.1.277: Add Soo Locks and correct Brimley Modern Campground; 837 Michigan runtime rows.",
      "v23.1.276: Restore Sherman Park; correct Lower Falls campgrounds and Drummond Island Township; 836 Michigan runtime rows.",
      "v23.1.275: Add verified Pine River Primitive Campground in Chippewa; 835 Michigan runtime rows.",
      "v23.1.274: Verify official Search Bay dispersed area and distinguish active Little Brevort North from South boat access; 834 Michigan runtime rows.",
      "v23.1.273: Add Round Island Wilderness boat-access camping area; 834 Michigan runtime rows.",
      "v23.1.272: Correct Fort Wilkins East, West and group campground locations, retire a misplaced duplicate, verify Montreal River forest parcel. 833 Michigan runtime rows.",
      "v23.1.271: Add East Bluff Campground and caution for High Rock Bay; 834 Michigan runtime rows.",
      "v23.1.270: Correct named Sylvania backcountry campsites Bobcat and Fisher and confirm separate Bobcat Lake Campground; 833 Michigan runtime rows.",
      "v23.1.269: Verify Bond Falls operator rules and add Eddy Park Campground; 833 Michigan runtime rows.",
      "v23.1.268: Add White Pine Rustic Outpost and Union Bay Rustic Group Camp; 832 Michigan runtime rows.",
      "v23.1.267: Verify Union Bay and Lake Gogebic state campground 2027 closures and correct false locations; confirm Presque Isle Rustic details. 830 Michigan runtime rows.",
      "v23.1.251: Add Lake Antoine and Rivers Bend in Dickinson County; supersede the earlier Rivers Bend stale-directory rejection. 825 Michigan runtime rows.",
      "v23.1.250: Add Gust Newberg and Summer Breeze campgrounds in Dickinson County. 823 active Michigan runtime rows.",
      "v23.1.248: Add Island Resort & Casino RV Park in Harris Township after campground loop coordinate rescue. 821 Michigan runtime records.",
      "v23.1.247: Add J.W. Wells State Park Modern Campground and private Coyote RV Park & Campground in Menominee County. 820 Michigan runtime records.",
      "v23.1.232: Add Powers Veterans Memorial Park Campground, separate from the Benzie County namesake. 818 active Michigan records.",
      "v23.1.231: Added Fox Park, Shakey Lakes and Kleinke campgrounds; retired three coordinate-rescue leads. 817 active Michigan records.",
      "v23.1.230: Added Menominee County’s four-site Wallace River Park campground; retired two coordinate-rescue aliases. 814 active Michigan records.",
      "v23.1.229: Added Faithorn Township’s Sturgeon Bend campground. 813 active Michigan records; not a boondocking pin.",
      "v23.1.225: Added the source-backed paid Gladstone Bay city campground, 812 active MI; no new dispersed pin.",
      "v23.1.224: Confirmed no fee at existing Haymeadow Creek s372. Separate trail closure and campground position unchanged; 811 active MI.",
      "v23.1.223: Added verified paid Whispering Valley RV Park and kept the officially closed Ramsey Lake site off the map. 811 active MI.",
      "v23.1.222: Added the verified paid U.P. State Fair Campground in Escanaba; 810 active MI. No boondocking pin.",
      "v23.1.196: Corrected Kingston Lake specific fee and conflicting ORV access guidance; 811 Michigan active.",
      "v23.1.197: Hovey s412 route warning and corrected vault toilet/no potable water; Michigan site count unchanged.",
      "v23.1.201: Added off-map Hanley Spur G source lead; no new active campsite or change in active count.",
      "v23.1.202: Added Fred’s Pond as an unlocated historic lead and recorded the separate lower Sucker River stand evidence; no map pins or active count change.",
      "v23.1.218: Added verified Whitefish Hill RV Park; retired one Delta coordinate lead. 809 active MI.",
      "v23.1.217: Added the verified paid BayRidge RV Park, retiring its existing coordinate-rescue lead. 808 active MI.",
      "v23.1.216: Retired the already-rejected Point Detour legacy pin in Delta County, without deleting its proof-rescue lead. 807 active MI.",
      "v23.1.215: Retired the unverified legacy Peninsula Point pin; both reported sites remain a research lead. 808 active MI.",
      "v23.1.214: Corrected O.B. Fuller campground rates and 2027 season; retired separate day-use picnic lot s324. 809 active MI.",
      "v23.1.213: Clarified Portage Bay small-craft launch and year-round campground listing; location and counts unchanged.",
      "v23.1.212: Corrected paid Carr and Lyman Lake camping access, fees and reservation rules; no pin change.",
      "v23.1.211: Corrected Jackpine Site 2 access and retired one false free duplicate; 810 active MI.",
      "v23.1.210: Corrected paid rustic Camp Cook and Camp Seven Lake listings and retained their exact facility points.",
      "v23.1.209: Corrected the existing Delta County Forestland rule marker for adopted permit-only designated camping; no pin change.",
      "v23.1.208: Clarified Mowe Lake winter closure, reservations, 32 ft site fit and amenities; no pin change.",
      "v23.1.207: Clarified Flowing Well campground fees, closure and water notice, booking and site fit; no pin change.",
      "v23.1.206: Verified fees, booking link and pad-specific access for Little Bay de Noc Campground; no pin change.",
      "v23.1.205: Clarified vehicle access, services, booking conflict and separate trail closure at Haymeadow Creek; no pin change.",
      "v23.1.204: Verified Woodland Park 2027 booking windows and Pictured Rocks RV Park site-specific fit; Michigan active count unchanged.",
      "v23.1.203: Added two owner-supplied Sucker River boondocking candidates to Needs Verification; no active count change.",
      "v23.1.200: Coalwood trail lead site, approach, and review evidence; no new active camp or change in site count.",
      "v23.1.199: Pictured Rocks backcountry and Grand Sable boat-in winter permit and access cautions; no Michigan count change.",
      "v23.1.198: Council Lake s1077 correct FR 2261 and verify site-specific equipment, access and booking; no Michigan count change.",
      "v23.1.195: Clarified Hurricane River and Twelvemile Beach reservations, access, season and fees; 811 Michigan active.",
      "v23.1.194: Clarified Hovey Lake's seasonal approach, maintenance and conflicting service information; 811 Michigan active.",
      "v23.1.193: Added separate licensed, bookable Paddler’s Village private campground in Christmas; 811 Michigan active.",
      "v23.1.192: Clarified Little Beaver Lake seasonal vehicle closure and site 9 walk-in distinction; Michigan remains at 810 active.",
      "v23.1.191: Recovered two federal Grand Island first-come nonmotor campsite guides; 810 active MI. No additional drive-in camping.",
      "v23.1.190: Added official no-fee Baldy Lake Camping Area, with seasonal road access. 808 active MI.",
      "v23.1.189: Added the verified no-fee McComb Lake Camping Area in Alger, separate from boat access. 807 active MI.",
      "v23.1.188: Clarified existing Hickey Marsh guide ownership and nearby mapped motor routes; Community Reported, not a designated pad. 806 active MI.",
      "v23.1.187: Retired the exact Adams Trail DNR parking-lot overnight pin after matching statewide parking rule and official site inventory. 806 active MI.",
      "v23.1.185: Verified existing Grand Sable Lake boat-in campground; clarified official ramp access and 50 hp limit. Same pin, 807 active MI.",
      "v23.1.186: Correct Bay Furnace toilets and shore access; conflicting fees flagged. Same MI pin and count.",
      "v23.1.184: Corrected five Pictured Rocks individual campground guide points; no count or layer changes. 807 active MI, pending 5, leads 2041, rejects 821.",
      "v23.1.183: Corrected the established Cliffs individual campground and retired its obsolete schematic duplicate; separate Cliffs Group unchanged. 807 active MI, pending 5, leads 2041, rejects 821.",
      "v23.1.182: Lowney Creek individual guide corrected and separate group campsite added. 808 active MI, pending 5, leads 2041, rejects 821.",
      "v23.1.181: Six verified Pictured Rocks group camps added and five individual campground guide points corrected. 807 active MI, pending 5, leads 2041, rejects 821.",
      "v23.1.180: Pictured Rocks Au Sable East individual cluster moved from offshore to official camp location; distinct separately bookable Hike In Group site added. 801 active MI, pending 5, leads 2041, rejects 821.",
      "v23.1.179: Alger Hovey Lake s412 access notes distinguish the Oakwood riding trailhead from designated horse camping. Existing retired s252 research lead narrowed; no pin, position, layer or ledger count changes. MI 800, pending 5, leads 2041, rejects 821.",
      "v23.1.178: Fixed access notes on existing Grand Island Gull Point and Preservation Point campsites: southwest approach must use the signed Gull Creek bridge detour. The campsites are not covered by the bridge closure. MI 800, pending 5, leads 2041, rejects 821.",
      "v23.1.177: Alger western Rock River source and route audit: existing wilderness lead upgraded with official boundary ID; one historical non-mappable lead logged. No active, pending or rejected map changes. MI 800, pending 5, leads 2041, rejects 821.",
      "v23.1.176: Alger Tyoga s917 now flags unresolved overlap of township-listed four sites and DNR Order 4.3. Existing historic guide point and layer retained; one documented legal-scope lead, no new pin. MI stays 800, pending 5, leads 2040, rejects 821.",
      "v23.1.175: Alger Kingston Lake s466 updated from Michigan DNR with 16 rustic sites, year-round operation and unplowed roads, and adjacent Trail 8 access. Position, layer and fees unchanged. State forest parcel and road audit adds no dispersed pins. MI count remains 800; Alger OPEN.",
      "v23.1.174: Grand Island six named original USFS campsite owner fields corrected: Flat Rock, Gamefence, Little Duck, Little Dune 1, Murray Bay Group and Roads End; current first-party Recreation.gov identifies Hiawatha NF as operator. Site GPS/access/layers unchanged. 19 active plus 2 coordinate-rescue leads matches 19 individual + 2 group site roster. MI 800, pending 5, leads 2039, rejected 821; Alger OPEN.",
      "v23.1.173: Alger Grand Island north shore +3 named Boat/Backpack sites Preservation Point, Shelter Ridge and Gull Point with historical federal RIDB named-facility APPROXIMATE guide coordinates and 2026 USDA schematic map corroboration; s318 Freighterview corrected (298 m/hike-only ownership and amenities) not duplicated; four old coordinate-rescue lead aliases retired. All points warn not exact tent pads. Effective 6-file Michigan 800 unique, pending 5, leads 2039, rejected 821, Alger OPEN.",
      "v23.1.172: Alger Au Train Township Northwoods Resort RV Sites verified by direct operator: three public-facing full-hookup RV pads, not 28 cabin rentals. Added as Private due unverified shared showers/restrooms; approximate matched Northwoods resort property marker (not exact RV pad); separate from Superior Times, USFS Au Train Lake and Au Train Beach. River canoe trail/launch points not promoted. Alger remains OPEN; actual 6-file runtime MI 796 before and 797 after, fixing pre-existing manifest count overstatement (was 797 before import); pending 5.",
      "v23.1.171: Alger Shingleton H-15/Coalwood review: unsupported one-report Coalwood Trail exact camping pin s1092 retired to durable lead; FR 2251 Hanley-Chamberlain one-source roadside listing held as lead with no invented point; official JoeIda already active in MI2.js; neighboring Herman, Clear, Steuben, Colwell are Schoolcraft, deferred. MI 797, pending 5, Alger OPEN.",
      "v23.1.170: Alger southern Munising H-13 Ewing Point s1088 Rustic to Boat/Backpack (hike-in proof), unsupported equine staging-lot s252 retired to lead, Valley Spur/Moccasin access false-camp guardrail; MI 798 and pending 5; Alger OPEN.",
      "v23.1.169: Alger Onota/Deerton bounded zero-add: confirmed Wilderness Haven active but withheld campground coordinate, one not-bookable Deerton Swamp Camp lead, two nature preserves and Onota day-use/launch guardrail rejected; MI 799 and pending 5 unchanged; Alger OPEN.",
      "v23.1.168: Alger Limestone/Chatham/Trenary bounded zero-add, +3 Alger camping location/access leads (Hidden Meadow, Spiral Center, Deerton Wilderness Haven), +1 geographically Delta North 41 deferred lead, +1 exhibitor-only Alger Fairgrounds reject; MI 799 unchanged, Alger OPEN.",
      "v23.1.167: Alger southern Burt/Adams Trail: existing s6 DNR LOTS Alger Forestry parcel correction; +1 Rhody Trail rejected safety guardrail; +1 Adams active-record legality-review lead; MI 799 unchanged; Alger OPEN.",
      "v23.1.166: Alger H-58 Kingston Lake area +1 operator-verified JoeIda eight-site Rustic at entrance GPS; MI 799; Alger OPEN.",
      "v23.1.165: Hickey Marsh existing boondocking site labeled Community Reported using original independent overnight campers and USFS restriction caveats; no added pin, MI 798.",
      "v23.1.164: Alger Bay Furnace s55 official Rustic classification, campground guide GPS, 2026 fees/season and no-restroom warning; MI 798 unchanged.",
      "v23.1.163: Burt Township Woodland Park existing s1021 corrected to current official 167-site all-reservation, late-season phone-only policies; Michigan 798 remains unchanged, Alger OPEN.",
      "v23.1.162: Corrects existing Onota Tyoga s917 Local/Modern to first-party four-site Rustic, verified township/DNR source; one nonmodern Rock River Canyon camping-geometry lead retained; Michigan 798 active unchanged.",
      "v23.1.161: Alger Au Train/Munising +2 active (Superior Times Resort Modern and Fort Superior 39-site Rustic), existing Wetmore KOA corrected Private→Modern, Wandering Wheels reclassified as historical KOA alias in rejected; Michigan 798, county OPEN.",
      "v23.1.160: Alger west Munising Bay Lake Superior Beachfront disputed boondocking s519 retired following 3 independent no-camping sign observations and Forest Order #R910-16-10; exact old pin rejected, adjacent potential lawful area retained as lead; MI 796.",
      "v23.1.159: Alger Christmas operator Pictured Rocks RV Park & Campground +1 Modern at first-party GPS; Otter Lake s671 Local→Modern with current first-party service/source; promoted prior lead retired; Michigan 797, Alger OPEN.",
      "v23.1.158: Alger Council Lake duplicate s214 retired into rejection/alias memory; s1077 official four-site Rustic location/source clarified; MI 796 active; Alger remains OPEN.",
      "v23.1.157: Alger Hiawatha west official Pete's Lake and Widewaters local-to-Rustic corrections and Island Lake source/fee/GPS cleanup; MI still 797, Alger OPEN.",
      "v23.1.156: Alger Hovey Lake duplicate s411 retired; official rustic Hovey Lake Campsites s412 source, water, access and description corrected; Michigan 797 active.",
      "v23.1.155: Pictured Rocks official Grand Sable Lake boat-in-only one-site campground added as approximate NPS-sourced guide point, NPS 2026 planner and Recreation.gov permit. MI 798 active, pending 5; Alger OPEN.",
      "v23.1.154: Alger Grand Island official Little Dune 2 +1 Boat / Backpack promoted from pending (MI 797); nine original access/services corrections; six named official coordinate rescue leads, pending 5, county OPEN.",
      "v23.1.153: Alger Grand Island Juniper Flats independent USFS/Recreation.gov group campsite, distinct from Murray Bay; +1 Boat / Backpack. Michigan 796 active, 6 raw pending, 0 counties closed.",
      "v23.1.152: Alger Grand Island exact official Channel Marker and Hardwood hike/boat-in campsites promoted from pending; Michigan active 795, raw pending 6; 0 counties complete.",
      "v23.1.151: Newaygo Norwich/Hungerford six-site bookable private camping operation verified on Hipcamp but precise site mapping intentionally withheld; one well-sourced lead added, no fake active/pending point; Michigan active stays 793.",
      "v23.1.150: Adds one operator-verified current Martiny Lakes Hide-Away (former Shooltz Landing) private campground at named operator-linked business POI in Mecosta Martiny Chain; Michigan active 793; no duplicate Aliases/pending moves; both current counties OPEN.",
      "v23.1.149: Adds Muskegon River Campground, Newaygo Bridgeton/Grant, as source-backed Modern with 24 nightly water/electric sites, bathhouse/showers, approximate campground guide GPS; 792 Michigan active, 8 pending, counties OPEN.",
      "v23.1.148: User-selected Michigan U.P. queue, verified 3-independent-source Community Reported policy, retired ten already-active pending aliases; 791 active unchanged, raw pending 8, no county closures.",
      "v23.1.147: Mecosta Speed’s Campground and Holiday Terrace county inventory lead/licensing evidence updated; no active or pending additions, 791 Michigan active sites, 18 pending; EGLE 2026-10-21 live license dashboard access blocked at county filter.",
      "v23.1.146: Sarns Family Resort Mecosta existing named business mapped in Needs Verification only; MLS reports ~100 sites all rented seasonally; public nightly access unverified. Current map MI active remains 791; 0/83 counties closed.",
      "v23.1.145: Au Train Lake USFS-developed seasonal rustic campground promoted from pending-mi-001 using exact published Forest Service campground coordinates and current Recreation.gov inventory. Site closed seasonally in October, not legal boondocking. MI 791 active; Alger not county-closed.",
      "v23.1.144: Newaygo State Park Oak and Poplar original MI.js records corrected using current Michigan DNR operator/amenity/rate proof; generic resolved lead retired; MI count remains 790, no county closed.",
      "v23.1.143: Two Mecosta named campground POIs verified: Youngs Lake from 2026 county official visitor-camping inventory, New Tubbs private resort from direct 2026 operator public booking. Two leads retired; MI 790 active, 0 of 83 counties closed.",
      "v23.1.142: Adds Grays Riverside Campground, Mecosta, with operator booking and named Google POI; five named leads and Canadian Lakes nonpublic rejected, 788 Michigan active; 0 of 83 counties closed.",
      "v23.1.141: Verified Newaygo Lonesome Lake Campground published transient overnight offer and campground-specific Google Maps named POI coordinate; historic coordinate-blocked lead promoted. MI runtime 787, no county completed.",
      "v23.1.140: One additional Newaygo commercial campsite grounds at Dragon Adventures Base Camp 6782 E 16th St, White Cloud; operator verifies electric/rustic/van overnight sites, named Apple Maps POI marks correct campground address rather than separate store. Michigan runtime 786; 0/83 county audits closed.",
      "v23.1.139: Imports Sportsman Park Campground and Leisure Time RV Park from existing Newaygo leads using current campground operator/association proof and named Apple Maps facility coordinates. MI 785, 0/83 counties closed.",
      "v23.1.138: Newaygo Bitely source policy audit rejects Pettibone Lake County Park former camping due to controlling no-camping day-use plan despite stale hazard inventory; Lonesome Lake remains operator-proven but coordinate-blocked. 783 Michigan sites; 0/83 counties closed.",
      "v23.1.137: Two distinct Croton Drive Newaygo private campgrounds added from first-party current overnight proof plus named Apple Maps RV Park/Campground point coordinates; 2 leads retired, 783 Michigan runtime; no county fully closed.",
      "v23.1.136: Newaygo County Pickerel Lakeside private campground imported using current operator overnight proof and OSM named campground-area point; existing Croton Township electric-service campground corrected Rustic to Modern in original MI.js. 781 Michigan runtime; 0/83 counties closed.",
      "v23.1.135: Official Recreation.gov facility API proves separate northern Hungerford Equestrian Group Campsite at 43.7166667,-85.6244444; one Rustic site added, misplaced old alias remains retired and coordinate-rescue lead closed. Michigan 780. Counties OPEN.",
      "v23.1.134: Eight operator-backed Mecosta/Newaygo private campgrounds integrated, six old leads and Adventure Bound pending promoted, 13 county inventory exceptions held. 0/83 counties closed.",
      "v23.1.133: Critical MI2.js scope fix restores all preexisting later MI2 additions and corrections to runtime; five v23.1.132 USFS candidates were already active in v23.1.115 first IIFE and duplicate definitions removed. Bluegill private campground is the one genuine new import. Existing Hungerford Group Horse Camp reused unrelated main horse camp GPS; removed misplaced active pin and tracked group geometry in leads. Actual Michigan runtime total restored to 771; pending promotions valid, counties remain OPEN.",
      "v23.1.132: 6 net verified Michigan campground additions: 5 officially located USFS Newaygo rustic campgrounds (Twinwood, Shelley, Brush, Indian, Hungerford Horse Camp) and 1 operator-GPS Mecosta Bluegill Lake private campground; 2 official USFS pending sites promoted and removed from Needs Verification; Hungerford group distinct coordinate mismatch held in leads; both counties remain OPEN.",
      "v23.1.131: Resolved three River Park identities: corrected s777 Grayling River Ranch in place with coordinate preserved; added 58-site City of Menominee modern River Park; clarified 4-site rustic Wallace county park lead pending campground coordinate.",
      "v23.1.130: Official 2026 campground proof reconciled in Michigan leads for Cedarville Fox Park (old no-camping rejection rescinded), Deerfield hike/boat-in, Menominee River Park misplaced legacy s777, Kleinke, and Shakey Lakes; no unverified map pins added.",
      "v23.1.129: Nine Michigan DNR GIS and current park-page campground components added (Highland 2, Ortonville 1, Algonac 3, Brighton 1, Waterloo 1, Bay City 1); Algonac broad legacy park marker changed to Info/Reference without changing coordinates.",
      "v23.1.128: 12 newly verified Michigan campgrounds from official DNR GIS and county/operator pages; Newaygo Oak and Poplar corrected to rustic. Needs Verification data source connected with active deduplication.",
      "v23.1.127: Removes permanently closed Forest Lake s305, adds 35 official NPS Isle Royale Boat/Backpack camps, 10 MI DNR rustic facilities, 10 USFS rustic facilities, and Wayne County Fairgrounds RV park with disclosed address/map-supported coordinate; Michigan total +55.",
      "v23.1.94: Integrated partial lead address/coordinate rescue worker returns (Workers 1,2,3,4,6,7,8,9). Worker 5 and 10 returns are not included yet.",
      "v23.1.96: Integrates remaining lead rescue worker returns and correction-risk cleanup for MI; uses worker-return source trails, no fake coordinate upgrade.",
      "v23.1.109: Removes the displaced eastern Muskallonge Lake State Park Campground duplicate, retains Tod-confirmed western s628 as Modern, corrects the produced MI runtime count to 543, and records Fox River Pathway geometry rescue in data/leads.js.",
      "v23.1.112: Eastern U.P. reconciliation adds Newberry and Kritters campgrounds, merges the remaining Two Hearted mouth duplicate, applies audited campground-layer/name corrections, preserves Tank Lake, and corrects Silver Lake access layers from Tod firsthand knowledge.",
      "v23.1.114: Eastern U.P. closeout adds the three exact official Tahquamenon backcountry sites, corrects Pretty Lake/Fox River/East Branch Fox River coordinates, separates Rivermouth Modern from Rivermouth Rustic/Pines, suppresses the now-redundant Tahquamenon broad backcountry outline, and upgrades unresolved geometry/component leads without fake points.",
      "v23.1.115: Statewide Michigan Bulldog integration adds 61 source-backed camping records, removes 24 proven duplicate/proxy/restricted/non-camping rows, applies 59 high-confidence coordinate/layer/name/owner/status corrections, and retains all unresolved worker targets in leads/rejected ledgers.",
      "v23.1.125: Adds four western U.P. Community Reported boondocking records: Crowned Creek on South Boundary Road, Ontonagon River Dispersed, Lake Perrault Dispersed Camping, and FR 360 Boondocking near Marenisco. The first three use a camping-app listing plus firsthand overnight evidence; FR 360 was explicitly approved by Tod after Google Maps review."
    ]
  },
  "MN": {
    "code": "MN",
    "name": "Minnesota",
    "file": "data/states/MN.js",
    "count": 415,
    "files": [
      "data/states/MN.js",
      "data/supplements/mn-finish-gap-cleanup-v23.1.57.js",
      "data/supplements/mn-western-closeout-v23.1.58.js",
      "data/supplements/mn-bulldog-missed-campgrounds-v23.1.60.js",
      "data/supplements/mn-worker23-super-audit-v23.1.61.js",
      "data/supplements/mn-final-closeout-v23.1.122.js"
    ],
    "dynamicSources": [
      "v23.1.45: Minnesota runtime data consolidated into data/states/MN.js. Active Minnesota supplement data from v23.1.15 and v23.1.43, plus the 59 accepted v23.1.44 Minnesota large-add records, are now integrated into the owning state file. No Minnesota supplement files were required for runtime loading after that cleanup. Final Minnesota count was 148.",
      "v23.1.57: Minnesota geography-finish cleanup applies Workers 1–6 returns. Adds 12 clean official map-derived Metro/Southeast active campground/camping-system records; corrects Blue Mounds main campground, Lake Shetek Prairie Campground, Rice Creek, Riverway, and Jay Cooke legacy layer/QA rows; converts most western/southwest candidates without honest coordinates into durable leads instead of fake active pins.",
      "v23.1.58: Minnesota western closeout adds 30 supervisor-tightened active records from Worker 3, 5, and 6 returns.",
      "v23.1.60: Minnesota Bulldog missed-campground rescue adds 116 active records from 8 geography-locked Bulldog worker returns plus supervisor/user coordinate rescue. Uses the Bulldog address/map-coordinate standard and does not add fake centroids. Remaining unresolved rows remain in the worker-return backlog for later lead/rejected ledger integration.",
      "v23.1.61: Minnesota Worker 2/3 supervisor audit adds 16 additional active records after personal coordinate/source rescue from Bulldog Worker 2 and Worker 3 returns. Promotes source-proven state park, municipal, and private campground rows that were previously over-held as leads.",
      "v23.1.121: Minnesota social/public-app Supervisor Bulldog reconciliation adds 11 active records across Boondocking / Dispersed and Rustic / Primitive, enriches Rum River, removes two proven duplicate campground rows, retires three resolved leads, adds focused geometry/status leads, and records new rejection guardrails. Runtime count becomes 330.",
      "v23.1.122: Minnesota final five-worker closeout adds 85 active records: 33 Boondocking / Dispersed, 46 Boat / Backpack, 4 Rustic / Primitive, and 2 Modern Campgrounds. It enriches six existing community/official records, completes the current 22-map Chippewa dispersed/backcountry extraction, adds all ten current Itasca County signed dispersed sites, reconciles correct-layer official systems, repairs and consolidates the Minnesota lead ledger, and enlarges campsite icons by 50% at zoom 6 and closer. Runtime count becomes 415."
    ]
  },
  "MO": {
    "code": "MO",
    "name": "Missouri",
    "file": "data/states/MO.js",
    "count": 41,
    "files": [
      "data/states/MO.js",
      "data/supplements/sd-nd-mo-weakstate-rescue-v23.1.70.js",
      "data/supplements/mo-ky-oh-mt-coordinate-component-rescue-v23.1.73.js"
    ],
    "dynamicSources": [
      "v23.1.70: SD/ND/MO weak-state rescue first wave adds accepted source-backed campground and float-camp rows, preserves coordinate-blocked USACE/MDC/state-park/private/component opportunities as leads, and adds reject-memory guardrails for no-camping/day-use/proxy traps.",
      "v23.1.73: MO/KY/OH/MT coordinate/component rescue promotes safe Recreation.gov/USACE/KDFWR/ODNR/FWP/LBL-backed coordinates and area markers; coordinate-blocked GIS/RIDB/MDC/LBL/CMR/Fort Peck components remain in data/leads.js with no fake pins."
    ],
    "notes": [
      "v23.1.94: Integrated partial lead address/coordinate rescue worker returns (Workers 1,2,3,4,6,7,8,9). Worker 5 and 10 returns are not included yet."
    ]
  },
  "MS": {
    "code": "MS",
    "name": "Mississippi",
    "file": "data/states/MS.js",
    "count": 4,
    "files": [
      "data/states/MS.js",
      "data/supplements/modern-audit-cleanup-v23.1.21.js"
    ],
    "dynamicSources": [
      "v23.1.21: Modern criteria audit cleanup supplement applied; moves proven non-Modern rows out of Modern and sends unproven rows to Needs Verification."
    ]
  },
  "MT": {
    "code": "MT",
    "name": "Montana",
    "file": "data/states/MT.js",
    "count": 230,
    "files": [
      "data/states/MT.js",
      "data/supplements/modern-audit-cleanup-v23.1.21.js",
      "data/supplements/mt-exact-build-batch1-v23.1.28.js",
      "data/supplements/mt-delta-exact-batch2-v23.1.35.js",
      "data/supplements/mt-historical-backfill-active-areas-v23.1.54.js",
      "data/supplements/mt-oh-ky-weakstate-rescue-v23.1.71.js",
      "data/supplements/mo-ky-oh-mt-coordinate-component-rescue-v23.1.73.js"
    ],
    "dynamicSources": [
      "v23.1.21: Modern criteria audit cleanup supplement applied; moves proven non-Modern rows out of Modern and sends unproven rows to Needs Verification.",
      "v23.1.28: Montana exact official-source build batch 1 adds 70 high-confidence campground/site records from the six-worker Montana proof pass; broad area/rule candidates and blocked extraction leads held for follow-up extraction passes.",
      "v23.1.35: Montana delta exact official-source batch 2 adds 95 records from worker proof/QA returns: 41 Rustic / Primitive and 54 Boat / Backpack. Smith River boat camps use official Montana FWP field-GPS coordinates; blocked Fort Peck/USACE, broad area/rule, and coordinate-lacking leads remain held out.",
      "v23.1.54: Historical leads/rejected backfill active checkpoint adds 9 Montana records via supplement: James Kipp Campground, Downstream Campground, West End Tent and Trailer Campground, and 6 approximate official Area/rule markers for Upper Missouri River Breaks, CMR NWR, UL Bend Wilderness, Chalk Buttes, Long Pines, and Ekalaka Hills. Area/rule markers are not exact campsites or legal boundaries.",
      "v23.1.71: MT/OH/KY weak-state rescue first wave adds accepted source-backed campground/camping-area rows and preserves coordinate-blocked USACE/ODNR/LBL/KDFWR/DBNF/private/operator/component opportunities as leads, not fake dots.",
      "v23.1.73: MO/KY/OH/MT coordinate/component rescue promotes safe Recreation.gov/USACE/KDFWR/ODNR/FWP/LBL-backed coordinates and area markers; coordinate-blocked GIS/RIDB/MDC/LBL/CMR/Fort Peck components remain in data/leads.js with no fake pins."
    ],
    "notes": [
      "v23.1.79: Adds Four Corners Dispersed Camping as Community Reported Boondocking from Worker 5 public-facing app/social mining; coordinate remains same-spot/tight-cluster, not exact pad.",
      "v23.1.82: Adds Worker 5 Round 2 Community Reported Boondocking candidate for Copper City BLM; Four Corners from v23.1.79 remains de-duped.",
      "v23.1.83: Adds Homestake Pass dispersed camping as Community Reported Boondocking from Worker 5 Round 3; adds Homestake Lake day-use/no-overnight rejected guardrail and preserves remaining public-land sanity checks in data/leads.js.",
      "v23.1.96: Integrates remaining lead rescue worker returns and correction-risk cleanup for MT; uses worker-return source trails, no fake coordinate upgrade."
    ]
  },
  "ND": {
    "code": "ND",
    "name": "North Dakota",
    "file": "data/states/ND.js",
    "count": 53,
    "files": [
      "data/states/ND.js",
      "data/supplements/sd-nd-mo-weakstate-rescue-v23.1.70.js"
    ],
    "dynamicSources": [
      "v23.1.53: North Dakota final first-pass cleanup adds 24 records directly into data/states/ND.js: 13 official/operator campground or recreation-area records, 3 community-supported boondocking records, and 8 approximate Area/rule pins for national grasslands, NDGF WMA regions, and the Sheyenne River Water Trail corridor. Adds data/leads.js and data/rejected.js as project-memory files; no ND supplement file is created.",
      "v23.1.52: North Dakota first expansion cleanup folds 25 accepted supervisor-reconciled official/operator records directly into data/states/ND.js, updates Lindenwood to a source-backed Modern Campgrounds row, moves the broad Theodore Roosevelt NP legacy row to Info / Reference, and moves vague Campsite #2 to Needs Verification. No ND supplement file is created.",
      "v23.1.70: SD/ND/MO weak-state rescue first wave adds accepted official/operator campground and float-camp rows, preserves coordinate-blocked USACE/MDC/state-park/private/component opportunities as leads, and adds reject-memory guardrails for no-camping/day-use/proxy traps."
    ],
    "notes": [
      "v23.1.94: Integrated partial lead address/coordinate rescue worker returns (Workers 1,2,3,4,6,7,8,9). Worker 5 and 10 returns are not included yet."
    ]
  },
  "NE": {
    "code": "NE",
    "name": "Nebraska",
    "file": "data/states/NE.js",
    "count": 30,
    "files": [
      "data/states/NE.js",
      "data/supplements/modern-audit-cleanup-v23.1.21.js",
      "data/supplements/in-ne-public-discovery-first-pass-v23.1.68.js",
      "data/supplements/in-ne-coordinate-rescue-closeout-v23.1.69.js"
    ],
    "dynamicSources": [
      "v23.1.21: Modern criteria audit cleanup supplement applied; moves proven non-Modern rows out of Modern and sends unproven rows to Needs Verification.",
      "v23.1.68: IN/NE revised public-discovery first pass adds 25 active records/corrections for Nebraska; coordinate-blocked discovered opportunities are preserved in data/leads.js for address/map/GIS/reservation rescue. Workers used public-discovery coverage controls and non-modern priority.",
      "v23.1.69: IN/NE coordinate-rescue closeout integrates accepted Nebraska NGPC/NRD/USACE/city/private rows and source/layer corrections; coordinate-blocked components, MVUM/WMA geometry, and unstable coordinates remain in data/leads.js."
    ],
    "notes": [
      "v23.1.94: Integrated partial lead address/coordinate rescue worker returns (Workers 1,2,3,4,6,7,8,9). Worker 5 and 10 returns are not included yet."
    ]
  },
  "NH": {
    "code": "NH",
    "name": "New Hampshire",
    "file": "data/states/NH.js",
    "count": 1
  },
  "OH": {
    "code": "OH",
    "name": "Ohio",
    "file": "data/states/OH.js",
    "count": 8,
    "files": [
      "data/states/OH.js",
      "data/supplements/oh-bulldog-first-pass-v23.1.65.js",
      "data/supplements/oh-il-next-closeout-v23.1.66.js",
      "data/supplements/mt-oh-ky-weakstate-rescue-v23.1.71.js",
      "data/supplements/mo-ky-oh-mt-coordinate-component-rescue-v23.1.73.js"
    ],
    "dynamicSources": [
      "v23.1.65: Ohio Bulldog first-pass build adds 49 active records from Workers 1–4 and appends durable Ohio leads/rejects. Lead-heavy ODNR/state-park/component rows remain held for official map/GIS/reservation coordinate rescue instead of fake pins.",
      "v23.1.66: OH/IL next-round closeout adds 41 net active records/camping-area markers and applies source-backed corrections where needed. Non-modern/component rows without honest coordinates remain in data/leads.js for GIS/official map extraction.",
      "v23.1.71: MT/OH/KY weak-state rescue first wave adds accepted source-backed campground/camping-area rows and preserves coordinate-blocked USACE/ODNR/LBL/KDFWR/DBNF/private/operator/component opportunities as leads, not fake dots.",
      "v23.1.73: MO/KY/OH/MT coordinate/component rescue promotes safe Recreation.gov/USACE/KDFWR/ODNR/FWP/LBL-backed coordinates and area markers; coordinate-blocked GIS/RIDB/MDC/LBL/CMR/Fort Peck components remain in data/leads.js with no fake pins."
    ],
    "notes": [
      "v23.1.94: Integrated partial lead address/coordinate rescue worker returns (Workers 1,2,3,4,6,7,8,9). Worker 5 and 10 returns are not included yet."
    ]
  },
  "PA": {
    "code": "PA",
    "name": "Pennsylvania",
    "file": "data/states/PA.js",
    "count": 110,
    "files": [
      "data/states/PA.js",
      "data/supplements/pa-area-closeout-v23.1.64.js"
    ],
    "dynamicSources": [
      "v23.1.62: Pennsylvania Bulldog first-pass build adds 108 active records from Workers 4–8 and appends durable PA leads/rejects from the worker ledger.",
      "v23.1.64: Pennsylvania area-closeout adds 31 active campground/area records from water/backpack, state-park component, and private/county/operator rescue; preserves DCNR state-forest ArcGIS extraction as leads, not fake forest centroids."
    ],
    "notes": [
      "v23.1.94: Integrated partial lead address/coordinate rescue worker returns (Workers 1,2,3,4,6,7,8,9). Worker 5 and 10 returns are not included yet."
    ]
  },
  "SD": {
    "code": "SD",
    "name": "South Dakota",
    "file": "data/states/SD.js",
    "count": 125,
    "files": [
      "data/states/SD.js",
      "data/supplements/sd-nd-mo-weakstate-rescue-v23.1.70.js"
    ],
    "dynamicSources": [
      "v23.1.50: South Dakota expansion cleanup folds the active SD modern-audit effect into data/states/SD.js, removes the vague Dude Ranch stop-over row already removed at runtime by v23.1.21, updates three legacy rows with official proof, and adds 84 official-source / official-map-derived South Dakota records directly to the owning state file. No SD supplement file is required for runtime loading after this build.",
      "v23.1.51: South Dakota final deeper-dig merge adds 11 more official/operator/MVUM-supported records directly to data/states/SD.js: 4 Boondocking / Dispersed area markers, 1 Rustic primitive shoreline cluster, and 6 municipal/public campground records. Count increases from 91 to 102. No new supplement file is created.",
      "v23.1.70: SD/ND/MO weak-state rescue first wave adds accepted official/operator campground and float-camp rows, preserves coordinate-blocked USACE/MDC/state-park/private/component opportunities as leads, and adds reject-memory guardrails for no-camping/day-use/proxy traps."
    ],
    "notes": [
      "v23.1.94: Integrated partial lead address/coordinate rescue worker returns (Workers 1,2,3,4,6,7,8,9). Worker 5 and 10 returns are not included yet."
    ]
  },
  "TN": {
    "code": "TN",
    "name": "Tennessee",
    "file": "data/states/TN.js",
    "count": 20,
    "files": [
      "data/states/TN.js",
      "data/supplements/ar-tn-weakstate-rescue-v23.1.74.js",
      "data/supplements/ar-tn-cleanup-coordinate-rescue-v23.1.75.js"
    ],
    "dynamicSources": [
      "v23.1.74: Arkansas/Tennessee weak-state rescue adds source-backed Buffalo/Ozark/Ouachita/USACE/USFS/NPS/TWRA campground and camping-area records; coordinate-blocked LBL/TVA/USACE/state-park/WMA/refuge systems remain in data/leads.js/data/rejected.js; UI cleanup removes public layer counts and fixes one-line state checkbox rows.",
      "v23.1.75: AR/TN cleanup coordinate-rescue adds exact-coordinate USACE/USFS/NPS/TRGT campground and primitive-site records; applies Erbie and Tennessee layer/model corrections; blocked GIS/RIDB/MVUM/state-park/refuge/private targets remain in data/leads.js/data/rejected.js instead of fake dots."
    ],
    "notes": [
      "v23.1.94: Integrated partial lead address/coordinate rescue worker returns (Workers 1,2,3,4,6,7,8,9). Worker 5 and 10 returns are not included yet."
    ]
  },
  "TX": {
    "code": "TX",
    "name": "Texas",
    "file": "data/states/TX.js",
    "count": 1
  },
  "UT": {
    "code": "UT",
    "name": "Utah",
    "file": "data/states/UT.js",
    "count": 5,
    "files": [
      "data/states/UT.js",
      "data/supplements/modern-audit-cleanup-v23.1.21.js"
    ],
    "dynamicSources": [
      "v23.1.21: Modern criteria audit cleanup supplement applied; moves proven non-Modern rows out of Modern and sends unproven rows to Needs Verification."
    ]
  },
  "VT": {
    "code": "VT",
    "name": "Vermont",
    "file": "data/states/VT.js",
    "count": 580,
    "files": [
      "data/states/VT.js",
      "data/supplements/vt-public-camping-v23.1.513.js",
      "data/supplements/vt-community-boondocking-v23.1.514.js",
      "data/supplements/vt-campgrounds-paddlers-v23.1.515.js",
      "data/supplements/vt-trail-shelters-v23.1.516.js",
      "data/supplements/vt-county-campgrounds-wma-v23.1.517.js",
      "data/supplements/vt-nfct-paddlers-v23.1.518.js",
      "data/supplements/vt-community-fr273-fr83-v23.1.519.js",
      "data/supplements/vt-traveler-rest-v23.1.520.js",
      "data/supplements/vt-fairground-camping-v23.1.521.js",
      "data/supplements/vt-merck-forest-v23.1.522.js",
      "data/supplements/vt-winhall-eden-v23.1.523.js",
      "data/supplements/vt-jay-arlington-v23.1.524.js",
      "data/supplements/vt-central-north-shelters-v23.1.525.js",
      "data/supplements/vt-northern-long-trail-v23.1.526.js",
      "data/supplements/vt-state-lean-tos-v23.1.527.js",
      "data/supplements/vt-randolph-town-forests-v23.1.528.js",
      "data/supplements/vt-calais-farm-camping-v23.1.529.js",
      "data/supplements/vt-trailside-private-v23.1.530.js",
      "data/supplements/vt-pinnacle-indian-brook-v23.1.531.js",
      "data/supplements/vt-shrine-hogback-v23.1.532.js",
      "data/supplements/vt-tunbridge-royalton-v23.1.533.js",
      "data/supplements/vt-romance-header-v23.1.534.js",
      "data/supplements/vt-danby-corridor-v23.1.535.js",
      "data/supplements/vt-otter-creek-v23.1.536.js",
      "data/supplements/vt-three-commercial-v23.1.537.js",
      "data/supplements/vt-three-campgrounds-v23.1.538.js",
      "data/supplements/vt-event-camps-v23.1.539.js",
      "data/supplements/vt-basin-om-events-v23.1.540.js",
      "data/supplements/vt-goshen-brook-v23.1.541.js",
      "data/supplements/vt-wilderness-area-guides-v23.1.542.js",
      "data/supplements/vt-richford-paddler-v23.1.543.js",
      "data/supplements/vt-thornhill-farm-v23.1.544.js",
      "data/supplements/vt-branch-pond-fr70-v23.1.545.js",
      "data/supplements/vt-moosalamoo-nra-v23.1.546.js",
      "data/supplements/vt-living-tree-v23.1.547.js",
      "data/supplements/vt-path-of-life-v23.1.548.js",
      "data/supplements/vt-farm-camping-v23.1.549.js",
      "data/supplements/vt-designated-wma-camps-v23.1.550.js",
      "data/supplements/vt-extra-camps-v23.1.551.js",
      "data/supplements/vt-monastery-camping-v23.1.552.js",
      "data/supplements/vt-farm-shelter-event-camps-v23.1.553.js",
      "data/supplements/vt-event-camps-v23.1.554.js",
      "data/supplements/vt-family-group-camps-v23.1.555.js",
      "data/supplements/vt-group-rental-camps-v23.1.556.js",
      "data/supplements/vt-conditional-camps-v23.1.557.js",
      "data/supplements/vt-laurelin-camping-v23.1.558.js",
      "data/supplements/vt-roaring-brook-private-v23.1.559.js",
      "data/supplements/vt-private-camp-batch-v23.1.560.js",
      "data/supplements/vt-rustic-private-v23.1.561.js",
      "data/supplements/vt-reservable-conditional-v23.1.562.js",
      "data/supplements/vt-tent-camping-v23.1.563.js",
      "data/supplements/vt-conditional-primitive-v23.1.564.js",
      "data/supplements/vt-remote-ponds-v23.1.565.js",
      "data/supplements/vt-trail-group-camping-v23.1.566.js",
      "data/supplements/vt-rustic-tent-yurt-v23.1.567.js",
      "data/supplements/vt-retreat-shelters-v23.1.568.js",
      "data/supplements/vt-group-tent-camps-v23.1.569.js",
      "data/supplements/vt-program-camping-v23.1.570.js",
      "data/supplements/vt-shelter-group-venues-v23.1.571.js",
      "data/supplements/vt-pierce-mills-bookable-camping-v23.1.572.js",
      "data/supplements/vt-babcock-retreat-v23.1.573.js"
    ],
    "notes": [
      "v23.1.512: initial statewide public camping batch. Official ANR park and remote-site GIS, FPR primitive areas, USFS dispersed corridors, conditional WMA camping. No routing to campsite references.",
      "v23.1.513: 49 additional WMA, FPR, developed USFS, remote and trail shelter listings.",
      "v23.1.514: three existing corridors gain independent community reports; add Camp Kelly FR74.",
      "v23.1.515: 53 additional municipal/private, paddler and conditional designated WMA camping listings.",
      "v23.1.516: 46 current hike-in shelters and designated tenting references.",
      "v23.1.517: 37 paid private campground references, six conditional WMA area guides.",
      "v23.1.518: 19 Northern Forest Canoe Trail, Lake Champlain and Lamoille paddling or camping references.",
      "v23.1.519: two community-documented dispersed camping areas with federal ownership and seasonal road checks.",
      "v23.1.520: 37 official open VTrans traveler stops; no overnight camping authorization.",
      "v23.1.521: two paid fairground campgrounds plus four explicitly authorized, conditional resorts camping facilities.",
      "v23.1.522: Merck Forest permit-based dispersed hiking camping and three distinct lean-to/tent facilities, georeferenced operator map.",
      "v23.1.523: add two established federal and municipal developed campgrounds, including 2027 Eden rates.",
      "v23.1.524: two privately operated commercial campgrounds with municipal or current-year corroboration.",
      "v23.1.525: nine additional named Long Trail shelters and tenting facilities, stewardship and FPR GIS crosscheck.",
      "v23.1.526: four northern Long Trail shelters with named OSM structures and current itinerary corroboration.",
      "v23.1.527: four additional state hike-in lean-to facilities and refine Amity Pond shelter to named facility point.",
      "v23.1.528: four municipal overnight camping areas under Randolph Town Forest Policy plus Tucker Mountain permit-only area under June 2026 ordinance; nonrouting references.",
      "v23.1.529: resident-sponsored Curtis Pond Island camping and two advertised private farm campgrounds.",
      "v23.1.530: four operator-advertised private camping options near cycling trails; nonrouting campground references.",
      "v23.1.531: Pinnacle Meadow primitive area and Indian Brook municipal tent platforms; corrected four mismatched operator-rule links from .530.",
      "v23.1.532: seasonal reserved shrine RV camping and community-supported private Hogback overnight vehicle parking; no directions to conflicting marker.",
      "v23.1.533: two private White River camping properties, one with 2027 event camping confirmed; ordinary access conditional.",
      "v23.1.534: add Romance Header FR224 forest camping area reference; no verified vehicle access.",
      "v23.1.535: add Forest Road 10 corridor reference with official dispersed camping evidence.",
      "v23.1.536: add Otter Creek Campground with 2026 state water monitoring and address corroboration.",
      "v23.1.537: three commercial campgrounds corroborated by state water records and operator or chamber listings.",
      "v23.1.538: three further private campgrounds verified by operator and active state water records.",
      "v23.1.539: event camping at Thunder Road and Tunbridge Fairgrounds; dates and booking conditional.",
      "v23.1.540: conditional camping at Basin Bluegrass Festival and the West Mountain Inn retreat.",
      "v23.1.541: official Brooks Road FR67 camping area with approximate MVUM road-end reference and seasonal access warning.",
      "v23.1.542: seven federal wilderness primitive camping area guides, official boundaries; no routing, current restrictions apply. Joseph Battell held for partial closure verification.",
      "v23.1.543: NFCT published permission for Richford Ledges paddler camping with registration; nonrouting portage-area reference.",
      "v23.1.544: Thornhill Farm paid, reservation-based camping; operator advertises via Hipcamp, nonrouting reference.",
      "v23.1.545: Branch Pond FR70 community-reported dispersed corridor, three independent overnight accounts and federal ownership/MVUM verified, nonrouting.",
      "v23.1.546: Moosalamoo NRA legal general-forest primitive camping area reference; no routing, posted restrictions.",
      "v23.1.547: Living Tree Alliance seasonal tent sites by inquiry; public operator address reference only.",
      "v23.1.548: Great River Outfitters Path of Life Sculpture Garden bookable tent camping; no driving within garden, nonrouting.",
      "v23.1.549: six distinct operator-advertised paid farm/field camping references; nonrouting E911 addresses.",
      "v23.1.550: 14 designated Fish & Wildlife conditional camps, separate from area guides and five existing site duplicates; no general boondocking.",
      "v23.1.551: seven source-backed camping links including Bourn Pond, hold Arthur Davis north pending parcel confirmation.",
      "v23.1.552: adds monastery and historic village reservable tent/car camping at public institutional addresses, nonrouting.",
      "v23.1.553: 14 source-backed municipal, hike-in, commercial, farm, and event-only camping references, all nonrouting.",
      "v23.1.554: three event-specific campsite references, no general overnight camping or directions.",
      "v23.1.555: three operator-advertised paid family/group camps available by advance reservation; nonrouting.",
      "v23.1.556: two group-rental camping facilities and one reservable rustic tent camp, nonrouting public facility references.",
      "v23.1.557: adds two conditional operator-advertised guest/event camping references, nonrouting.",
      "v23.1.558: adds Laurelin low-cost tent camp and fourteen booking-only private camps, rounded public listing area references, nonrouting.",
      "v23.1.559: adds land trust free paddle campsite and nine reservable private camps, nonrouting.",
      "v23.1.560: thirteen reservable private camping business listings, rounded area references, nonrouting.",
      "v23.1.561: seventeen reservable private, rustic shelter and group camping references; nonrouting.",
      "v23.1.562: eight reservable private and clearly conditional guest camping references, nonrouting.",
      "v23.1.563: one rustic walk-in and two furnished-tent camping providers, nonrouting.",
      "v23.1.564: ten additional primitive, furnished tent, group and event camping references, nonrouting.",
      "v23.1.565: two state-reserved remote pond camping areas and one rustic private camp; clarify Steam Mill Brook Flagg Pond parcel exclusion.",
      "v23.1.566: conditional free trailhead camping and a group rental camping facility; nonrouting.",
      "v23.1.567: additional primitive, furnished tent, and hike-in yurt providers; nonrouting.",
      "v23.1.568: three rustic shelter, campus and conditional retreat camping areas; nonrouting.",
      "v23.1.569: five group, programmed and furnished-tent camping options; nonrouting.",
      "v23.1.570: conditional free soaring pilot camping, Wright’s Mountain free walk-in shelter and existing FR207 corridor source refinement.",
      "v23.1.571: free first-come public shelter and three conditional booked group/event camping venues.",
      "v23.1.572: free Pierce Mills paddle-in camping and two bookable private camping locations and three member-only Elks RV facilities.",
      "v23.1.573: documented Babcock primitive shelter and two booking-only camping locations."
    ]
  },
  "WI": {
    "code": "WI",
    "name": "Wisconsin",
    "file": "data/states/WI.js",
    "count": 641,
    "files": [
      "data/states/WI.js",
      "data/supplements/wi-mi-corridor-active-ui-v23.1.55.js",
      "data/supplements/wi-mi-closeout-cleanup-v23.1.56.js",
      "data/supplements/wi-northern-closeout-v23.1.123.js",
      "data/supplements/wi-seven-worker-reconciliation-v23.1.124.js",
      "data/supplements/wi-oconto-fanny-lake-v23.1.358.js",
      "data/supplements/wi-forest-himley-lake-v23.1.359.js",
      "data/supplements/wi-forest-robinson-lake-v23.1.360.js",
      "data/supplements/wi-forest-rat-river-bridge-v23.1.361.js",
      "data/supplements/wi-oconto-old32-mccaslin-v23.1.362.js",
      "data/supplements/wi-burnett-timberland-hills-v23.1.364.js",
      "data/supplements/wi-burnett-keizer-campsites-v23.1.365.js",
      "data/supplements/wi-vilas-buckatabon-creek-v23.1.366.js",
      "data/supplements/wi-iron-spider-lake-v23.1.367.js",
      "data/supplements/wi-tiffany-bottoms-permit-area-v23.1.368.js",
      "data/supplements/wi-washburn-sawmill-park-v23.1.369.js",
      "data/supplements/wi-langlade-antigo-heights-dca-v23.1.370.js",
      "data/supplements/wi-lincoln-underdown-dca-v23.1.371.js",
      "data/supplements/wi-douglas-rovers-lake-v23.1.372.js",
      "data/supplements/wi-florence-pine-popple-canoe-area-v23.1.373.js",
      "data/supplements/wi-chequamegon-nct-campsites-v23.1.374.js",
      "data/supplements/wi-chequamegon-nct-shelters-v23.1.375.js",
      "data/supplements/wi-clark-knobby-ridge-v23.1.376.js",
      "data/supplements/wi-price-smith-lake-canoe-v23.1.377.js",
      "data/supplements/wi-price-county-campgrounds-v23.1.378.js",
      "data/supplements/wi-flambeau-hervas-canoe-v23.1.379.js",
      "data/supplements/wi-flambeau-forks-canoe-v23.1.380.js",
      "data/supplements/wi-flambeau-elk-ridge-yurt-v23.1.381.js",
      "data/supplements/wi-eau-claire-forest-permit-v23.1.382.js",
      "data/supplements/wi-flambeau-cedar-rapids-v23.1.383.js",
      "data/supplements/wi-flambeau-bear-run-v23.1.384.js",
      "data/supplements/wi-flambeau-camp-41-v23.1.385.js",
      "data/supplements/wi-flambeau-wannigan-v23.1.386.js",
      "data/supplements/wi-burnett-forest-permit-v23.1.387.js",
      "data/supplements/wi-rusk-forest-permit-v23.1.388.js",
      "data/supplements/wi-florence-pine-flowage-v23.1.389.js",
      "data/supplements/wi-washburn-forest-permit-v23.1.390.js",
      "data/supplements/wi-woodboro-lakes-dispersed-v23.1.393.js",
      "data/supplements/wi-ackley-wildlife-seasonal-v23.1.394.js",
      "data/supplements/wi-bruce-village-park-v23.1.401.js",
      "data/supplements/wi-pepin-morsbach-area-v23.1.402.js",
      "data/supplements/wi-western-river-camping-v23.1.403.js",
      "data/supplements/wi-mississippi-refuge-area-v23.1.404.js",
      "data/supplements/wi-trempealeau-campgrounds-v23.1.405.js",
      "data/supplements/wi-monroe-walk-in-v23.1.407.js",
      "data/supplements/wi-jackson-clark-forest-guides-v23.1.408.js",
      "data/supplements/wi-meadow-valley-chippewa-guides-v23.1.409.js",
      "data/supplements/wi-juneau-forest-permit-v23.1.410.js",
      "data/supplements/wi-lincoln-forest-area-v23.1.411.js",
      "data/supplements/wi-oneida-county-camping-v23.1.412.js",
      "data/supplements/wi-langlade-forest-guide-v23.1.413.js",
      "data/supplements/wi-polk-forest-guide-v23.1.414.js",
      "data/supplements/wi-murphy-flowage-v23.1.415.js",
      "data/supplements/wi-barron-forest-guide-v23.1.416.js",
      "data/supplements/wi-narrow-gauge-horse-camp-v23.1.417.js",
      "data/supplements/wi-taylor-county-campgrounds-v23.1.418.js",
      "data/supplements/wi-taylor-east-lake-backpack-v23.1.419.js",
      "data/supplements/wi-taylor-wood-lake-backpack-v23.1.420.js",
      "data/supplements/wi-langlade-old-grave-v23.1.425.js",
      "data/supplements/wi-forest-east-butternut-access-v23.1.426.js",
      "data/supplements/wi-nicolet-primitive-fees-v23.1.427.js",
      "data/supplements/wi-governor-knowles-backpack-v23.1.428.js",
      "data/supplements/wi-old-veterans-lake-backpack-v23.1.429.js",
      "data/supplements/wi-lapham-peak-backpack-v23.1.430.js",
      "data/supplements/wi-pike-lake-backpack-v23.1.431.js",
      "data/supplements/wi-kettle-moraine-backpack-routing-v23.1.432.js",
      "data/supplements/wi-marinette-forest-permit-guide-v23.1.433.js",
      "data/supplements/wi-florence-oconto-forest-guides-v23.1.434.js",
      "data/supplements/wi-douglas-forest-permit-v23.1.435.js",
      "data/supplements/wi-chippewa-flowage-operator-closure-v23.1.436.js",
      "data/supplements/wi-bucks-lake-trailhead-access-v23.1.437.js",
      "data/supplements/wi-bucks-lake-dispersed-area-v23.1.438.js",
      "data/supplements/wi-barron-kirby-lake-primitive-v23.1.439.js",
      "data/supplements/wi-barron-kelly-kirby-rules-v23.1.440.js",
      "data/supplements/wi-florence-spread-eagle-barrens-v23.1.441.js",
      "data/supplements/wi-price-forest-permit-v23.1.442.js",
      "data/supplements/wi-sawyer-forest-permit-v23.1.443.js",
      "data/supplements/wi-langlade-moraine-outwash-dca-v23.1.444.js",
      "data/supplements/wi-langlade-jack-lake-outposts-v23.1.445.js",
      "data/supplements/wi-dane-ice-age-camping-v23.1.446.js",
      "data/supplements/wi-east-ice-age-dcas-v23.1.447.js",
      "data/supplements/wi-south-central-ice-age-dcas-v23.1.448.js",
      "data/supplements/wi-north-central-ice-age-dcas-v23.1.449.js",
      "data/supplements/wi-western-ice-age-dcas-v23.1.450.js",
      "data/supplements/wi-firth-lake-dca-guides-v23.1.451.js",
      "data/supplements/wi-forest-quartz-lake-v23.1.452.js",
      "data/supplements/wi-forest-scott-lake-v23.1.453.js",
      "data/supplements/wi-cnf-current-dispersed-order-v23.1.454.js",
      "data/supplements/wi-taylor-chippewa-trail-advisory-v23.1.455.js",
      "data/supplements/wi-oconto-perch-lake-v23.1.456.js",
      "data/supplements/wi-oconto-lincoln-lake-v23.1.457.js",
      "data/supplements/wi-hidden-lakes-road-guides-v23.1.458.js",
      "data/supplements/wi-bucks-lake-parking-boundary-v23.1.459.js",
      "data/supplements/wi-namekagon-riverway-rules-v23.1.460.js",
      "data/supplements/wi-st-croix-walk-in-camps-v23.1.461.js",
      "data/supplements/wi-burnt-bridge-approach-v23.1.462.js",
      "data/supplements/wi-norway-point-tent-camping-v23.1.463.js",
      "data/supplements/wi-blm-wisconsin-river-islands-v23.1.464.js",
      "data/supplements/wi-ogema-pioneer-v23.1.465.js",
      "data/supplements/wi-flambeau-forest-camping-rules-v23.1.466.js",
      "data/supplements/wi-price-big-falls-v23.1.468.js",
      "data/supplements/wi-hawk-island-canoe-guidance-v23.1.469.js",
      "data/supplements/wi-hillsboro-albert-field-v23.1.470.js",
      "data/supplements/wi-rib-lake-pine-island-v23.1.471.js",
      "data/supplements/wi-rib-lake-lakeview-park-v23.1.472.js",
      "data/supplements/wi-langlade-moccasin-horse-camping-v23.1.473.js",
      "data/supplements/wi-langlade-peters-marsh-v23.1.474.js",
      "data/supplements/wi-langlade-crocker-hills-v23.1.475.js",
      "data/supplements/wi-crawford-la-riviere-v23.1.476.js",
      "data/supplements/wi-kickapoo-municipal-camping-v23.1.477.js",
      "data/supplements/wi-banker-sugar-creek-v23.1.478.js",
      "data/supplements/wi-la-farge-medford-v23.1.479.js",
      "data/supplements/wi-richland-center-municipal-v23.1.480.js",
      "data/supplements/wi-great-river-municipal-v23.1.481.js",
      "data/supplements/wi-lacrosse-wonewoc-v23.1.482.js",
      "data/supplements/wi-juneau-county-parks-v23.1.483.js",
      "data/supplements/wi-elroy-campgrounds-v23.1.484.js",
      "data/supplements/wi-vernon-pietrek-parks-v23.1.485.js",
      "data/supplements/wi-pier-pine-view-v23.1.486.js",
      "data/supplements/wi-richland-fairgrounds-v23.1.487.js",
      "data/supplements/wi-lacrosse-fairgrounds-v23.1.488.js",
      "data/supplements/wi-langlade-fairview-v23.1.489.js",
      "data/supplements/wi-ledge-muscoda-campgrounds-v23.1.490.js",
      "data/supplements/wi-dodge-racine-campgrounds-v23.1.491.js",
      "data/supplements/wi-racine-sanders-campground-v23.1.492.js",
      "data/supplements/wi-bayfield-forest-area-v23.1.493.js",
      "data/supplements/wi-vilas-forest-seasonal-area-v23.1.494.js",
      "data/supplements/wi-horn-lake-area-v23.1.495.js",
      "data/supplements/wi-four-public-campgrounds-v23.1.496.js",
      "data/supplements/wi-three-dnr-campgrounds-v23.1.497.js",
      "data/supplements/wi-two-lake-michigan-parks-v23.1.498.js",
      "data/supplements/wi-peninsula-campgrounds-v23.1.499.js",
      "data/supplements/wi-kettle-moraine-campgrounds-v23.1.500.js",
      "data/supplements/wi-peninsula-group-campground-v23.1.501.js",
      "data/supplements/wi-iron-county-forest-area-v23.1.502.js",
      "data/supplements/wi-forest-county-forest-area-v23.1.503.js",
      "data/supplements/wi-vernon-county-forest-area-v23.1.504.js",
      "data/supplements/wi-ashland-county-forest-area-v23.1.505.js",
      "data/supplements/wi-jerry-lake-walk-in-v23.1.506.js",
      "data/supplements/wi-pine-line-walk-in-v23.1.507.js",
      "data/supplements/wi-chippewa-moraine-outposts-v23.1.508.js",
      "data/supplements/wi-harwood-chippewa-lobe-walk-ins-v23.1.509.js",
      "data/supplements/wi-primitive-camping-gaps-v23.1.510.js",
      "data/supplements/wi-primitive-camping-gaps-v23.1.511.js"
    ],
    "dynamicSources": [
      "v23.1.48: Wisconsin consolidation cleanup folds all active Wisconsin runtime supplements through v23.1.24 into data/states/WI.js. Final loaded Wisconsin count remains 621; historical supplement files are retired from active manifest loading.",
      "v23.1.55: WI/UP corridor worker reconciliation promotes/updates Florence County Forest camping rule marker to active Boondocking / Dispersed while retaining existing Oconto/Marinette/CNF area markers; no net WI count change. Adds supporting lead/rejected memory for Perch Lake, Marinette park coordinate rescue, CNF/MVUM geometry, and wrong-feature traps.",
      "v23.1.56: WI/MI/UP combined closeout cleanup adds no new area pins; applies Worker 1/2 closeout QA corrections and memory updates. MI corrections move East Lake Campsites, Swan Lake Campsites, Lake Gogebic County Park, and Little Girls Point County Park to Rustic / Primitive where Modern proof is not met; adds closeout lead/rejected memory for official GPS extraction and the bad legacy Paint River Forks coordinate.",
      "v23.1.118: Removes the misleading Bayfield County Forest generic point at 46.55, -91.05. The official Wisconsin DNR county-forest polygon remains the source-backed Bayfield dispersed-camping rule-area context.",
      "v23.1.123: Wisconsin northern five-worker reconciliation adds nine active records, splits the combined Audie/Perch record, applies official/community enrichments, removes 35 duplicate/superseded/contradicted runtime rows, reconciles Wisconsin leads/rejects, and adds the repository-first worker baseline rule.",
      "v23.1.124: Reconciles four Wisconsin blank-spot workers and three technical GIS/component workers. Adds Van Loon canoe camp and two Wood County Wildlife Area seasonal primitive areas; corrects county-forest layers/statuses; adds and enriches official area outlines; and reconciles all named leads and rejected traps without creating arbitrary forest, landing, parking or road-center pins.",
      "v23.1.358: Wisconsin pass begins in Oconto County; promotes the five Fanny Lake walk-in campsites as one non-routing Boat / Backpack group. No new drive-in site or exact pad coordinates.",
      "v23.1.359: Adds the verified fee-bearing Himley Lake camping area in Forest County as a single non-routing rustic reference; confirms FR 2860 approach, retains the exact-component lead, and leaves the separate launch rejected as a campsite.",
      "v23.1.360: Restores the existing Robinson Lake group to Community Reported Boondocking / Dispersed on three camper accounts, federal parcel and approach checks; no new pins or routing to a pad.",
      "v23.1.361: Reconciles the existing Rat River bridge area with USFS site 56819 in Forest County; removes routing because the spur is motor-closed and parking unverified. No new pin.",
      "v23.1.362: Reconciles Old 32 with the existing McCaslin Brook area; verifies the fee and retains the district-map-supported western reference rather than creating a duplicate inland pin. No new routing or records.",
      "v23.1.364: Adds one nonrouting Timberland Hills group for five designated walk-in or bike-in tent campsites in Burnett County; resolves the corresponding group lead.",
      "v23.1.365: Adds one nonrouting Keizer Area group for four designated reservation-only nonmotorized campsites and resolves the matching group lead.",
      "v23.1.366: Adds the one designated Buckatabon Creek walk-in/canoe campsite as a nonrouting Vilas County campground-area reference.",
      "v23.1.367: Adds one nonrouting Spider Lake reference for the designated water-only Iron County campsite; no pad or launch pin.",
      "v23.1.368: Adds one nonrouting permit camping guide for Tiffany Bottoms; no exact pad, parking, drive-in site or blanket property-wide permission.",
      "v23.1.369: Adds Sawmill Park, one nonrouting 25-site rustic county campground reference in Washburn County.",
      "v23.1.370: Adds one nonrouting Antigo Heights DCA hiking area guide on National Park Service land at Mueller Lake, Langlade County.",
      "v23.1.371: Adds one nonrouting Underdown DCA hiking area guide at Parallel Ridges State Ice Age Trail Area, Lincoln County.",
      "v23.1.372: Adds one nonrouting, permit-required Rovers Lake primitive North Country Trail hike-in campsite in Douglas County.",
      "v23.1.373: Adds one nonrouting Pine and Popple Wild Rivers canoe-camping area guide in Florence County; no exact campsite or road approach asserted.",
      "v23.1.374: Adds three exact NCTA campsite waypoints in the Chequamegon chapter: East Davis Lake, Whiskey Creek, and Trout Brook. Hike-in, nonrouting; no vehicle access implied.",
      "v23.1.375: Adds the separate Lake Three backpack campsite and the Marengo River and Penokee trail shelters. No route to camps or reopening of the Lake Three vehicle campground.",
      "v23.1.376: Adds one nonrouting area reference for paid on-site camping at Knobby Ridge in Clark County. No trailhead-as-campsite pin or current winter access claim.",
      "v23.1.377: Adds one nonrouting Boat / Backpack reference for the two free Smith Lake County Park canoe-in campsites in Price County.",
      "v23.1.378: Adds three paid Price County campground references, distinct from the existing free Smith Lake canoe sites.",
      "v23.1.379: Locates Hervas Landing Canoe Camp as one nonrouting group for three existing free paddle-in campsites.",
      "v23.1.380: Adds a nonrouting reference at the fork junction to orient paddlers to two free Forks Camp sites on the nearby downstream left bank.",
      "v23.1.381: Adds the state-listed Elk Ridge Yurt as a seasonal walk/paddle-in facility reference; no fee or parking-as-camping claim.",
      "v23.1.382: Restores the existing Eau Claire County Forest seasonal permit area guide using current county rules and an official mapped forest reference.",
      "v23.1.383: Adds one nonrouting reference for the five designated free Cedar Rapids canoe campsites in Rusk County.",
      "v23.1.384: Adds one approximate nonrouting reference for two designated Bear Run canoe campsites in Sawyer County.",
      "v23.1.385: Adds one approximate nonrouting reference for the three designated Camp 41 canoe campsites in Sawyer County, separate from the launch.",
      "v23.1.386: Adds an approximate nonrouting reference for Wannigan Group Camp in Sawyer County.",
      "v23.1.387: Adds a nonrouting Burnett County Forest dispersed camping permit guide; retains the full-geometry follow-up.",
      "v23.1.388: Updates the existing Rusk County Forest guide with the official $25 permit and access rules; removes navigation to the representative point.",
      "v23.1.389: Adds one nonrouting rustic campground reference for Pine Flowage Wilderness Shores sites 24 and 34, six paid campsites total.",
      "v23.1.390: Clarifies the existing Washburn County Forest free tent permit and equipment, season and access restrictions; no navigation to the area marker.",
      "v23.1.393: Adds one nonrouting reference for four free seasonal dispersed sites at Woodboro Lakes Wildlife Area.",
      "v23.1.394: Adds one nonrouting area reference for official seasonal pull-in camping at Ackley Wildlife Area.",
      "v23.1.402: Adds a free camping area guide at Morsbach Landing near Ella, with no verified individual site, vehicle camping or navigation.",
      "v23.1.403: Adds Kinnickinnic Delta overnight mooring and Myran Park campground; corrects the existing Lower Chippewa sandbar guide.",
      "v23.1.404: Adds a nonrouting guide to qualifying free refuge island camping in Buffalo County, with pool maps and seasonal rules.",
      "v23.1.405: Restores two previously inactive Trempealeau County campground references after owner verification: Blair Riverside and Perrot family campground.",
      "v23.1.406: Places Perrot family camping in the Modern layer with verified electric service and amenities; preserves the walk-in group record."
    ]
  },
  "WY": {
    "code": "WY",
    "name": "Wyoming",
    "file": "data/states/WY.js",
    "count": 19,
    "files": [
      "data/states/WY.js",
      "data/supplements/modern-audit-cleanup-v23.1.21.js"
    ],
    "dynamicSources": [
      "v23.1.21: Modern criteria audit cleanup supplement applied; moves proven non-Modern rows out of Modern and sends unproven rows to Needs Verification."
    ],
    "notes": [
      "v23.1.96: Integrates remaining lead rescue worker returns and correction-risk cleanup for WY; uses worker-return source trails, no fake coordinate upgrade."
    ]
  }
};
