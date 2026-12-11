
(function(){
"use strict";
var lang="en";
var AREAS=[
["Peninsula", "半島", "San Francisco", "The Bay’s Cultural Core", "灣區文化核心"],
["Peninsula", "半島", "Daly City", "SF-Adjacent · Filipino Community", "鄰近三藩市 · 菲律賓社區"],
["Peninsula", "半島", "Colma", "BART · Serramonte · Quiet Streets", "BART · Serramonte · 寧靜街道"],
["Peninsula", "半島", "Brisbane", "Bayfront Village · SF-Adjacent", "海灣村落 · 鄰近三藩市"],
["Peninsula", "半島", "South San Francisco", "Biotech Hub · BART + Caltrain", "生物科技中心 · BART + Caltrain"],
["Peninsula", "半島", "San Bruno", "BART + Caltrain · Tanforan", "BART + Caltrain · Tanforan"],
["Peninsula", "半島", "Pacifica", "Beaches · Surf · Coastal Hills", "海灘 · 衝浪 · 海岸山丘"],
["Peninsula", "半島", "Half Moon Bay", "Coastside · Farms & Beaches", "海岸 · 農場與海灘"],
["Peninsula", "半島", "Millbrae", "BART + Caltrain · SFO", "BART + Caltrain · SFO"],
["Peninsula", "半島", "Burlingame", "Burlingame Ave · Top Schools", "Burlingame Ave · 頂尖學區"],
["Peninsula", "半島", "Hillsborough", "Estate Lots · No Commercial", "莊園地段 · 沒有商業區"],
["Peninsula", "半島", "San Mateo", "Downtown · Bay Meadows · Caltrain", "市中心 · Bay Meadows · Caltrain"],
["Peninsula", "半島", "Foster City", "Lagoon Living · Bay Trail", "潟湖生活 · Bay Trail"],
["Peninsula", "半島", "Belmont", "Caltrain · Hills & Bay Views", "Caltrain · 山丘海灣景"],
["Peninsula", "半島", "San Carlos", "Laurel Street · Top Schools", "Laurel Street · 頂尖學區"],
["Peninsula", "半島", "Redwood City", "County Seat · Downtown & Port", "縣治 · 市中心與港口"],
["Peninsula", "半島", "Woodside", "Equestrian Estates · Redwoods", "馬術莊園 · 紅木林"],
["Peninsula", "半島", "Portola Valley", "Redwoods · Trails · Privacy", "紅木 · 步道 · 私隱"],
["Peninsula", "半島", "Atherton", "One-Acre Estates · Privacy", "一英畝莊園 · 私隱度高"],
["Peninsula", "半島", "Menlo Park", "Meta HQ · Sand Hill Road", "Meta 總部 · Sand Hill Road"],
["Peninsula", "半島", "East Palo Alto", "Bayfront · Value by Palo Alto", "海灣 · Palo Alto 旁高性價比"],
["South Bay", "南灣", "Palo Alto", "PAUSD · Stanford", "PAUSD 學區 · 史丹佛大學"],
["South Bay", "南灣", "Los Altos", "Village Downtown · Top Schools", "村落市中心 · 頂尖學區"],
["South Bay", "南灣", "Los Altos Hills", "Estate Lots · Privacy", "莊園地段 · 私隱度高"],
["South Bay", "南灣", "Mountain View", "Google HQ · AI Hub", "Google 總部 · AI 中心"],
["South Bay", "南灣", "Sunnyvale", "Downtown · Tech Campuses", "市中心 · 科技園區"],
["South Bay", "南灣", "Santa Clara", "NVIDIA · Intel · Levi's Stadium", "NVIDIA · Intel · Levi's Stadium"],
["South Bay", "南灣", "Cupertino", "Apple HQ · Top Schools", "Apple 總部 · 頂尖學區"],
["South Bay", "南灣", "San Jose", "Silicon Valley Hub", "矽谷中心"],
["South Bay", "南灣", "Milpitas", "BART · Great Mall · Value", "BART · Great Mall · 高性價比"],
["South Bay", "南灣", "Campbell", "Downtown Campbell · Light Rail", "Campbell 市中心 · 輕鐵"],
["South Bay", "南灣", "Saratoga", "Village · Montalvo · Top Schools", "村落 · Montalvo · 頂尖學區"],
["South Bay", "南灣", "Los Gatos", "Historic Downtown · Netflix", "歷史市中心 · Netflix"],
["South Bay", "南灣", "Monte Sereno", "Quiet Estates · Top Schools", "寧靜莊園 · 頂尖學區"],
["South Bay", "南灣", "Morgan Hill", "Wine Country · Newer Homes", "葡萄酒產區 · 較新住宅"],
["South Bay", "南灣", "Gilroy", "Garlic Capital · Wine & Farms", "蒜都 · 葡萄酒與農場"],
["East Bay", "東灣", "Castro Valley", "Top Schools · Family", "優質學區 · 家庭社區"],
["East Bay", "東灣", "Fremont", "Mission SJ · Chinese Community", "Mission San Jose · 華人社區"],
["East Bay", "東灣", "Hayward", "Best Value · Diverse", "高性價比 · 多元社區"],
["East Bay", "東灣", "Dublin", "New Builds · BART", "新建屋苑 · BART"],
["East Bay", "東灣", "Union City", "Diverse · BART Access", "多元社區 · BART 交通"],
["East Bay", "東灣", "San Leandro", "Historic Downtown · BART", "歷史市中心 · BART"],
["East Bay", "東灣", "San Lorenzo", "Quiet · Affordable Entry", "寧靜 · 入門價位"],
["East Bay", "東灣", "Alameda", "Island City · Walkable", "島上城市 · 宜步行"],
["East Bay", "東灣", "Oakland Hills", "Views · Established Homes", "景觀 · 成熟社區"],
["East Bay", "東灣", "Piedmont", "Top Schools · Prestige", "頂尖學區 · 高尚社區"],
["East Bay", "東灣", "Berkeley", "UC Berkeley · Culture", "加州大學柏克萊分校 · 文化"],
["East Bay", "東灣", "El Cerrito", "Two BART Stations · Bay Views", "兩個 BART 站 · 海灣景觀"]
];
var INTERESTS=[
["valuation","Free Home Valuation","免費房屋估價"],
["buying","Buying a home","買樓"],
["selling","Selling a home","賣樓"],
["investment","Investment property","投資物業"],
["consultation","Book a consultation","預約諮詢"]
];
var MSG={
 copied:{en:"Copied — paste it into an email or message to Vicki.",tc:"已複製 — 貼到電郵或訊息寄給 Vicki 即可。"},
 opening:{en:"Opening your email app with the details filled in…",tc:"正在開啟您的電郵程式，資料已填好…"},
 area:{en:"City guide enquiry added below — tell Vicki what you’re looking for.",tc:"已在下方表格加入城市查詢 — 告訴 Vicki 您想找甚麼。"}
};
function t(pair){ /* [en, tc] */
  if(lang==="en")return pair[0];
  return lang==="sc"?toSC(pair[1]):pair[1];
}
var converter=null;
try{ if(window.OpenCC&&OpenCC.Converter) converter=OpenCC.Converter({from:"tw",to:"cn"}); }catch(e){}
function toSC(s){ return converter?converter(s):s; }

/* ---------- i18n ---------- */
var nodes=[].slice.call(document.querySelectorAll("[data-tc]"));
nodes.forEach(function(el){ el._en=el.innerHTML; });
var phNodes=[].slice.call(document.querySelectorAll("[data-tc-ph]"));
phNodes.forEach(function(el){ el._enPh=el.getAttribute("placeholder")||""; });

function setLang(next){
  lang=next;
  document.documentElement.lang = lang==="en"?"en":(lang==="tc"?"zh-Hant":"zh-Hans");
  nodes.forEach(function(el){
    el.innerHTML = lang==="en"?el._en:(lang==="tc"?el.getAttribute("data-tc"):toSC(el.getAttribute("data-tc")));
  });
  phNodes.forEach(function(el){
    el.setAttribute("placeholder", lang==="en"?el._enPh:(lang==="tc"?el.getAttribute("data-tc-ph"):toSC(el.getAttribute("data-tc-ph"))));
  });
  document.querySelectorAll(".lang button").forEach(function(b){
    b.setAttribute("aria-pressed", b.getAttribute("data-lang")===lang?"true":"false");
  });
  renderAreas(); renderCityMenu(); renderInterests();
  if(currentCity) renderCity(currentCity);
  if(currentBlog) renderBlog(currentBlog);
  if(currentBlogIndex) document.title=t(["Blog — Practical Guides | Vicki Wong","網誌 — 實用指南 | Vicki Wong"]);
}
document.querySelectorAll(".lang button").forEach(function(b){
  b.addEventListener("click",function(){ setLang(b.getAttribute("data-lang")); });
});

/* ---------- areas ---------- */
var areaGrid=document.getElementById("areaGrid");
var activeFilter="all";
function renderAreas(){
  if(areaGrid.hasAttribute("data-stub"))return;
  areaGrid.innerHTML="";
  AREAS.forEach(function(a){
    var btn=document.createElement("button");
    btn.type="button"; btn.className="area"; btn.dataset.region=a[0];
    if(activeFilter!=="all"&&a[0]!==activeFilter) btn.hidden=true;
    btn.innerHTML='<span class="region"></span><span class="city"></span><span class="desc"></span><span class="guide"></span>';
    btn.querySelector(".region").textContent=t([a[0],a[1]]);
    btn.querySelector(".city").textContent=a[2];
    btn.querySelector(".desc").textContent=t([a[3],a[4]]);
    btn.querySelector(".guide").textContent=t(["City Guide →","城市指南 →"]);
    btn.addEventListener("click",function(){
      location.hash="city/"+slugOf(a[2]);
    });
    areaGrid.appendChild(btn);
  });
}
document.querySelectorAll(".filters button").forEach(function(b){
  b.addEventListener("click",function(){
    activeFilter=b.getAttribute("data-filter");
    document.querySelectorAll(".filters button").forEach(function(x){
      x.setAttribute("aria-pressed", x===b?"true":"false");
    });
    renderAreas();
  });
});

/* ---------- cities menu ---------- */
function cityMenuHtml(){
  var regions=[["Peninsula","半島"],["South Bay","南灣"],["East Bay","東灣"]];
  return regions.map(function(r){
    var links=AREAS.filter(function(a){return a[0]===r[0];}).map(function(a){
      return '<a role="menuitem" href="#city/'+slugOf(a[2])+'">'+esc(a[2])+'</a>';
    }).join("");
    var count=AREAS.filter(function(a){return a[0]===r[0];}).length;
    return '<div class="cm-group"><p class="cm-head">'+esc(t(r))+' ('+count+')</p><div class="cm-links">'+links+'</div></div>';
  }).join("");
}
function renderCityMenu(){
  var menu=document.getElementById("cityMenu");
  var mobile=document.getElementById("mobileCityList");
  if(menu)menu.innerHTML=cityMenuHtml();
  if(mobile)mobile.innerHTML=cityMenuHtml();
  document.querySelectorAll("#cityMenu a, #mobileCityList a").forEach(function(a){
    a.addEventListener("click",function(){
      closeDrop();
      var panel=document.getElementById("mobilePanel");
      var burger=document.getElementById("burger");
      if(panel)panel.classList.remove("open");
      if(burger){burger.textContent="☰";burger.setAttribute("aria-expanded","false");}
    });
  });
}

/* ---------- enquiry form ---------- */
var interestSel=document.getElementById("enqInterest");
var extraInterests={}; /* value -> [en,tc] */
function renderInterests(){
  if(interestSel.hasAttribute("data-stub"))return;
  var current=interestSel.value;
  interestSel.innerHTML="";
  INTERESTS.forEach(function(i){
    var o=document.createElement("option"); o.value=i[0]; o.textContent=t([i[1],i[2]]);
    interestSel.appendChild(o);
  });
  Object.keys(extraInterests).forEach(function(v){
    var o=document.createElement("option"); o.value=v; o.textContent=t(extraInterests[v]);
    interestSel.appendChild(o);
  });
  if(current) interestSel.value=current;
  if(!interestSel.value) interestSel.value="valuation";
  updateEnquiryMode();
}
function isSelling(){ return interestSel.value==="selling"; }
/* The questionnaire below "I'm interested in" follows that first
   choice: each option swaps in its own questions, and the shared
   fields (address, property type, timeline, message) are relabelled
   to match. Anything else (e.g. a city-guide enquiry) gets the
   general questionnaire. */
var TYPE_OPTIONS=[
  ["Single-family","Single-family","獨立屋"],["Condo","Condo","公寓"],
  ["Townhouse","Townhouse","聯排屋"],["Multi-family","Multi-family","多戶住宅"],
  ["Land / other","Land / other","土地 / 其他"]];
var TIMELINE_OPTIONS=[
  ["As soon as possible","As soon as possible","越快越好"],
  ["1–3 months","1–3 months","1–3 個月"],
  ["3–6 months","3–6 months","3–6 個月"],
  ["Just researching","Just researching","先了解行情"]];
var ENQUIRY_MODES={
 valuation:{
  fields:"valuationFields", addrRequired:true,
  title:["Free Home Valuation — Valuation Questionnaire","免費房屋估價 — 估價問卷"],
  hint:["Tell Vicki about the home you want valued. Submitting opens your email app to send these details to Vicki, who prepares valuations personally from your home’s specifics and recent comparable sales.",
        "告訴 Vicki 您想估價的房屋資料。提交後會開啟您的電郵程式把資料寄給 Vicki，她會按物業實際情況與近期成交數據親自準備估價。"],
  addrLabel:["Property address to value (required)","估價物業地址（必填）"],
  addrPh:["Street, city, ZIP","街道、城市、郵編"],
  addrErr:["Please enter the address of the home you want valued.","請填寫您想估價的物業地址。"],
  addrLine:"Property address",
  typeLabel:["Property type","物業類型"], typeOptions:TYPE_OPTIONS,
  timelineLabel:["When do you need the valuation?","您希望何時取得估價？"],
  timelineOptions:[["As soon as possible","As soon as possible","越快越好"],
    ["Within 1–2 weeks","Within 1–2 weeks","1–2 週內"],
    ["Within a month","Within a month","一個月內"],
    ["Just researching","Just researching","先了解行情"]],
  timelineLine:"Valuation needed",
  msgLabel:["Recent updates, features or questions","近年翻新、房屋特色或問題"],
  msgPh:["Recent renovations, special features, anything affecting value, or questions for Vicki…",
         "近年裝修、特別之處、任何影響價值的情況，或想問 Vicki 的問題…"],
  submit:["Send Valuation Details to Vicki","寄估價資料給 Vicki"],
  answers:[["Reason for valuation","valReason"],["Bedrooms","valBeds"],["Bathrooms","valBaths"],
    ["Approx. living area","valSqft"," sq ft"],["Year built","valYear"],["Condition","valCondition"]]},
 buying:{
  fields:"buyerFields", addrRequired:false,
  title:["Buying a Home — Buyer Questionnaire","買樓 — 買家問卷"],
  hint:["Tell Vicki what you’re looking for. Submitting opens your email app to send these details to Vicki, who will follow up on areas, budget and next steps.",
        "告訴 Vicki 您想找甚麼房屋。提交後會開啟您的電郵程式把資料寄給 Vicki，她會跟進地區、預算與下一步。"],
  addrLabel:["Areas or cities you’re considering","您考慮的地區或城市"],
  addrPh:["e.g. Fremont, Castro Valley, San Jose","例如 Fremont、Castro Valley、San Jose"],
  addrErr:["Please enter the areas you’re considering.","請填寫您考慮的地區。"],
  addrLine:"Areas / cities considering",
  typeLabel:["Property type you’re looking for","您想找的物業類型"],
  typeOptions:TYPE_OPTIONS.concat([["Not sure yet","Not sure yet","尚未確定"]]),
  timelineLabel:["When would you like to buy?","您希望何時買樓？"],
  timelineOptions:[["As soon as possible","As soon as possible","越快越好"],
    ["1–3 months","1–3 months","1–3 個月"],["3–6 months","3–6 months","3–6 個月"],
    ["6–12 months","6–12 months","6–12 個月"],["Just researching","Just researching","先了解行情"]],
  timelineLine:"When they would like to buy",
  msgLabel:["Must-haves and deal-breakers","必要條件與不能接受的情況"],
  msgPh:["Must-haves, deal-breakers, school or commute needs, or questions for Vicki…",
         "必要條件、不能接受的情況、學區或通勤需要，或想問 Vicki 的問題…"],
  submit:["Send Buyer Details to Vicki","寄買家資料給 Vicki"],
  answers:[["Budget range","buyBudget"],["Mortgage pre-approval","buyPreapproval"],
    ["Bedrooms wanted (minimum)","buyBeds"],["Bathrooms wanted (minimum)","buyBaths"],
    ["Buying experience","buyExperience"],["What matters most","buyPriority"]]},
 selling:{
  fields:"sellerFields", addrRequired:true,
  title:["Selling Your Home — Seller Questionnaire","出售房屋 — 賣家問卷"],
  hint:["Tell Vicki about the home you want to sell. Submitting opens your email app to send these details to Vicki, who will follow up on value, pricing and timing.",
        "告訴 Vicki 您想出售的房屋資料。提交後會開啟您的電郵程式把資料寄給 Vicki，她會跟進估價、定價與時間安排。"],
  addrLabel:["Property address to sell (required)","出售物業地址（必填）"],
  addrPh:["Street, city, ZIP","街道、城市、郵編"],
  addrErr:["Please enter the address of the home you want to sell.","請填寫您想出售的物業地址。"],
  addrLine:"Property address",
  typeLabel:["Property type","物業類型"], typeOptions:TYPE_OPTIONS,
  timelineLabel:["When would you like to list?","您希望何時上市出售？"],
  timelineOptions:TIMELINE_OPTIONS,
  timelineLine:"When they would like to list",
  msgLabel:["About your home — updates, repairs, tenants or HOA","關於您的房屋 — 翻新、維修、租客或 HOA"],
  msgPh:["Recent updates, anything that needs repair, tenant or HOA details, or questions for Vicki…",
         "近年翻新、需要維修的地方、租客或 HOA 資料，或想問 Vicki 的問題…"],
  submit:["Send Seller Details to Vicki","寄賣家資料給 Vicki"],
  answers:[["Bedrooms","enqBeds"],["Bathrooms","enqBaths"],
    ["Approx. living area","enqSqft"," sq ft"],["Year built","enqYear"],
    ["Occupancy","enqOccupancy"],["Condition","enqCondition"],["Ownership","enqOwnership"],
    ["Currently listed with another agent","enqListed"],["What matters most","enqPriority"]]},
 investment:{
  fields:"investmentFields", addrRequired:false,
  title:["Investment Property — Investor Questionnaire","投資物業 — 投資者問卷"],
  hint:["Tell Vicki about your investment plans. Submitting opens your email app to send these details to Vicki, who will follow up on opportunities that fit your goals and budget.",
        "告訴 Vicki 您的投資計劃。提交後會開啟您的電郵程式把資料寄給 Vicki，她會跟進符合您目標與預算的機會。"],
  addrLabel:["Target area, or property address if you have one","目標地區，或物業地址（如已有目標）"],
  addrPh:["e.g. Hayward, San Jose — or a specific address","例如 Hayward、San Jose — 或具體地址"],
  addrErr:["Please enter a target area or address.","請填寫目標地區或地址。"],
  addrLine:"Target area / property",
  typeLabel:["Property type you’re considering","您考慮的物業類型"],
  typeOptions:[["Single-family rental","Single-family rental","獨立屋出租"],
    ["Condo","Condo","公寓"],["Townhouse","Townhouse","聯排屋"],
    ["Duplex","Duplex","雙戶住宅（Duplex）"],
    ["Triplex / fourplex","Triplex / fourplex","三戶／四戶住宅"],
    ["5+ units","5+ units","5 個單位或以上"],
    ["Land / other","Land / other","土地 / 其他"],
    ["Not sure yet","Not sure yet","尚未確定"]],
  timelineLabel:["When would you like to invest?","您希望何時投資？"],
  timelineOptions:TIMELINE_OPTIONS,
  timelineLine:"When they would like to invest",
  msgLabel:["Target return, tenants or questions","目標回報、租客情況或問題"],
  msgPh:["Target rent or return, 1031 deadlines, tenant situation, or questions for Vicki…",
         "目標租金或回報、1031 期限、租客情況，或想問 Vicki 的問題…"],
  submit:["Send Investor Details to Vicki","寄投資者資料給 Vicki"],
  answers:[["Investment goal","invGoal"],["Budget range","invBudget"],
    ["Financing","invFinancing"],["Investment experience","invExperience"],
    ["Property management","invManagement"]]},
 consultation:{
  fields:"consultationFields", addrRequired:false, hideType:true,
  title:["Book a Consultation — Consultation Questionnaire","預約諮詢 — 諮詢問卷"],
  hint:["Tell Vicki what you’d like to discuss. Submitting opens your email app to send these details to Vicki, who will reply to arrange a time.",
        "告訴 Vicki 您想談甚麼。提交後會開啟您的電郵程式把資料寄給 Vicki，她會回覆安排時間。"],
  addrLabel:["Property address (if relevant)","物業地址（如適用）"],
  addrPh:["Street, city, ZIP","街道、城市、郵編"],
  addrErr:["Please enter the property address.","請填寫物業地址。"],
  addrLine:"Property address",
  typeLabel:["Property type","物業類型"], typeOptions:TYPE_OPTIONS,
  timelineLabel:["How soon would you like to talk?","您希望多快通話？"],
  timelineOptions:[["As soon as possible","As soon as possible","越快越好"],
    ["This week","This week","本週"],["Next week","Next week","下週"],
    ["No rush","No rush","不趕時間"]],
  timelineLine:"How soon they would like to talk",
  msgLabel:["What would you like to discuss?","您想討論甚麼？"],
  msgPh:["Your situation and questions for Vicki…","您的情況與想問 Vicki 的問題…"],
  submit:["Request Consultation with Vicki","向 Vicki 預約諮詢"],
  answers:[["Topic","conTopic"],["Preferred contact method","conMethod"],
    ["Preferred language","conLanguage"],["Best time to reach them","conBestTime"]]},
 general:{
  fields:"generalFields", addrRequired:false,
  title:["General Enquiry — Questionnaire","一般查詢 — 問卷"],
  hint:["Tell Vicki what you’d like to know. Submitting opens your email app to send these details to Vicki, who will reply in English, Cantonese or Mandarin.",
        "告訴 Vicki 您想了解甚麼。提交後會開啟您的電郵程式把資料寄給 Vicki，她會以英語、廣東話或普通話回覆。"],
  addrLabel:["Area or property address (if relevant)","地區或物業地址（如適用）"],
  addrPh:["City, neighbourhood, or street address","城市、社區或街道地址"],
  addrErr:["Please enter an area or address.","請填寫地區或地址。"],
  addrLine:"Area / property",
  typeLabel:["Property type you’re interested in","您感興趣的物業類型"],
  typeOptions:TYPE_OPTIONS.concat([["Not sure yet","Not sure yet","尚未確定"]]),
  timelineLabel:["Your timeline","您的時間表"],
  timelineOptions:TIMELINE_OPTIONS,
  timelineLine:"Timeline",
  msgLabel:["Message","訊息"],
  msgPh:["Tell Vicki about your plans or questions…","告訴 Vicki 您的計劃或問題…"],
  submit:["Send to Vicki","寄給 Vicki"],
  answers:[["Topic","genTopic"],["Situation","genSituation"]]}
};
function enquiryMode(){
  return ENQUIRY_MODES[interestSel.value] ? interestSel.value : "general";
}
function fillSelect(sel,options){
  var prevValue=sel.value, prevIndex=sel.selectedIndex;
  sel.innerHTML="";
  options.forEach(function(o){
    var el=document.createElement("option");
    el.value=o[0]; el.textContent=t([o[1],o[2]]);
    sel.appendChild(el);
  });
  sel.value=prevValue;
  if(sel.selectedIndex<0) sel.selectedIndex=Math.min(Math.max(prevIndex,0),options.length-1);
}
function updateEnquiryMode(){
  var mode=enquiryMode(), cfg=ENQUIRY_MODES[mode];
  ["valuationFields","buyerFields","sellerFields","investmentFields","consultationFields","generalFields"]
    .forEach(function(id){ document.getElementById(id).hidden = id!==cfg.fields; });
  document.getElementById("enquiryForm").setAttribute("data-mode",mode);
  document.getElementById("enquiryTitle").textContent=t(cfg.title);
  document.getElementById("enquiryHint").textContent=t(cfg.hint);
  document.getElementById("enqAddrLabel").textContent=t(cfg.addrLabel);
  document.getElementById("enqAddrErr").textContent=t(cfg.addrErr);
  var addr=document.getElementById("enqAddr");
  addr.setAttribute("placeholder",t(cfg.addrPh));
  addr.required=cfg.addrRequired;
  if(cfg.addrRequired) addr.setAttribute("aria-required","true");
  else { addr.removeAttribute("aria-required"); markInvalid("f-enqaddr",false); }
  document.getElementById("f-enqtype").hidden=!!cfg.hideType;
  document.getElementById("enqTypeTimeline").classList.toggle("single",!!cfg.hideType);
  document.getElementById("enqTypeLabel").textContent=t(cfg.typeLabel);
  fillSelect(document.getElementById("enqType"),cfg.typeOptions);
  document.getElementById("enqTimelineLabel").textContent=t(cfg.timelineLabel);
  fillSelect(document.getElementById("enqTimeline"),cfg.timelineOptions);
  document.getElementById("enqMsgLabel").textContent=t(cfg.msgLabel);
  document.getElementById("enqMsg").setAttribute("placeholder",t(cfg.msgPh));
  document.getElementById("enquirySubmitLabel").textContent=t(cfg.submit);
}
interestSel.addEventListener("change",updateEnquiryMode);
document.getElementById("enqAddr").addEventListener("input",function(){
  if(this.value.trim()) markInvalid("f-enqaddr",false);
});
function setEnquiry(value,label,message){
  if(!INTERESTS.some(function(i){return i[0]===value;})){
    /* label may already be in current language; store as both so it survives switches */
    if(!extraInterests[value]) extraInterests[value]=[label,label];
  }
  renderInterests();
  interestSel.value=value;
  updateEnquiryMode();
  var msg=document.getElementById("enqMsg");
  if(message&&!msg.value.trim()) msg.value=message;
  document.getElementById("contact").scrollIntoView({behavior:"smooth"});
}
document.querySelectorAll("[data-enquiry]").forEach(function(a){
  a.addEventListener("click",function(){
    renderInterests(); interestSel.value=a.getAttribute("data-enquiry");
    updateEnquiryMode();
    setTimeout(function(){ document.getElementById("enqAddr").focus({preventScroll:true}); },600);
  });
});
function fieldVal(id){ return document.getElementById(id).value.trim(); }
function markInvalid(id,bad){
  var wrap=document.getElementById(id);
  wrap.classList.toggle("invalid",!!bad);
  var input=wrap.querySelector("input,select,textarea");
  var err=wrap.querySelector(".err");
  if(input){
    if(bad){
      input.setAttribute("aria-invalid","true");
      if(err){ if(!err.id) err.id=id+"-err"; input.setAttribute("aria-describedby",err.id); }
    }else{
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
  }
  return !bad;
}
function focusFirstInvalid(formId){
  var bad=document.querySelector("#"+formId+" .field.invalid input, #"+formId+" .field.invalid select, #"+formId+" .field.invalid textarea");
  if(bad) bad.focus();
}
function enquiryText(){
  var interest=interestSel.options[interestSel.selectedIndex].textContent;
  var mode=enquiryMode(), cfg=ENQUIRY_MODES[mode];
  var lines=["Hi Vicki,","",
    "Interested in: "+interest,
    "Name: "+fieldVal("enqName"),
    "Email / phone: "+fieldVal("enqContact"),
    cfg.addrLine+": "+(fieldVal("enqAddr")||"—")];
  if(!cfg.hideType) lines.push("Property type: "+document.getElementById("enqType").value);
  lines.push(cfg.timelineLine+": "+document.getElementById("enqTimeline").value);
  cfg.answers.forEach(function(a){
    var v=fieldVal(a[1]);
    lines.push(a[0]+": "+(v?v+(a[2]||""):"—"));
  });
  lines.push("",fieldVal("enqMsg"));
  var subject;
  if(mode==="valuation") subject="Valuation enquiry — "+(fieldVal("enqAddr")||"home to value");
  else if(mode==="buying") subject="Buyer enquiry — "+(fieldVal("enqAddr")||fieldVal("buyBudget")||"home search");
  else if(mode==="selling") subject="Seller enquiry — "+(fieldVal("enqAddr")||"home to sell");
  else if(mode==="investment") subject="Investment enquiry — "+(fieldVal("enqAddr")||fieldVal("invGoal")||"investment property");
  else if(mode==="consultation") subject="Consultation request — "+(fieldVal("conTopic")||"general");
  else subject="Website enquiry — "+interest;
  return {subject:subject, body:lines.join("\n")};
}
document.getElementById("enquiryForm").addEventListener("submit",function(e){
  e.preventDefault();
  var ok=markInvalid("f-enqname",!fieldVal("enqName"))&
         markInvalid("f-enqcontact",!fieldVal("enqContact"))&
         markInvalid("f-enqaddr",ENQUIRY_MODES[enquiryMode()].addrRequired&&!fieldVal("enqAddr"));
  if(!ok){ focusFirstInvalid("enquiryForm"); return; }
  var d=enquiryText();
  showMsg("enqMsgBox",t([MSG.opening.en,MSG.opening.tc]));
  openMail(d.subject,d.body);
});
document.getElementById("copyEnquiry").addEventListener("click",function(){
  var d=enquiryText(); var text=d.subject+"\n\n"+d.body;
  function done(){ toast(t([MSG.copied.en,MSG.copied.tc])); }
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done,function(){ fallbackCopy(text); done(); });
  }else{ fallbackCopy(text); done(); }
});
function fallbackCopy(text){
  var ta=document.createElement("textarea"); ta.value=text;
  ta.style.position="fixed"; ta.style.opacity="0";
  document.body.appendChild(ta); ta.select();
  try{document.execCommand("copy");}catch(e){}
  document.body.removeChild(ta);
}

function iso(d){
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
}
function openMail(subject,body){
  var a=document.createElement("a");
  a.href="mailto:vicki.wong@exprealty.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
}
function showMsg(id,text){
  var el=document.getElementById(id); el.textContent=text; el.classList.add("show");
}

/* ---------- nav ---------- */
var burger=document.getElementById("burger");
var panel=document.getElementById("mobilePanel");
burger.addEventListener("click",function(){
  var open=panel.classList.toggle("open");
  burger.setAttribute("aria-expanded",open?"true":"false");
  burger.textContent=open?"✕":"☰";
});
panel.querySelectorAll("a").forEach(function(a){
  a.addEventListener("click",function(){
    panel.classList.remove("open"); burger.textContent="☰";
    burger.setAttribute("aria-expanded","false");
  });
});
var drop=document.getElementById("cityDrop");
var cityBtn=document.getElementById("cityBtn");
function closeDrop(){ drop.classList.remove("open"); cityBtn.setAttribute("aria-expanded","false"); }
cityBtn.addEventListener("click",function(e){
  e.stopPropagation();
  var open=drop.classList.toggle("open");
  cityBtn.setAttribute("aria-expanded",open?"true":"false");
});
var mobileCitiesBtn=document.getElementById("mobileCitiesBtn");
var mobileCityList=document.getElementById("mobileCityList");
mobileCitiesBtn.addEventListener("click",function(){
  var open=mobileCityList.hidden;
  mobileCityList.hidden=!open;
  mobileCitiesBtn.setAttribute("aria-expanded",open?"true":"false");
});
document.addEventListener("click",function(e){ if(!drop.contains(e.target)) closeDrop(); });
document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeDrop(); });

/* ---------- video facade ---------- */
document.getElementById("playBtn").addEventListener("click",function(){
  var frame=document.getElementById("videoFrame");
  frame.innerHTML="";
  var ifr=document.createElement("iframe");
  ifr.src="https://www.youtube.com/embed/WZ7B0YEkON4?rel=0&modestbranding=1&autoplay=1";
  ifr.title="Personal Introduction — Vicki Wong";
  ifr.allow="accelerometer; autoplay; encrypted-media; picture-in-picture";
  ifr.allowFullscreen=true;
  frame.appendChild(ifr);
});

/* ---------- toast ---------- */
var toastEl=document.getElementById("toast"); var toastTimer=null;
function toast(text){
  toastEl.textContent=text; toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){ toastEl.classList.remove("show"); },3600);
}

var CITIES={
"cupertino":{tag:["Apple's hometown — top schools, orchard roots, tech energy","Apple 總部所在地 — 頂尖學區、果園歷史、科技活力"],
why:["Families move here for Cupertino Union and Fremont Union schools, a short commute to Apple and other Silicon Valley employers, and quiet, tree-lined streets with strong Asian grocery and dining options.","家庭搬來主要因為 Cupertino Union 與 Fremont Union 學區、鄰近 Apple 等矽谷僱主，以及寧靜多樹的街道與豐富的亞洲超市餐飲。"],
hist:["Ohlone land, then part of Rancho San Antonio (1839). Named for Arroyo San José de Cupertino; incorporated in 1955 when it was still orchards. Apple, founded in nearby Los Altos in 1976, made it a global tech address.","原為 Ohlone 土地，後屬 Rancho San Antonio（1839）。地名源自 Arroyo San José de Cupertino，1955 年建市時仍是果園區。1976 年在鄰近 Los Altos 創立的 Apple，令這裡成為全球科技地標。"],
schools:[["Cupertino Union SD (K-8) · Fremont Union HSD","A+ Niche","Both districts rated A+ by Niche.","兩個學區均獲 Niche A+ 評級。"],["Monta Vista High","10/10","Consistently among California's top public high schools.","長年位列加州頂尖公立高中。"],["Cupertino High","10/10","Strong academics in the heart of the city.","位於市中心，學術表現優異。"]],
eat:["Gochi Japanese Fusion Tapas, Alexander's Steakhouse, and the restaurants and bakeries around Main Street Cupertino and De Anza Blvd.","Gochi 日式小碟、Alexander's Steakhouse，以及 Main Street Cupertino 與 De Anza Blvd 一帶的餐廳餅店。"],
parks:["Memorial Park, Blackberry Farm, McClellan Ranch Preserve, Stevens Creek Trail; Cupertino Historical Society Museum and De Anza College's Flint Center.","Memorial Park、Blackberry Farm、McClellan Ranch Preserve、Stevens Creek Trail；另有 Cupertino 歷史博物館與 De Anza College 的 Flint Center。"],
people:["Steve Jobs unveiled the Macintosh at De Anza's Flint Center in 1984 and later presented Apple Park here — the campus opened in 2017.","Steve Jobs 1984 年在 De Anza 的 Flint Center 發布 Macintosh，後來亦在此介紹 Apple Park，園區於 2017 年啟用。"],
biz:["Apple headquarters (Apple Park and Infinite Loop) is the anchor employer, with De Anza College and many tech offices nearby.","Apple 總部（Apple Park 與 Infinite Loop）是最大僱主，附近亦有 De Anza College 與多間科技公司辦公室。"],
prices:["≈ $3.19M","≈ $1.20M","≈ $1.35M","Redfin median sale prices by type, Oct 2026 trend.","Redfin 按物業類型中位成交價，2026 年 10 月趨勢。","https://www.redfin.com/living-in/CA/Cupertino/6/4561"],
hoods:[["Monta Vista","Older ranch homes near Monta Vista High; prized school assignment.","Monta Vista High 附近的舊式平房，學區備受追捧。"],["Rancho Rinconada","1950s Eichler-influenced homes near Memorial Park.","Memorial Park 附近 1950 年代 Eichler 風格住宅。"],["Seven Springs / Regnart","Hillside homes and townhomes with views toward the foothills.","山坡住宅與聯排屋，可望山麓景色。"],["Main Street / Town Center","Newer condos and apartments over retail — the walkable core.","零售樓上的新式公寓，是可步行的市中心。"],["Garden Gate","Family streets near Garden Gate Elementary and Creekside Park.","Garden Gate 小學與 Creekside Park 附近的家庭社區。"]]},
"palo-alto":{tag:["Stanford's neighbour — innovation, leafy streets, premium prices","史丹佛鄰里 — 創新、綠樹街道、高端樓價"],
why:["Buyers come for Palo Alto Unified schools, Stanford, venture capital and tech jobs, and two lively downtowns (University Ave and California Ave).","買家看重 Palo Alto Unified 學區、史丹佛大學、創投與科技職位，以及 University Ave 與 California Ave 兩個熱鬧市中心。"],
hist:["Named for El Palo Alto, the tall redwood by San Francisquito Creek. Leland Stanford founded the university in 1885; the city incorporated in 1894. The HP Garage on Addison Ave is called the birthplace of Silicon Valley.","地名源自 San Francisquito Creek 旁的參天紅木 El Palo Alto。Leland Stanford 1885 年創辦大學，城市 1894 年建市。Addison Ave 的 HP 車庫被稱為矽谷誕生地。"],
schools:[["Palo Alto Unified (PAUSD)","A+ Niche","One of California's most sought-after districts.","加州最受追捧的學區之一。"],["Gunn High","10/10","A+ on Niche; 10/10 GreatSchools.","Niche A+；GreatSchools 10/10。"],["Palo Alto High (Paly)","10/10","A+ on Niche; 10/10 GreatSchools, by Stanford.","Niche A+；GreatSchools 10/10，鄰近史丹佛。"]],
eat:["Evvia Estiatorio, Tamarine, Bird Dog and the University Ave dining row; California Ave farmers market on Sundays.","Evvia Estiatorio、Tamarine、Bird Dog 與 University Ave 餐飲街；California Ave 週日農夫市集。"],
parks:["Foothills Nature Preserve, Baylands Nature Preserve, Rinconada Park; Cantor Arts Center at Stanford, Museum of American Heritage, Palo Alto Art Center.","Foothills Nature Preserve、Baylands、Rinconada Park；史丹佛 Cantor Arts Center、美國遺產博物館、Palo Alto 藝術中心。"],
people:["Steve Jobs lived here; Larry Page and Sergey Brin met at Stanford; Herbert Hoover and Condoleezza Rice are tied to the university.","Steve Jobs 曾在此居住；Larry Page 與 Sergey Brin 在史丹佛相識；Herbert Hoover 與 Condoleezza Rice 亦與大學淵源深厚。"],
biz:["HP Inc. headquarters, Tesla engineering, AppLovin and VMware, plus Stanford University and its research park next door.","HP Inc. 總部、Tesla 工程部門、AppLovin、VMware，以及鄰旁的史丹佛大學與其研究園。"],
prices:["≈ $4.19M","≈ $1.39M","≈ $1.74M","Redfin median sale prices by type, 3 months ending Aug 2026.","Redfin 按類型中位成交價，截至 2026 年 8 月三個月。","https://www.bricksnbytes.io/blog/palo-alto-median-home-price/"],
hoods:[["Old Palo Alto","Grand historic homes near downtown; among the priciest streets.","市中心附近的歷史大宅，是最貴的街道之一。"],["Professorville","Victorian and Craftsman homes built for Stanford faculty.","為史丹佛教職員而建的維多利亞與 Craftsman 住宅。"],["Crescent Park","Leafy streets by San Francisquito Creek, near Rinconada.","San Francisquito Creek 旁綠樹成蔭，近 Rinconada。"],["College Terrace","Cottages and Eichlers by Stanford and California Ave.","史丹佛與 California Ave 旁的小屋與 Eichler 住宅。"],["Midtown / Ventura","More attainable condos, townhomes and Eichler tracts.","相對入門的公寓、聯排屋與 Eichler 屋苑。"],["Barron Park","Rural feel, larger lots and the famous Barron Park donkeys.","鄉郊氣息、地段較大，還有著名的 Barron Park 驢子。"]]},
"san-jose":{tag:["Capital of Silicon Valley — big, diverse, many micro-markets","矽谷首府 — 面積大、多元、微觀市場眾多"],
why:["The Bay Area's largest city offers tech jobs, BART/Caltrain, major Asian and Latino communities, and a wider price range than the Peninsula.","灣區最大城市，提供科技職位、BART／Caltrain、龐大的亞裔與拉丁裔社區，價格範圍比半島更廣。"],
hist:["Founded in 1777 as Pueblo de San José de Guadalupe and California's first capital in 1850. Once the 'Valley of Heart's Delight' of orchards and canneries, it became a tech capital after IBM and semiconductor firms arrived.","1777 年以 Pueblo de San José de Guadalupe 建鎮，1850 年成為加州首個首府。曾是果園與罐頭廠的「心悅谷」，IBM 與半導體公司進駐後成為科技首府。"],
schools:[["No single district","Varies","San Jose Unified, East Side Union, Campbell Union, Fremont Union and 10+ feeders — always check by address.","包括 San Jose Unified、East Side Union、Campbell Union、Fremont Union 等十多個學區，必須按地址查證。"],["Lynbrook High (west SJ)","Top scores","Fremont Union school inside San Jose; among the state's highest scorers.","位於 San Jose 西部的 Fremont Union 學校，成績全州領先。"],["Leland High (Almaden)","Top scores","San Jose Unified's standout in Almaden Valley.","Almaden Valley 內 San Jose Unified 的明星學校。"]],
eat:["Adega (Portuguese fine dining), Original Joe's, Falafel's Drive-In, Santana Row restaurants, and the Vietnamese food of Little Saigon.","Adega（葡萄牙高級餐飲）、Original Joe's、Falafel's Drive-In、Santana Row 餐廳，以及 Little Saigon 的越南美食。"],
parks:["Alum Rock Park, Kelley Park, Guadalupe River Trail, Lake Cunningham; The Tech Interactive, San Jose Museum of Art, Winchester Mystery House, Rosicrucian Egyptian Museum.","Alum Rock Park、Kelley Park、Guadalupe River Trail、Lake Cunningham；The Tech Interactive、San Jose 藝術博物館、Winchester 神秘屋、玫瑰十字埃及博物館。"],
people:["Apple co-founder Steve Wozniak was born here; César Chávez organised farmworkers from the East Side; Gordon Moore co-founded Intel nearby.","Apple 共同創辦人 Steve Wozniak 在此出生；César Chávez 在東區組織農工；Gordon Moore 在附近共同創辦 Intel。"],
biz:["Cisco, Adobe, PayPal, eBay and Zoom headquarters, plus San Jose State University and the downtown tech cluster.","Cisco、Adobe、PayPal、eBay、Zoom 總部，以及 San Jose State 大學與市中心科技群。"],
prices:["≈ $1.65M","≈ $650K","≈ $990K","MLS median closings by type, Nov 2025–Oct 2026.","MLS 按類型中位成交價，2025 年 11 月至 2026 年 10 月。","https://www.turbohome.com/learn/condo-vs-house/california/san-jose"],
hoods:[["Willow Glen","Tree-lined streets, Lincoln Ave shops, strong community feel.","綠樹街道、Lincoln Ave 商店，社區感強。"],["Almaden Valley","Larger homes by Almaden Lake and the hills; Leland High.","Almaden Lake 與山邊的大屋，屬 Leland High 學區。"],["Evergreen","Newer suburbs in the foothills, popular with families.","山麓新興郊區，深受家庭歡迎。"],["Downtown / Japantown","High-rise condos, SJSU, dining and one of the last Japantowns.","高層公寓、SJSU、餐飲，以及僅存的日本城之一。"],["Berryessa / North San Jose","BART station, tech campuses and newer townhome communities.","BART 站、科技園區與新建聯排屋社區。"],["Blossom Hill / Cambrian","Established family tracts near Los Gatos and Campbell.","鄰近 Los Gatos 與 Campbell 的成熟家庭屋苑。"]]},
"mountain-view":{tag:["Google's hometown — Castro Street dining and Shoreline trails","Google 總部所在地 — Castro Street 餐飲與 Shoreline 步道"],
why:["A short bike ride to Google and other employers, a real downtown on Castro Street, Caltrain/VTA light rail, and top-rated high schools.","騎單車可達 Google 等僱主，Castro Street 有真正的市中心，Caltrain／VTA 輕鐵方便，高中評級頂尖。"],
hist:["Part of Rancho Pastoria de las Borregas; incorporated in 1902. Moffett Field's airship hangars rose in the 1930s, Fairchild Semiconductor started here in 1957, and Google arrived in 1998.","原屬 Rancho Pastoria de las Borregas，1902 年建市。1930 年代 Moffett Field 飛艇庫建成，1957 年 Fairchild Semiconductor 在此創立，1998 年 Google 進駐。"],
schools:[["Mountain View–Los Altos HSD","A+ Niche","Cited as the Bay Area's #1 district by Niche 2026.","獲 Niche 2026 評為灣區第一學區。"],["Mountain View High","10/10","A+ area school with strong STEM.","A+ 學校，STEM 實力強。"],["Mountain View Whisman (K-8)","9/10","District rating on CAASPP-based scale.","CAASPP 基準學區評分 9/10。"]],
eat:["Chez TJ, Cascal, Doppio Zero and the Castro Street restaurant row — one of the Peninsula's best dining streets.","Chez TJ、Cascal、Doppio Zero 與 Castro Street 餐飲街，是半島最佳美食街之一。"],
parks:["Shoreline Park and lake, Rengstorff Park, Stevens Creek Trail; Computer History Museum and the Moffett Field hangars.","Shoreline Park 與湖、Rengstorff Park、Stevens Creek Trail；電腦歷史博物館與 Moffett Field 飛艇庫。"],
people:["Actor James Franco was raised here; Google founders Larry Page and Sergey Brin built the Googleplex on the bay shore.","演員 James Franco 在此成長；Google 創辦人 Larry Page 與 Sergey Brin 在海灣邊建起 Googleplex。"],
biz:["Google/Alphabet headquarters, Intuit headquarters, Microsoft and LinkedIn campuses, NASA Ames at Moffett Field.","Google／Alphabet 總部、Intuit 總部、Microsoft 與 LinkedIn 園區、Moffett Field 的 NASA Ames。"],
prices:["≈ $2.71M","≈ $1.40M*","≈ $1.40M*","*Condo/townhouse combined median, SCCAOR Year-End 2025; single-family same source.","*公寓／聯排屋合併中位價，SCCAOR 2025 年終數據；獨立屋同源。","https://www.sccaor.com/wp-content/uploads/2026/01/2025.pdf"],
hoods:[["Old Mountain View","Historic homes and condos walkable to Castro Street.","可步行至 Castro Street 的歷史住宅與公寓。"],["Waverley Park","Prestige streets near Cuesta Park and the Los Altos border.","Cuesta Park 與 Los Altos 邊界附近的高尚街道。"],["Cuesta Park / Rex Manor","1950s family tracts, popular for schools and parks.","1950 年代家庭屋苑，學校與公園受歡迎。"],["Monta Loma","Eichler and ranch homes near San Antonio Center.","San Antonio Center 附近的 Eichler 與平房。"],["Shoreline West / North Whisman","Condos and townhomes closest to Google and light rail.","最接近 Google 與輕鐵的公寓及聯排屋。"]]},
"castro-valley":{tag:["Unincorporated village feel, strong schools, lake and canyon trails","非建制社區的村落氣息、優質學校、湖泊峽谷步道"],
why:["Families choose the schools, larger lots than much of the East Bay, BART, and quick access to Lake Chabot and I-580/238.","家庭看重學校、比東灣多數地區更大的地段、BART，以及方便前往 Lake Chabot 與 I-580／238。"],
hist:["Ohlone land within Rancho San Leandro, granted to José Joaquín Estudillo; Guillermo Castro later gave the valley its name. Chicken and egg farms gave way to postwar suburbs; it remains unincorporated, governed by Alameda County.","原為 Ohlone 土地，屬授予 José Joaquín Estudillo 的 Rancho San Leandro；Guillermo Castro 後來為山谷命名。養雞場被戰後郊區取代；至今仍屬非建制地區，由 Alameda County 管治。"],
schools:[["Castro Valley Unified","A Niche","One of the East Bay's most consistent districts.","東灣表現最穩定的學區之一。"],["Castro Valley High","9/10","A on Niche; 9/10 GreatSchools.","Niche A；GreatSchools 9/10。"]],
eat:["Boulevard Burger, Rudy's Donuts and the family restaurants along Castro Valley Blvd; nearby Hayward and San Leandro add more choice.","Boulevard Burger、Rudy's Donuts 與 Castro Valley Blvd 沿線的家庭餐廳；鄰近 Hayward 與 San Leandro 選擇更多。"],
parks:["Lake Chabot Regional Park, Cull Canyon, Don Castro Regional Recreation Area; Rowell Ranch Rodeo grounds.","Lake Chabot Regional Park、Cull Canyon、Don Castro 康樂區；Rowell Ranch Rodeo 場地。"],
people:["Journalist Rachel Maddow was born in Castro Valley.","新聞工作者 Rachel Maddow 在 Castro Valley 出生。"],
biz:["No large headquarters — Eden Medical Center (Sutter) and the school district are the biggest local employers; most residents commute.","沒有大型總部 — Eden Medical Center（Sutter）與學區是最大本地僱主，多數居民通勤上班。"],
prices:["≈ $1.20M","≈ $520K","≈ $1.08M","Redfin median sale prices by type, Oct 2026 trend; townhouse sales are few and volatile.","Redfin 按類型中位成交價，2026 年 10 月趨勢；聯排屋成交少、波動大。","https://www.redfin.com/living-in/CA/Castro-Valley/6/21841"],
hoods:[["Palomares Hills","Newer planned community with pool, trails and views.","較新的規劃社區，有泳池、步道與景觀。"],["Five Canyons","Hillside homes above the village with open-space trails.","村落上方山坡住宅，鄰近開放空間步道。"],["Columbia / Greenridge","Established tracts near schools and the boulevard.","學校與大道附近的成熟屋苑。"],["Jensen / Stanton","Quieter streets toward Lake Chabot and the hills.","往 Lake Chabot 與山邊的寧靜街道。"],["Village / flats","Condos and smaller homes near BART and Castro Valley Blvd.","BART 與 Castro Valley Blvd 附近的公寓與小屋。"]]},
"fremont":{tag:["Mission history, Tesla factory, and a large Chinese community","傳教站歷史、Tesla 工廠、龐大華人社區"],
why:["Mission San Jose schools, BART to Silicon Valley and Oakland, Tesla and biotech jobs, and some of the Bay Area's best Asian dining and groceries.","Mission San Jose 學區、BART 直達矽谷與 Oakland、Tesla 與生物科技職位，以及灣區最佳亞洲餐飲超市之一。"],
hist:["Ohlone land; Mission San José founded in 1797. Fremont incorporated in 1956 by merging five towns — Centerville, Niles, Irvington, Mission San Jose and Warm Springs. The GM/Toyota NUMMI plant became Tesla's factory.","原為 Ohlone 土地；Mission San José 於 1797 年建立。1956 年由 Centerville、Niles、Irvington、Mission San Jose、Warm Springs 五鎮合併建市。GM／Toyota 的 NUMMI 工廠後來成為 Tesla 工廠。"],
schools:[["Fremont Unified","A Niche","Large district; quality varies by attendance area.","大型學區，質素視學區範圍而定。"],["Mission San Jose High","10/10","A on Niche (A+ academics); 10/10 GreatSchools.","Niche A（學術 A+）；GreatSchools 10/10。"],["American & Irvington High","10/10","Both rated 10/10 GreatSchools.","兩校均獲 GreatSchools 10/10。"]],
eat:["De Afghanan Kabob House, Sala Thai, and the Chinese, Indian and Afghan restaurants around Mission Blvd, Warm Springs and Pacific Commons.","De Afghanan Kabob House、Sala Thai，以及 Mission Blvd、Warm Springs、Pacific Commons 一帶的中、印、阿富汗餐廳。"],
parks:["Central Park and Lake Elizabeth, Coyote Hills Regional Park, Ardenwood Historic Farm; Niles Essanay Silent Film Museum.","Central Park 與 Lake Elizabeth、Coyote Hills Regional Park、Ardenwood 歷史農場；Niles Essanay 無聲電影博物館。"],
people:["Olympic figure skater Kristi Yamaguchi grew up in Fremont; Charlie Chaplin filmed at Niles' Essanay studio in 1915.","奧運花式溜冰選手 Kristi Yamaguchi 在 Fremont 成長；Charlie Chaplin 1915 年在 Niles 的 Essanay 片場拍戲。"],
biz:["Tesla Fremont Factory, Lam Research headquarters, and Warm Springs innovation-district employers.","Tesla Fremont 工廠、Lam Research 總部，以及 Warm Springs 創新區僱主。"],
prices:["≈ $1.72M","≈ $840–890K*","≈ $840–890K*","*Condo/townhouse combined median, MLS/Bay East Oct 2026; single-family MLS Oct 2025–Oct 2026.","*公寓／聯排屋合併中位價，MLS／Bay East 2026 年 10 月；獨立屋為 MLS 2025 年 10 月至 2026 年 10 月。","https://joeschembri.com/blog/fremonts-condo-median-dropped-hard-this-fall-did-condo-prices-actually-fall-that-much"],
hoods:[["Mission San Jose","Top schools, hillside homes by the historic mission.","頂尖學校，歷史傳教站旁的山坡住宅。"],["Warm Springs","BART station, new condos/townhomes, Tesla and innovation jobs.","BART 站、新建公寓／聯排屋、Tesla 與創新職位。"],["Niles","Historic small-town main street, antique shops, film history.","歷史小鎮主街、古董店與電影歷史。"],["Centerville / Irvington","Older tracts, more attainable prices, Irvington High area.","舊屋苑、價格較入門，屬 Irvington High 範圍。"],["Ardenwood","Planned community by the farm and Dumbarton Bridge commute.","農場旁的規劃社區，方便經 Dumbarton Bridge 通勤。"],["Glenmoor / Kimber","Established family tracts near Lake Elizabeth.","Lake Elizabeth 附近的成熟家庭屋苑。"]]},
"hayward":{tag:["East Bay value — hills, shoreline and a real downtown","東灣性價比之選 — 山丘、海岸與真正的市中心"],
why:["More house for the money, two BART stations, CSU East Bay and Chabot College, and easy I-880/580/92 commutes.","同價買到更大房屋、兩個 BART 站、CSU East Bay 與 Chabot College，以及方便的 I-880／580／92 通勤。"],
hist:["Within Rancho San Lorenzo; named for William Hayward, whose 1850s hotel served travellers. Incorporated in 1876, it grew with canneries (Hunt's), salt works and postwar suburbs.","原屬 Rancho San Lorenzo；以 1850 年代經營旅館的 William Hayward 命名。1876 年建市，靠罐頭廠（Hunt's）、鹽場與戰後郊區發展。"],
schools:[["Hayward Unified","3/10","District rating on CAASPP-based scale — check schools by address; some south Hayward addresses fall in other districts.","CAASPP 基準學區評分 3/10 — 須按地址查學校，南 Hayward 部分地址屬其他學區。"],["Hayward High / Mt. Eden High","≈5/10","CAASPP-based table ratings.","CAASPP 基準評分約 5/10。"]],
eat:["Neumanali, Buon Appetito, Acqua e Farina and the B Street downtown dining row.","Neumanali、Buon Appetito、Acqua e Farina 與 B Street 市中心餐飲街。"],
parks:["Hayward Japanese Gardens, Garin/Dry Creek Pioneer Regional Park, Hayward Regional Shoreline, Sulphur Creek Nature Center.","Hayward 日本庭園、Garin／Dry Creek Pioneer Regional Park、Hayward 海岸、Sulphur Creek 自然中心。"],
people:["Dwayne 'The Rock' Johnson and Olympic skater Kristi Yamaguchi were born in Hayward.","Dwayne「The Rock」Johnson 與奧運溜冰選手 Kristi Yamaguchi 均在 Hayward 出生。"],
biz:["Gillig (bus manufacturer), CSU East Bay and Chabot College; logistics and healthcare along I-880.","Gillig（巴士製造商）、CSU East Bay、Chabot College；I-880 沿線的物流與醫療業。"],
prices:["≈ $900K","≈ $500K","≈ $695K","Redfin median sale prices by type, Oct 2026 trend.","Redfin 按類型中位成交價，2026 年 10 月趨勢。","https://www.redfin.com/living-in/CA/Hayward/6/8439"],
hoods:[["Hayward Highlands","Hillside homes with bay views near Garin Park.","Garin Park 附近可望海灣的山坡住宅。"],["Fairview","Semi-rural lots toward Castro Valley and Lake Chabot.","往 Castro Valley 與 Lake Chabot 的半鄉郊地段。"],["Mt. Eden / South Hayward","Newer tracts and townhomes by the South Hayward BART.","South Hayward BART 旁的新屋苑與聯排屋。"],["Schafer Park / Burbank","Older, more attainable homes near downtown.","市中心附近較舊、較入門的住宅。"],["Tennyson / Industrial","Value homes and condos near I-880 job centres.","I-880 就業中心附近的平價住宅與公寓。"]]},
"dublin":{tag:["Tri-Valley new homes, BART and top-rated schools","Tri-Valley 新屋、BART 與頂尖學校"],
why:["Newer housing stock, Dublin Unified schools, two BART stations, and I-580/680 access to the East Bay and Silicon Valley.","較新的房屋、Dublin Unified 學校、兩個 BART 站，以及 I-580／680 連接東灣與矽谷。"],
hist:["Part of Rancho San Ramon, granted to José María Amador in 1834. Irish settlers gave Dublin its name; it stayed ranchland until incorporated in 1982, then grew rapidly with master-planned communities.","原屬 1834 年授予 José María Amador 的 Rancho San Ramon。愛爾蘭移民帶來 Dublin 之名；1982 年建市前一直是牧場，其後隨規劃社區迅速發展。"],
schools:[["Dublin Unified","A+ Niche · 10/10","A+ on Niche; 10/10 CAASPP-based district rating.","Niche A+；CAASPP 基準學區評分 10/10。"],["Dublin High","10/10","A on Niche; 10/10 GreatSchools.","Niche A；GreatSchools 10/10。"]],
eat:["Koi Palace Dublin, Amakara, and Persimmon Place / Hacienda Crossings dining.","Koi Palace Dublin、Amakara，以及 Persimmon Place／Hacienda Crossings 餐飲。"],
parks:["Emerald Glen Park and The Wave aquatics centre, Dublin Hills Regional Park, Fallon Sports Park; St. Patrick's Day parade each March.","Emerald Glen Park 與 The Wave 水上中心、Dublin Hills Regional Park、Fallon Sports Park；每年三月聖帕特里克節巡遊。"],
people:["Dublin is a young, fast-growing city; Camp Parks has hosted military units since WWII.","Dublin 是年輕快速增長的城市；Camp Parks 自二戰起駐有軍事單位。"],
biz:["Ross Stores headquarters, Camp Parks, and the Hacienda business parks; Workday is next door in Pleasanton.","Ross Stores 總部、Camp Parks 與 Hacienda 商業園；Workday 在鄰市 Pleasanton。"],
prices:["≈ $1.49M","≈ $755K*","≈ $755K*","*Condo/townhouse combined median, Bay East Oct 2026 (townhouse-heavy); single-family same source.","*公寓／聯排屋合併中位價，Bay East 2026 年 10 月（以聯排屋為主）；獨立屋同源。","https://homesbynitin.com/dublin-ca-housing-market-update-december-2026"],
hoods:[["Dublin Ranch","Master-planned east side: newer homes, parks, golf course.","東部規劃社區：新屋、公園、高爾夫球場。"],["Positano / Jordan Ranch","Newer hillside and valley communities with trails.","較新的山坡與谷地社區，設步道。"],["Schaefer Ranch","Gated hillside homes with views and open space.","有閘山坡住宅，享景觀與開放空間。"],["West Dublin / San Ramon Village","Older homes near BART and St. Patrick Way retail.","BART 與 St. Patrick Way 零售附近的舊屋。"],["Fallon / East Dublin","Newest tracts, condos and townhomes by Fallon Sports Park.","Fallon Sports Park 旁最新屋苑、公寓與聯排屋。"]]},
"union-city":{tag:["BART hub between Fremont and Hayward — diverse and commuter-friendly","Fremont 與 Hayward 之間的 BART 樞紐 — 多元、通勤方便"],
why:["A BART station with future rail connections, Union Landing shopping, diverse communities, and prices below Fremont.","設 BART 站並規劃更多鐵路連接、Union Landing 商場、多元社區，價格低於 Fremont。"],
hist:["Alvarado was briefly Alameda County's seat in the 1850s; Decoto grew with the railroad and sugar-beet factory. The two merged as Union City in 1959.","Alvarado 在 1850 年代曾短暫為 Alameda County 首府；Decoto 隨鐵路與糖甜菜廠發展。兩地 1959 年合併為 Union City。"],
schools:[["New Haven Unified","A- Niche · 7/10","Serves Union City and south Hayward.","服務 Union City 與南 Hayward。"],["James Logan High","8/10","A on Niche; 8/10 GreatSchools.","Niche A；GreatSchools 8/10。"]],
eat:["Chef's Experience China Bistro and the Filipino, Mexican and Asian restaurants around Union Landing and Alvarado Blvd.","Chef's Experience China Bistro，以及 Union Landing 與 Alvarado Blvd 一帶的菲律賓、墨西哥與亞洲餐廳。"],
parks:["Dry Creek Pioneer Regional Park, William Cann Memorial Park, and Coyote Hills Regional Park next door in Fremont.","Dry Creek Pioneer Regional Park、William Cann Memorial Park，以及鄰市 Fremont 的 Coyote Hills。"],
people:["Union City is known for its Filipino-American community and the annual Union City festival life around Alvarado.","Union City 以菲律賓裔社區及 Alvarado 一帶的節慶生活聞名。"],
biz:["No notable headquarters — manufacturing, logistics and Union Landing retail; primarily a commuter city.","沒有知名總部 — 以製造、物流與 Union Landing 零售為主，主要是通勤城市。"],
prices:["≈ $1.42M","≈ $420K","≈ $750K","Redfin median sale prices by type, Oct 2026 trend; condo/townhouse sample is thin — treat as volatile.","Redfin 按類型中位成交價，2026 年 10 月趨勢；公寓／聯排屋樣本少，波動大。","https://www.redfin.com/living-in/CA/Union-City/6/20321"],
hoods:[["Alvarado","Historic old town with Victorians near the creek.","溪邊有維多利亞建築的歷史舊鎮。"],["Decoto","Older homes near BART and James Logan High.","BART 與 James Logan High 附近的舊屋。"],["Seven Hills","Hillside tracts toward Dry Creek park trails.","往 Dry Creek 公園步道的山坡屋苑。"],["Bay Colony / Creekside","Newer planned homes and townhomes on the west side.","西邊較新的規劃住宅與聯排屋。"],["Meridian / Tropics","Established tracts near Union Landing shopping.","Union Landing 商場附近的成熟屋苑。"]]},
"san-leandro":{tag:["Historic downtown, marina shoreline and BART value","歷史市中心、海濱碼頭與 BART 性價比"],
why:["BART to Oakland/SF, a walkable downtown, shoreline trails, and prices well below Oakland's hills or Alameda.","BART 直達 Oakland／三藩市、可步行的市中心、海岸步道，價格遠低於 Oakland 山區或 Alameda。"],
hist:["Part of Rancho San Leandro of the Estudillo family; incorporated in 1872. Cherry orchards and canneries gave way to suburbs, Bayfair mall and today's food-and-drink makers.","原屬 Estudillo 家族的 Rancho San Leandro，1872 年建市。櫻桃園與罐頭廠被郊區、Bayfair 商場及今日的食品飲品製造商取代。"],
schools:[["San Leandro Unified","5/10","District rating on CAASPP-based scale.","CAASPP 基準學區評分 5/10。"],["San Leandro High","4/10","B+/B on Niche; 4/10 GreatSchools — sources differ, visit schools in person.","Niche B+/B；GreatSchools 4/10 — 來源不一，建議親自參觀學校。"]],
eat:["Paradiso, Sons of Liberty Alehouse, Taqueria Los Pericos, plus Drake's and 21st Amendment breweries.","Paradiso、Sons of Liberty Alehouse、Taqueria Los Pericos，以及 Drake's 與 21st Amendment 啤酒廠。"],
parks:["San Leandro Marina and shoreline trail, Lake Chabot nearby; Casa Peralta historic house and the cherry festival tradition.","San Leandro Marina 與海岸步道、鄰近 Lake Chabot；Casa Peralta 歷史宅邸與櫻桃節傳統。"],
people:["The Estudillo family shaped early San Leandro; Ghirardelli's chocolate makers have called it home for decades.","Estudillo 家族塑造了早期 San Leandro；Ghirardelli 朱古力製造商在此落戶數十年。"],
biz:["Ghirardelli Chocolate and Ariat headquarters, plus Kaiser San Leandro Medical Center.","Ghirardelli 朱古力與 Ariat 總部，以及 Kaiser San Leandro 醫療中心。"],
prices:["≈ $890K","≈ $515K","≈ $610K","Redfin median sale prices by type, Oct 2026 trend.","Redfin 按類型中位成交價，2026 年 10 月趨勢。","https://www.redfin.com/living-in/CA/San-Leandro/6/17447"],
hoods:[["Bay-O-Vista","Hillside homes with bay views above the city.","城市上方望海灣的山坡住宅。"],["Estudillo Estates / Broadmoor","Historic, tree-lined streets near downtown and BART.","市中心與 BART 附近的歷史綠樹街道。"],["Washington Manor","Postwar tracts, larger lots, family streets.","戰後屋苑、地段較大、家庭街道。"],["Marina Faire / Mulford Gardens","Homes by the marina, shoreline trail and golf course.","碼頭、海岸步道與高爾夫球場旁的住宅。"],["Old San Leandro","Victorians and cottages around Casa Peralta.","Casa Peralta 一帶的維多利亞屋與小屋。"]]}
,
"san-lorenzo":{tag:["Quiet unincorporated village — entry-level East Bay prices","寧靜的非建制社區 — 東灣入門價格"],
why:["Among the more attainable single-family prices near BART, I-880 and the San Leandro/Hayward job centres, with a village shopping centre.","鄰近 BART、I-880 與 San Leandro／Hayward 就業中心，獨立屋價格較入門，並有村落式購物中心。"],
hist:["Part of Rancho San Leandro. Developer David Bohannon built San Lorenzo Village in the 1940s as a planned community for wartime and postwar families; it remains unincorporated.","原屬 Rancho San Leandro。發展商 David Bohannon 在 1940 年代為戰時與戰後家庭興建規劃社區 San Lorenzo Village；至今仍屬非建制地區。"],
schools:[["San Lorenzo Unified","3/10","District rating on CAASPP-based scale — check by address.","CAASPP 基準學區評分 3/10 — 須按地址查證。"],["Arroyo High","7/10","GreatSchools rating; serves part of the area.","GreatSchools 評分，服務部分地區。"],["San Lorenzo High","3/10","C+ on Niche; 3/10 GreatSchools.","Niche C+；GreatSchools 3/10。"]],
eat:["Family restaurants and bakeries in San Lorenzo Village and along Hesperian Blvd; more choice in San Leandro and Hayward.","San Lorenzo Village 與 Hesperian Blvd 沿線的家庭餐廳餅店；San Leandro 與 Hayward 選擇更多。"],
parks:["San Lorenzo Community Park, the creek trail, and Kennedy Park / Lake Chabot a short drive away.","San Lorenzo Community Park、溪邊步道，短途車程可達 Kennedy Park／Lake Chabot。"],
people:["A classic postwar planned village — its 1940s homes and village green are the local landmark.","典型的戰後規劃村落 — 1940 年代住宅與村落綠地是本地地標。"],
biz:["No notable headquarters — residential community; the school district is a major local employer.","沒有知名總部 — 住宅社區，學區是主要本地僱主。"],
prices:["≈ $830K","Rare","≈ $750K","Homes.com last-12-month medians; condos are rare here, so no reliable condo median.","Homes.com 過去 12 個月中位價；此處公寓罕有，沒有可靠中位價。","https://www.homes.com/local-guide/san-lorenzo-ca/"],
hoods:[["San Lorenzo Village","1940s planned homes around the village centre and park.","村落中心與公園周邊的 1940 年代規劃住宅。"],["Lorenzo Manor","Postwar tracts near Hesperian Blvd.","Hesperian Blvd 附近的戰後屋苑。"],["Bockman / Grant","Established streets toward Hayward and Chabot College.","往 Hayward 與 Chabot College 的成熟街道。"],["Ashland edge","More attainable homes near East 14th St transit (unincorporated Ashland).","East 14th St 交通附近較入門的住宅（非建制 Ashland）。"]]},
"alameda":{tag:["Island city — Victorians, beach, and a walkable Park Street","島上城市 — 維多利亞建築、海灘與可步行的 Park Street"],
why:["Small-town island feel minutes from Oakland, strong schools, Crown Beach, ferry service to San Francisco, and historic architecture.","距 Oakland 數分鐘的小鎮島嶼氣息、優質學校、Crown Beach、往三藩市渡輪與歷史建築。"],
hist:["Part of Rancho San Antonio; incorporated in 1854 and cut into an island by the tidal canal in 1902. Naval Air Station Alameda operated 1940–1997; its runways are now Alameda Point redevelopment.","原屬 Rancho San Antonio，1854 年建市，1902 年潮汐運河將其變成島嶼。Alameda 海軍航空站 1940–1997 年運作，跑道現為 Alameda Point 重建區。"],
schools:[["Alameda Unified","A Niche","Among the East Bay's top districts on Niche.","Niche 東灣頂尖學區之一。"],["Alameda High","10/10","A+ on Niche; 10/10 in local school guides.","Niche A+；本地學校指南 10/10。"],["Encinal Jr/Sr High","7/10","West End comprehensive high school.","西區綜合高中。"]],
eat:["Burma Superstar, Trabocco, East End and Speisekammer on Park Street; Webster Street's Asian dining row.","Park Street 的 Burma Superstar、Trabocco、East End、Speisekammer；Webster Street 亞洲餐飲街。"],
parks:["Crown Memorial State Beach, Crab Cove, Shoreline Park; USS Hornet Museum, Alameda Theatre, St. George Spirits and Faction Brewing at Alameda Point.","Crown Memorial State Beach、Crab Cove、Shoreline Park；USS Hornet 博物館、Alameda Theatre、Alameda Point 的 St. George Spirits 與 Faction Brewing。"],
people:["Baseball Hall of Famer Willie Stargell lived in Alameda; Jim Morrison spent part of his childhood here with his Navy family.","棒球名人堂球員 Willie Stargell 曾居 Alameda；Jim Morrison 童年部分時間隨海軍家庭在此生活。"],
biz:["Abbott Diabetes Care, Exelixis and Wind River are large Alameda employers; ferry and Posey Tube link to Oakland/SF jobs.","Abbott Diabetes Care、Exelixis、Wind River 是 Alameda 大型僱主；渡輪與 Posey Tube 連接 Oakland／三藩市職位。"],
prices:["≈ $1.41M","≈ $705K","≈ $860K","Redfin median sale prices by type, Oct 2026 trend.","Redfin 按類型中位成交價，2026 年 10 月趨勢。","https://www.redfin.com/living-in/CA/Alameda/6/117"],
hoods:[["Gold Coast","Grand Victorians and mansions near Franklin Park.","Franklin Park 附近的宏偉維多利亞大宅。"],["East End / Park Street","Walkable to dining, theatre and Alameda High.","可步行至餐飲、戲院與 Alameda High。"],["West End / Webster","More attainable homes, College of Alameda, ferry nearby.","較入門住宅、College of Alameda、渡輪在附近。"],["Bay Farm Island / Harbor Bay","Planned lagoons, townhomes and the ferry terminal.","規劃湖景、聯排屋與渡輪碼頭。"],["Fernside / Edison","Established family streets near Lincoln Park.","Lincoln Park 附近的成熟家庭街道。"],["Alameda Point","New homes on the former naval air station, bay views.","前海軍航空站上的新屋，享海灣景觀。"]]},
"oakland-hills":{tag:["Montclair village, redwood parks and bay views above Oakland","Montclair 村落、紅木公園與 Oakland 上方的海灣景觀"],
why:["Views, trails and village shopping in Montclair, with Oakland's dining and BART below — note this is a set of Oakland neighbourhoods, not a separate city.","Montclair 的景觀、步道與村落商店，山下是 Oakland 餐飲與 BART — 注意這是 Oakland 的社區群，並非獨立城市。"],
hist:["Ohlone land in Rancho San Antonio of the Peralta family. Redwoods were logged in the 1800s; streetcar suburbs followed. The 1991 Oakland Hills firestorm reshaped building and insurance rules — always check fire-zone costs.","原為 Ohlone 土地，屬 Peralta 家族的 Rancho San Antonio。1800 年代紅木被砍伐，其後發展電車郊區。1991 年 Oakland Hills 大火改變了建築與保險規則 — 務必查火災區成本。"],
schools:[["Oakland Unified","3/10 district","District-wide rating is low, but Hills schools are its strongest pocket — verify by address.","全區評分偏低，但山區學校是其中最強的一群 — 須按地址查證。"],["Chabot Elementary","10/10","Rockridge/Hills elementary with top rating.","Rockridge／山區小學，評分頂尖。"],["Skyline High / Oakland Tech","B+ / A Niche","Skyline serves much of the Hills; Oakland Tech (adjacent) is A on Niche, 8/10 GreatSchools.","Skyline 服務大部分山區；鄰近的 Oakland Tech 為 Niche A、GreatSchools 8/10。"]],
eat:["Italian Colors, Daughter Thai and Perle in Montclair Village; Rockridge's College Ave dining just below.","Montclair Village 的 Italian Colors、Daughter Thai、Perle；山下 Rockridge 的 College Ave 餐飲。"],
parks:["Joaquin Miller Park, Redwood Regional Park, Lake Temescal, Sibley Volcanic Preserve; Chabot Space & Science Center.","Joaquin Miller Park、Redwood Regional Park、Lake Temescal、Sibley Volcanic Preserve；Chabot 太空科學中心。"],
people:["Writer Jack London and Gertrude Stein are Oakland icons; the Hills drew artists and architects for a century.","作家 Jack London 與 Gertrude Stein 是 Oakland 代表人物；山區百年來吸引藝術家與建築師。"],
biz:["Residential hills; below in Oakland are Kaiser Permanente, Clorox and PG&E headquarters.","山區以住宅為主；山下 Oakland 有 Kaiser Permanente、Clorox、PG&E 總部。"],
prices:["≈ $1.61M","Rare in Hills","Rare in Hills","Redfin North Hills single-family median, 3 months ending Jun 2026. Condos/townhouses are rare in the Hills (citywide Oakland condo ≈ $495K is not a Hills figure).","Redfin North Hills 獨立屋中位價，截至 2026 年 6 月三個月。山區公寓／聯排屋罕有（Oakland 全市公寓約 $495K 並非山區數字）。","https://theledererteam.com/blog/buying-in-the-oakland-hills-fire-zones-insurance-and-what-to-check-first"],
hoods:[["Montclair","Village shops, Sunday farmers market, Eichler and traditional homes.","村落商店、週日農夫市集、Eichler 與傳統住宅。"],["Piedmont Pines / Skyline-Hillcrest","View homes along Skyline Blvd by the regional parks.","Skyline Blvd 沿線望景住宅，鄰近區域公園。"],["Crocker Highlands / Oakmore","Historic streets above Lake Merritt and Glenview dining.","Lake Merritt 與 Glenview 餐飲上方的歷史街道。"],["Sequoyah / Grass Valley","Larger lots and golf-course edges in the southeast hills.","東南山區地段較大，鄰近高爾夫球場。"],["Glenview","Craftsman homes and Park Blvd restaurants below the hills.","山下的 Craftsman 住宅與 Park Blvd 餐廳。"]]},
"piedmont":{tag:["Prestige enclave inside Oakland — top schools, no commercial core","Oakland 內的尊貴飛地 — 頂尖學校、沒有商業中心"],
why:["Piedmont Unified schools, grand architecture, Piedmont Park, and a quiet residential feel surrounded by Oakland amenities.","Piedmont Unified 學校、宏偉建築、Piedmont Park，以及被 Oakland 便利包圍的寧靜住宅氣息。"],
hist:["Part of Rancho San Antonio. Piedmont incorporated in 1907 largely to avoid annexation by Oakland, preserving its residential character and own school district.","原屬 Rancho San Antonio。Piedmont 1907 年建市，主要是避免被 Oakland 兼併，保留住宅特色與自有學區。"],
schools:[["Piedmont Unified","A+ Niche","#1 East Bay district in Niche's Bay Area list.","Niche 灣區名單中東灣第一學區。"],["Piedmont High","9/10","A+ on Niche; 9/10 in local guides.","Niche A+；本地指南 9/10。"]],
eat:["Little dining inside Piedmont itself — Piedmont Ave and Grand Ave in Oakland, just outside the border, are the restaurant rows.","Piedmont 境內餐飲很少 — 邊界外的 Oakland Piedmont Ave 與 Grand Ave 是餐飲街。"],
parks:["Piedmont Park and Exedra, Blair Park, Hampton Park; Oakland's Lake Merritt and Rose Garden nearby.","Piedmont Park 與 Exedra、Blair Park、Hampton Park；鄰近 Oakland 的 Lake Merritt 與玫瑰園。"],
people:["A century of Bay Area business and civic families have called Piedmont home; its estates date to the early 1900s.","百年來灣區商界與公民領袖家庭以 Piedmont 為家；莊園多建於 1900 年代初。"],
biz:["No headquarters or commercial corridors — purely residential by design.","沒有總部或商業走廊 — 設計上純住宅。"],
prices:["≈ $2.80–2.83M","Rare / none","≈ $1.03M*","Redfin/Homes.com medians, Oct 2026 / last 12 months; *townhouse sample is very small. Condos essentially do not exist here.","Redfin／Homes.com 中位價，2026 年 10 月／過去 12 個月；*聯排屋樣本極少。此處基本上沒有公寓。","https://www.homes.com/local-guide/piedmont-ca/"],
hoods:[["Central Piedmont","Grand homes around Piedmont Park and the Exedra.","Piedmont Park 與 Exedra 周邊的大宅。"],["Blair Park / Moraga Ave","Hillside homes by Blair Park and the canyon.","Blair Park 與峽谷旁的山坡住宅。"],["Piedmont Hills","View homes on the Oakland hills border.","Oakland 山區邊界的望景住宅。"],["Hampton / Sea View","Established streets near Hampton Park and schools.","Hampton Park 與學校附近的成熟街道。"],["Wildwood","Quieter streets toward Grand Ave dining.","往 Grand Ave 餐飲的寧靜街道。"]]},
"berkeley":{tag:["UC Berkeley, Gourmet Ghetto and hillside views","加州大學柏克萊分校、美食區與山坡景觀"],
why:["The university, food scene, BART, progressive culture, and hillside homes with bay views — plus top-rated public schools.","大學、美食、BART、進步文化、望海灣的山坡住宅，以及頂尖公立學校。"],
hist:["Ohlone land in Rancho San Antonio. UC Berkeley opened in 1868; the city incorporated in 1878 and named for philosopher George Berkeley. The 1964 Free Speech Movement and 1960s food revolution (Chez Panisse, 1971) shaped its identity.","原為 Ohlone 土地，屬 Rancho San Antonio。加州大學柏克萊分校 1868 年開校，城市 1878 年建市，以哲學家 George Berkeley 命名。1964 年言論自由運動與 1960 年代美食革命（Chez Panisse，1971）塑造其身份。"],
schools:[["Berkeley Unified","A+ Niche","One district for the whole city.","全市單一學區。"],["Berkeley High","8–9/10","A+ on Niche; GreatSchools 8/10, local guides 9/10 — sources differ.","Niche A+；GreatSchools 8/10、本地指南 9/10 — 來源不一。"]],
eat:["Chez Panisse in the Gourmet Ghetto, Comal, Gather, Ippuku, and Fourth Street dining.","美食區的 Chez Panisse、Comal、Gather、Ippuku 與 Fourth Street 餐飲。"],
parks:["Tilden Regional Park, Berkeley Rose Garden, Indian Rock, Aquatic Park; BAMPFA art museum, Lawrence Hall of Science.","Tilden Regional Park、Berkeley 玫瑰園、Indian Rock、Aquatic Park；BAMPFA 藝術博物館、Lawrence Hall of Science。"],
people:["Alice Waters, Kamala Harris (raised in Berkeley), Steve Wozniak (UC Berkeley) and physicist J. Robert Oppenheimer.","Alice Waters、Kamala Harris（在 Berkeley 成長）、Steve Wozniak（加州大學柏克萊）與物理學家 J. Robert Oppenheimer。"],
biz:["UC Berkeley and Lawrence Berkeley National Laboratory dominate; Bayer's Berkeley campus and Fourth Street retail add jobs.","加州大學柏克萊與 Lawrence Berkeley 國家實驗室為主；Bayer Berkeley 園區與 Fourth Street 零售亦提供職位。"],
prices:["≈ $1.77M","≈ $850K","≈ $1.59M*","Redfin median sale prices by type, Oct 2026 trend; *townhouse stock is tiny and volatile.","Redfin 按類型中位成交價，2026 年 10 月趨勢；*聯排屋存量極少、波動大。","https://www.redfin.com/living-in/CA/Berkeley/6/1590"],
hoods:[["North Berkeley / Gourmet Ghetto","Craftsman homes, Chez Panisse, Monterey Market.","Craftsman 住宅、Chez Panisse、Monterey Market。"],["Elmwood / Claremont","Village shops on College Ave, Claremont Hotel above.","College Ave 村落商店，上方有 Claremont Hotel。"],["Thousand Oaks","Hillside streets, Solano Ave dining, Indian Rock.","山坡街道、Solano Ave 餐飲、Indian Rock。"],["Berkeley Hills / Panoramic","View homes above the university and Tilden Park.","大學與 Tilden Park 上方的望景住宅。"],["West Berkeley / Fourth Street","Industrial-chic condos, breweries and design shops.","工業風公寓、啤酒廠與設計商店。"],["Southside / Telegraph","Student energy by campus; condos and co-ops.","校園旁的學生活力；公寓與合作住宅。"]]},
"el-cerrito":{tag:["Two BART stations, hillside views and a small-city feel north of Berkeley","兩個 BART 站、山坡景觀，Berkeley 以北的小城市氣息"],
why:["Buyers come for two BART stations (El Cerrito Plaza and del Norte), bay and Golden Gate views from the hills, the Ohlone Greenway, and prices below neighbouring Berkeley and Albany.","買家看重兩個 BART 站（El Cerrito Plaza 與 del Norte）、山上望海灣與金門大橋的景觀、Ohlone Greenway，以及低於鄰近 Berkeley 與 Albany 的樓價。"],
hist:["Ohlone land within Rancho San Pablo. Settled by 1906 San Francisco earthquake refugees as Rust, after first postmaster William F. Rust; renamed El Cerrito — 'the little hill', for Albany Hill — in 1916 and incorporated in 1917. It grew fast during and after World War II and called itself the 'City of Homes'.","原為 Ohlone 土地，屬 Rancho San Pablo。1906 年三藩市地震難民在此定居，初名 Rust（源自首任郵政局長 William F. Rust）；1916 年改名 El Cerrito（西班牙文「小山」，指 Albany Hill），1917 年建市。二戰期間及戰後迅速發展，自稱「City of Homes」。"],
schools:[["Madera Elementary","10/10","B+ on Niche; 10/10 GreatSchools — the city's top-rated elementary school.","Niche B+；GreatSchools 10/10 — 全市評分最高的小學。"],["El Cerrito High","7/10","B+ on Niche; 7/10 GreatSchools.","Niche B+；GreatSchools 7/10。"],["Fairmont & Harding Elementary","6/10","Both 6/10 GreatSchools; Fred T. Korematsu Middle is 5/10. All are in West Contra Costa Unified — verify assignment by address.","兩校均為 GreatSchools 6/10；Fred T. Korematsu Middle 為 5/10。全部屬 West Contra Costa Unified — 須按地址核實派位。"]],
eat:["Fatapple's Restaurant & Bakery, Noodles Fresh, El Mono (Peruvian), Los Moles Beer Garden and the San Pablo Ave dining row; El Cerrito Natural Grocery is a local institution.","Fatapple's Restaurant & Bakery、Noodles Fresh、El Mono（秘魯菜）、Los Moles Beer Garden 與 San Pablo Ave 餐飲街；El Cerrito Natural Grocery 是本地老字號。"],
parks:["Hillside Natural Area, Cerrito Vista Park and Swim Center, Arlington Park, the Ohlone Greenway, and Wildcat Canyon Regional Park next door; the restored Cerrito Theater (1937) shows films with dinner. There is no major museum in town — Berkeley's BAMPFA and Lawrence Hall of Science are minutes away.","Hillside Natural Area、Cerrito Vista Park 與游泳中心、Arlington Park、Ohlone Greenway，以及鄰旁的 Wildcat Canyon Regional Park；修復後的 Cerrito Theater（1937）可邊食飯邊睇戲。市內沒有大型博物館 — Berkeley 的 BAMPFA 與 Lawrence Hall of Science 數分鐘可達。"],
people:["Creedence Clearwater Revival formed here in 1959 — John Fogerty grew up in El Cerrito and attended El Cerrito High.","Creedence Clearwater Revival 1959 年在此組成 — John Fogerty 在 El Cerrito 成長，就讀 El Cerrito High。"],
biz:["No large corporate headquarters — West Contra Costa Unified School District, the City of El Cerrito, and El Cerrito Plaza / San Pablo Ave retail are the main local employers; most residents commute by BART to Berkeley, Oakland and San Francisco.","沒有大型企業總部 — West Contra Costa Unified 學區、El Cerrito 市政府，以及 El Cerrito Plaza／San Pablo Ave 零售業是主要本地僱主；多數居民乘 BART 通勤往 Berkeley、Oakland 與三藩市。"],
prices:["≈ $1.14M","≈ $772K","≈ $775K","Redfin median sale prices by type, three months ending Oct 2026.","Redfin 按類型中位成交價，截至 2026 年 10 月三個月。","https://www.redfin.com/living-in/CA/El-Cerrito/6/5618"],
hoods:[["El Cerrito Hills","Winding hillside streets, mid-century and ranch homes, bay and Golden Gate views, Hillside Natural Area trails.","蜿蜒山坡街道、世紀中期與平房住宅、海灣與金門大橋景觀、Hillside Natural Area 步道。"],["Mira Vista","North-end period homes — 1920s–30s English cottage, Prairie and Spanish revival — near Mira Vista Golf & Country Club.","北端年代住宅 — 1920–30 年代英式小屋、Prairie 與西班牙復興風格 — 鄰近 Mira Vista 高爾夫鄉村俱樂部。"],["Fairmount / Plaza","Central flats around Fairmount Ave and El Cerrito Plaza BART; bungalows and condos, the most walkable part of town.","Fairmount Ave 與 El Cerrito Plaza BART 一帶的中央平地；平房與公寓，全市最適合步行的地區。"],["Del Norte","North end around El Cerrito del Norte BART and Cutting Blvd; postwar homes, condos and a major bus hub.","El Cerrito del Norte BART 與 Cutting Blvd 一帶的北端；戰後住宅、公寓與主要巴士樞紐。"],["Midtown / San Pablo Ave","California bungalows along the main commercial corridor, with Ohlone Greenway access.","主要商業走廊沿線的加州平房，方便前往 Ohlone Greenway。"],["St. Jerome / South End","Quiet bungalow grid near the Albany line and Solano Ave shops.","鄰近 Albany 邊界與 Solano Ave 商店的寧靜平房區。"]]},
"daly-city":{tag:["Fog, Serramonte and a large Filipino community by San Francisco","霧景、Serramonte 與鄰近三藩市的龐大菲律賓社區"],
why:["BART and proximity to San Francisco at lower prices, Serramonte shopping, and strong Filipino and Asian dining and groceries.","BART 與鄰近三藩市但價格較低、Serramonte 購物，以及豐富的菲律賓與亞洲餐飲超市。"],
hist:["Named for dairy farmer John Daly. Incorporated in 1911 after 1906 earthquake refugees settled here; Henry Doelger's postwar Westlake became a model suburb.","以乳牛農夫 John Daly 命名。1906 年地震難民在此定居後於 1911 年建市；Henry Doelger 戰後的 Westlake 成為模範郊區。"],
schools:[["Jefferson Elementary (K-8)","6/10","CAASPP-based district rating.","CAASPP 基準學區評分。"],["Jefferson Union HSD","7/10","CAASPP-based district rating.","CAASPP 基準學區評分。"],["Westmoor High","7/10","A- on Niche; 7/10 GreatSchools.","Niche A-；GreatSchools 7/10。"]],
eat:["Koi Palace dim sum, Boulevard Cafe, and Filipino bakeries and restaurants around Serramonte and Mission Street.","Koi Palace 點心、Boulevard Cafe，以及 Serramonte 與 Mission Street 一帶的菲律賓餅店餐廳。"],
parks:["Mussel Rock Park, Thornton Beach and the coastal bluffs; Cow Palace arena sits on the SF border.","Mussel Rock Park、Thornton Beach 與海岸懸崖；Cow Palace 場館位於三藩市邊界。"],
people:["NFL coach and broadcaster John Madden grew up in Daly City.","NFL 教練兼評述員 John Madden 在 Daly City 成長。"],
biz:["Seton Medical Center is a major employer; most residents commute to San Francisco and the Peninsula.","Seton Medical Center 是主要僱主；多數居民通勤往三藩市與半島。"],
prices:["≈ $1.27M","≈ $615K","≈ $1.05M","Redfin median sale prices by type, Oct 2026 trend.","Redfin 按類型中位成交價，2026 年 10 月趨勢。","https://www.redfin.com/living-in/CA/Daly-City/6/4636"],
hoods:[["Westlake","Doelger postwar homes, Westlake Shopping Center, fog and charm.","Doelger 戰後住宅、Westlake 購物中心、霧景與魅力。"],["Serramonte / St. Francis","Tracts and condos by Serramonte Center and BART.","Serramonte Center 與 BART 旁的屋苑與公寓。"],["Crocker / Original Daly City","Older homes at the Top of the Hill near Mission St.","Mission St 附近山頂的舊屋。"],["Bayshore","Homes by the Cow Palace and SF border.","Cow Palace 與三藩市邊界旁的住宅。"],["Southern Hills","Newer tracts toward Colma and the cemeteries' green space.","往 Colma 的較新屋苑，鄰近墓園綠地。"]]},
"san-francisco":{tag:["The Bay's cultural core — neighbourhoods, food and fog","灣區文化核心 — 社區、美食與霧"],
why:["Jobs, transit, culture and dining in a compact city; buyers trade space for walkability and neighbourhood character.","緊湊城市內的職位、交通、文化與餐飲；買家以空間換取步行便利與社區特色。"],
hist:["Yelamu Ohlone land; Mission Dolores founded in 1776, Gold Rush boom from 1849, cable cars in 1873, devastating 1906 earthquake and fire, Golden Gate Bridge in 1937, and successive tech booms.","原為 Yelamu Ohlone 土地；Mission Dolores 1776 年建立，1849 年淘金熱，1873 年纜車，1906 年大地震與大火，1937 年金門大橋，其後多次科技熱潮。"],
schools:[["San Francisco Unified","Mixed","Quality varies widely by school; assignment is by lottery/preference — research carefully.","學校質素差異大；派位以抽籤／志願為主，須仔細研究。"],["Lowell High","9/10","Selective-admission; A+ on Niche, 9/10 GreatSchools.","擇優錄取；Niche A+、GreatSchools 9/10。"],["Ruth Asawa SOTA","10/10","Arts high school; A on Niche, 10/10 GreatSchools.","藝術高中；Niche A、GreatSchools 10/10。"]],
eat:["State Bird Provisions, Mister Jiu's, House of Prime Rib, Swan Oyster Depot, La Taqueria — a world-class food city.","State Bird Provisions、Mister Jiu's、House of Prime Rib、Swan Oyster Depot、La Taqueria — 世界級美食城市。"],
parks:["Golden Gate Park, Presidio, Dolores Park, Ocean Beach; de Young, SFMOMA, Exploratorium, California Academy of Sciences.","Golden Gate Park、Presidio、Dolores Park、Ocean Beach；de Young、SFMOMA、Exploratorium、加州科學院。"],
people:["Tony Bennett, Robin Williams, Kamala Harris (former DA), and generations of artists, chefs and founders.","Tony Bennett、Robin Williams、Kamala Harris（前地方檢察官），以及歷代藝術家、廚師與創辦人。"],
biz:["Salesforce, Uber, Airbnb, Wells Fargo, Gap, Levi Strauss and Visa headquarters.","Salesforce、Uber、Airbnb、Wells Fargo、Gap、Levi Strauss、Visa 總部。"],
prices:["≈ $2.05–2.12M","≈ $1.25–1.35M","≈ $1.23M*","MLS medians Nov 2025–Oct 2026 / Redfin May 2026; *townhouses are rare (34 sales).","MLS 中位價 2025 年 11 月至 2026 年 10 月／Redfin 2026 年 5 月；*聯排屋罕有（34 宗成交）。","https://www.turbohome.com/learn/mortgage-payment/california/san-francisco"],
hoods:[["Mission / Bernal Heights","Murals, taquerias, Dolores Park, Victorian flats.","壁畫、墨西哥餐廳、Dolores Park、維多利亞單位。"],["Noe Valley","Village main street, family homes, stroller-friendly.","村落主街、家庭住宅、適合嬰兒車。"],["Richmond / Sunset","Fog, Golden Gate Park, Ocean Beach, Asian dining.","霧、Golden Gate Park、Ocean Beach、亞洲餐飲。"],["Marina / Pacific Heights","Bay views, grand homes, Fort Mason and the Presidio.","海灣景觀、大宅、Fort Mason 與 Presidio。"],["Hayes Valley","Boutiques, restaurants and performing arts.","精品店、餐廳與表演藝術。"],["Potrero Hill / Dogpatch","Sunny slope, bay views, design and biotech edges.","陽光山坡、海灣景觀、設計與生物科技邊緣。"]]},
"menlo-park":{tag:["Meta, Sand Hill venture capital and village downtown","Meta、Sand Hill 創投與村落市中心"],
why:["Meta and venture-capital jobs, top west-side schools, a charming Santa Cruz Ave downtown, and Caltrain.","Meta 與創投職位、西區頂尖學校、迷人的 Santa Cruz Ave 市中心與 Caltrain。"],
hist:["Part of Rancho de las Pulgas. Two Irishmen named it for Menlo, Ireland, in the 1850s; incorporated in 1927. SRI and Sand Hill Road venture capital grew beside Stanford.","原屬 Rancho de las Pulgas。1850 年代兩名愛爾蘭人以愛爾蘭 Menlo 命名，1927 年建市。SRI 與 Sand Hill Road 創投在史丹佛旁發展。"],
schools:[["Menlo Park City ESD (west)","10/10","CAASPP-based district rating.","CAASPP 基準學區評分。"],["Las Lomitas ESD (west)","10/10","CAASPP-based district rating.","CAASPP 基準學區評分。"],["Sequoia Union HSD","9/10","Menlo-Atherton High serves most of the city.","Menlo-Atherton High 服務大部分城市。"],["Ravenswood City ESD (east)","Lower-rated","East of US-101; check by address.","US-101 以東；須按地址查證。"]],
eat:["Flea Street Cafe, Camper, Left Bank, and Santa Cruz Ave cafes; Madera at Rosewood nearby.","Flea Street Cafe、Camper、Left Bank 與 Santa Cruz Ave 咖啡店；鄰近 Rosewood 的 Madera。"],
parks:["Bedwell Bayfront Park, Burgess Park, Allied Arts Guild gardens; Stanford and SLAC next door.","Bedwell Bayfront Park、Burgess Park、Allied Arts Guild 花園；鄰旁史丹佛與 SLAC。"],
people:["Grateful Dead's Jerry Garcia lived in Menlo Park in the early 1960s; Sand Hill Road financed generations of tech founders.","Grateful Dead 的 Jerry Garcia 1960 年代初居 Menlo Park；Sand Hill Road 資助了歷代科技創辦人。"],
biz:["Meta headquarters at 1 Hacker Way, plus Sand Hill Road venture firms and SRI International.","Meta 總部（1 Hacker Way），以及 Sand Hill Road 創投公司與 SRI International。"],
prices:["≈ $3.82M","≈ $1.05M","≈ $2.30M","Redfin median sale prices by type, Oct 2026 trend.","Redfin 按類型中位成交價，2026 年 10 月趨勢。","https://www.redfin.com/living-in/CA/Menlo-Park/6/11961"],
hoods:[["Sharon Heights","Hillside homes and condos by Sharon Heights Golf & Country Club.","Sharon Heights 高爾夫鄉村俱樂部旁的山坡住宅與公寓。"],["Allied Arts / Downtown","Historic homes walkable to Santa Cruz Ave.","可步行至 Santa Cruz Ave 的歷史住宅。"],["Willows / Felton Gables","Leafy family streets near Burgess Park.","Burgess Park 附近的綠樹家庭街道。"],["Linfield Oaks / Suburban Park","Mid-century tracts, more attainable west-side entry.","世紀中期屋苑，西區較入門的選擇。"],["Belle Haven","East of 101 by Meta; more attainable, Ravenswood schools.","101 以東 Meta 旁；較入門，屬 Ravenswood 學區。"]]},
"los-altos-hills":{tag:["Estate lots, privacy and trails — no commercial corridors","莊園地段、私隱與步道 — 沒有商業走廊"],
why:["One-acre-plus lots, top schools, equestrian trails and privacy minutes from Palo Alto, Los Altos and Silicon Valley employers.","一英畝以上地段、頂尖學校、馬術步道與私隱，數分鐘達 Palo Alto、Los Altos 與矽谷僱主。"],
hist:["Ohlone land in Rancho La Purísima Concepción. Incorporated in 1956 specifically to preserve low-density, rural character — minimum one-acre lots and no commercial zoning.","原為 Ohlone 土地，屬 Rancho La Purísima Concepción。1956 年建市正是為保留低密度鄉郊特色 — 最少一英畝地段、沒有商業分區。"],
schools:[["Los Altos ESD (K-8)","10/10","CAASPP-based district rating for most of town.","全鎮大部分地區 CAASPP 基準評分 10/10。"],["Mountain View–Los Altos HSD","A+ Niche","Los Altos High is A+ on Niche.","Los Altos High 獲 Niche A+。"],["Palo Alto Unified (north slice)","A+ Niche","Northern edge addresses attend PAUSD — verify by address.","北緣地址屬 PAUSD — 須按地址查證。"]],
eat:["No restaurants in town by design — downtown Los Altos and Palo Alto dining are minutes away.","鎮內按設計沒有餐廳 — Los Altos 市中心與 Palo Alto 餐飲數分鐘可達。"],
parks:["Byrne Preserve, Westwind Community Barn, Purissima Creek and the town path network; Foothill College campus.","Byrne Preserve、Westwind Community Barn、Purissima Creek 與全鎮步道網絡；Foothill College 校園。"],
people:["A discreet address for tech executives and founders who want land and privacy near Stanford.","希望在史丹佛附近擁有土地與私隱的科技高管與創辦人的低調地址。"],
biz:["No commercial employers by design; Foothill College is the notable institution.","按設計沒有商業僱主；Foothill College 是主要機構。"],
prices:["≈ $5.53M","None","None","SCCAOR Year-End 2025 single-family median; there is effectively no condo/townhouse market here.","SCCAOR 2025 年終獨立屋中位價；此處基本上沒有公寓／聯排屋市場。","https://www.sccaor.com/wp-content/uploads/2026/01/2025.pdf"],
hoods:[["Purissima Hills","Estate homes by Byrne Preserve and Westwind Barn.","Byrne Preserve 與 Westwind Barn 旁的莊園住宅。"],["Elena / Robleda","Classic hillside estates with valley views.","望山谷景觀的經典山坡莊園。"],["North Los Altos Hills","PAUSD addresses toward Palo Alto and Foothill Expressway.","往 Palo Alto 與 Foothill Expressway 的 PAUSD 地址。"],["Central / Mora","Larger parcels, orchards and equestrian properties.","較大地塊、果園與馬術物業。"]]},
"atherton":{tag:["One-acre estates, top schools and quiet lanes by Stanford", "一英畝莊園、頂尖學校與史丹佛旁的寧靜街道"],
why:["Buyers come for one-acre minimum lots, privacy, Las Lomitas and Menlo Park City schools, and minutes to Sand Hill Road, Meta and Stanford — with no commercial strip at all.", "買家看重最少一英畝地段、私隱、Las Lomitas 與 Menlo Park City 學校，以及數分鐘達 Sand Hill Road、Meta 與史丹佛 — 鎮內完全沒有商業街。"],
hist:["Ohlone land in Rancho de las Pulgas. Named for Faxon Dean Atherton, a Chilean-born merchant who bought land here in the 1860s; incorporated in 1923 to keep one-acre lots and a rural, residential character.", "原為 Ohlone 土地，屬 Rancho de las Pulgas。以 1860 年代在此置地的智利裔商人 Faxon Dean Atherton 命名；1923 年建鎮，以保留一英畝地段與鄉郊住宅特色。"],
schools:[["Las Lomitas Elementary", "10/10", "A+ on Niche; 10/10 GreatSchools.", "Niche A+；GreatSchools 10/10。"], ["Encinal / Laurel Elementary (Menlo Park City)", "9–10/10", "West-side Atherton addresses; verify by address.", "Atherton 西區地址；須按地址核實。"], ["Menlo-Atherton High", "8/10", "A+ on Niche; 8/10 GreatSchools.", "Niche A+；GreatSchools 8/10。"]],
eat:["No restaurants in town by design — downtown Menlo Park's Santa Cruz Ave and Palo Alto dining are minutes away.", "鎮內按設計沒有餐廳 — Menlo Park 市中心 Santa Cruz Ave 與 Palo Alto 餐飲數分鐘可達。"],
parks:["Holbrook-Palmer Park, the Atherton library and heritage trees; the Bay Trail and Stanford Dish trails are nearby.", "Holbrook-Palmer Park、Atherton 圖書館與古樹；鄰近 Bay Trail 與史丹佛 Dish 步道。"],
people:["Long a home of tech and finance founders; Sacred Heart Schools and Menlo School draw families from across the Peninsula.", "長期是科技與金融創辦人的居所；Sacred Heart Schools 與 Menlo School 吸引半島各地的家庭。"],
biz:["No large employers in town — Sand Hill Road venture capital, Meta and Stanford are the nearby job centres.", "鎮內沒有大型僱主 — Sand Hill Road 創投、Meta 與史丹佛是鄰近就業中心。"],
prices:["≈ $10.70M", "None", "None", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["West Atherton", "Largest lots toward I-280 and the Menlo Park City school side.", "往 I-280 的最大地段，屬 Menlo Park City 學區一側。"], ["Lindenwood", "Leafy streets near Holbrook-Palmer Park and the library.", "Holbrook-Palmer Park 與圖書館附近的綠樹街道。"], ["Atherton Station / East", "Closer to El Camino Real and Menlo Park Caltrain.", "較近 El Camino Real 與 Menlo Park Caltrain 站。"], ["Fair Oaks / North", "Near the Redwood City line, Las Lomitas schools.", "鄰近 Redwood City 邊界，屬 Las Lomitas 學區。"]]},
"belmont":{tag:["Hillside homes, top schools and a Caltrain station", "山坡住宅、頂尖學校與 Caltrain 站"],
why:["Buyers come for Carlmont High and Belmont-Redwood Shores schools, bay views from the hills, Caltrain, and prices below San Carlos and Burlingame.", "買家看重 Carlmont High 與 Belmont-Redwood Shores 學校、山上望海灣景觀、Caltrain，以及低於 San Carlos 與 Burlingame 的樓價。"],
hist:["Ohlone land in Rancho de las Pulgas; the Ralston Hall estate of banker William Ralston anchored the area in the 1860s. Incorporated in 1926 and grew as a Peninsula suburb after World War II.", "原為 Ohlone 土地，屬 Rancho de las Pulgas；銀行家 William Ralston 1860 年代的 Ralston Hall 莊園是早期核心。1926 年建市，二戰後發展為半島郊區。"],
schools:[["Central Elementary", "10/10", "Top-percentile CAASPP scores in the county.", "CAASPP 成績屬全縣最高百分位。"], ["Ralston Intermediate", "10/10", "Among the county's highest-ranked middle schools.", "全縣排名最高的初中之一。"], ["Carlmont High", "10/10", "A+ on Niche; 10/10 GreatSchools.", "Niche A+；GreatSchools 10/10。"]],
eat:["Ralston Ave and El Camino dining — Vivace, Iron Gate and local cafes; San Carlos' Laurel Street is next door.", "Ralston Ave 與 El Camino 餐飲 — Vivace、Iron Gate 與本地咖啡店；鄰旁 San Carlos 的 Laurel Street。"],
parks:["Twin Pines Park, Water Dog Lake, Hidden Canyon and Hallmark Park trails; Ralston Hall at Notre Dame de Namur.", "Twin Pines Park、Water Dog Lake、Hidden Canyon 與 Hallmark Park 步道；Notre Dame de Namur 的 Ralston Hall。"],
people:["Banker William Ralston built Ralston Hall here; Notre Dame de Namur University has been in Belmont since 1923.", "銀行家 William Ralston 在此興建 Ralston Hall；Notre Dame de Namur 大學自 1923 年設於 Belmont。"],
biz:["Notre Dame de Namur University, the City of Belmont and El Camino retail; most residents commute to Redwood City, San Mateo and Silicon Valley.", "Notre Dame de Namur 大學、Belmont 市政府與 El Camino 零售業；多數居民通勤往 Redwood City、San Mateo 與矽谷。"],
prices:["≈ $2.38M", "≈ $1.20M", "≈ $1.48M", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Belmont Hills / Country Club", "Winding hillside streets, bay views, larger lots.", "蜿蜒山坡街道、海灣景觀、較大地段。"], ["Central / Twin Pines", "Flat, walkable streets near Ralston Ave and the park.", "Ralston Ave 與公園附近平坦宜步行的街道。"], ["Sterling Downs", "Postwar tracts east of El Camino, near Caltrain.", "El Camino 以東的戰後屋苑，鄰近 Caltrain。"], ["Homeview / Cipriani", "Family streets toward San Carlos and Carlmont.", "往 San Carlos 與 Carlmont 的家庭街道。"]]},
"brisbane":{tag:["A small bayfront village at San Francisco's edge", "三藩市邊緣的海灣小村落"],
why:["Buyers come for a village feel minutes from San Francisco, bay and mountain views, the Brisbane Marina, and prices below the city line.", "買家看重距三藩市數分鐘的村落感覺、海灣與山景、Brisbane Marina，以及低於市界另一邊的樓價。"],
hist:["Ohlone land; founded in 1908 as a planned 'City of Stars' with streets named for constellations, incorporated in 1961. The bayfront was later reshaped by fill, the marina and Sierra Point offices.", "原為 Ohlone 土地；1908 年以「City of Stars」規劃創立，街道以星座命名，1961 年建市。海灣地帶其後因填海、碼頭與 Sierra Point 辦公樓而改變。"],
schools:[["Brisbane Elementary", "7/10", "Brisbane School District, K-8 with Lipman Middle.", "Brisbane 學區，與 Lipman Middle 同屬 K-8。"], ["Lipman Middle", "6/10", "Small middle school above the village.", "村落上方的小型初中。"], ["Jefferson Union HSD", "Mixed", "Terra Nova / Oceana in Pacifica or Westmoor — verify by address.", "Pacifica 的 Terra Nova／Oceana 或 Westmoor — 須按地址核實。"]],
eat:["Visitacion Ave village dining — 7 Mile House nearby, Brisbane Inn and local cafes; Sierra Point and SF dining are close.", "Visitacion Ave 村落餐飲 — 鄰近 7 Mile House、Brisbane Inn 與本地咖啡店；Sierra Point 與三藩市餐飲接近。"],
parks:["Brisbane Marina and Bay Trail, San Bruno Mountain trails, Crocker Park and the community pool.", "Brisbane Marina 與 Bay Trail、San Bruno Mountain 步道、Crocker Park 與社區泳池。"],
people:["Streets named for stars and constellations give Brisbane its 'City of Stars' nickname; the 1908 street plan survives in the hillside grid.", "街道以星星星座命名，令 Brisbane 有「City of Stars」別名；1908 年街道規劃保留在山坡網格中。"],
biz:["Sierra Point biotech and offices, the marina and Bayshore Blvd businesses; many residents work in San Francisco.", "Sierra Point 生物科技與辦公樓、碼頭與 Bayshore Blvd 商戶；不少居民在三藩市工作。"],
prices:["≈ $1.43M", "≈ $785K", "≈ $1.21M", "House & condo medians: San Mateo County market report, Oct 2026. Townhouse median: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋與公寓中位價：San Mateo County 市場報告，2026 年 10 月。聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://blog.bassickadvisors.com/san-mateo-county-housing-market-october-2026/"],
hoods:[["Central Brisbane", "Hillside village streets named for constellations.", "以星座命名的山坡村落街道。"], ["Sierra Point", "Bayfront offices, condos and the marina.", "海灣辦公樓、公寓與碼頭。"], ["Brisbane Marina / Bayshore", "Waterfront homes and houseboats by the Bay Trail.", "Bay Trail 旁的濱水住宅與船屋。"], ["Crocker Industrial Park", "Workshops and warehouses toward Daly City.", "往 Daly City 的工場與倉庫區。"]]},
"burlingame":{tag:["Tree-lined avenues, Burlingame Avenue and top schools", "綠樹大道、Burlingame Avenue 與頂尖學校"],
why:["Buyers come for Burlingame Avenue shopping and dining, top-rated schools, Caltrain, bayfront trails and a short hop to SFO and San Francisco.", "買家看重 Burlingame Avenue 購物餐飲、頂尖學校、Caltrain、海灣步道，以及往 SFO 與三藩市路程短。"],
hist:["Ohlone land in Rancho San Mateo; named for diplomat Anson Burlingame. Incorporated in 1908 after the 1906 earthquake pushed San Franciscans south; the Burlingame Country Club and eucalyptus avenues shaped its garden-suburb character.", "原為 Ohlone 土地，屬 Rancho San Mateo；以外交官 Anson Burlingame 命名。1906 年地震後三藩市人南遷，1908 年建市；Burlingame Country Club 與桉樹大道塑造其花園郊區特色。"],
schools:[["Burlingame Intermediate", "9/10", "Burlingame School District middle school.", "Burlingame 學區初中。"], ["Burlingame High", "10/10", "A+ on Niche; 10/10 GreatSchools.", "Niche A+；GreatSchools 10/10。"], ["Mills High (west side)", "8/10", "Some western addresses feed Mills — verify by address.", "部分西區地址屬 Mills — 須按地址核實。"]],
eat:["Burlingame Avenue and Broadway — Stella Alpina, Delfina, Copenhagen Crown Bakery and a full downtown dining row.", "Burlingame Avenue 與 Broadway — Stella Alpina、Delfina、Copenhagen Crown Bakery 與完整市中心餐飲街。"],
parks:["Washington Park, the bayfront Bay Trail, Mills Canyon trails and the Burlingame library.", "Washington Park、海灣 Bay Trail、Mills Canyon 步道與 Burlingame 圖書館。"],
people:["Diplomat Anson Burlingame gave the city its name; the eucalyptus groves planted by John McLaren still line El Camino Real.", "外交官 Anson Burlingame 為城市命名；John McLaren 種植的桉樹林仍沿 El Camino Real 排列。"],
biz:["Bayfront hotels and offices, Burlingame Avenue retail, and SFO-related employers nearby.", "海灣酒店與辦公樓、Burlingame Avenue 零售業，以及鄰近 SFO 相關僱主。"],
prices:["≈ $3.21M", "≈ $1.13M", "≈ $1.54M", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Easton Addition", "Historic homes walkable to Burlingame Avenue.", "可步行至 Burlingame Avenue 的歷史住宅。"], ["Burlingame Hills / Mills Estates", "Hillside homes with bay views toward Millbrae.", "往 Millbrae 的山坡住宅，可望海灣。"], ["Ray Park / Burlingame Village", "Family streets near Broadway and the bayfront.", "Broadway 與海灣附近的家庭街道。"], ["Bayfront / Airport Blvd", "Hotels, offices and condos along the water.", "水邊的酒店、辦公樓與公寓。"]]},
"colma":{tag:["A tiny town by BART and Serramonte, known for its cemeteries", "BART 與 Serramonte 旁以墓園聞名的小鎮"],
why:["Buyers come for Colma BART, Serramonte shopping, quiet residential pockets and Peninsula access below Daly City prices.", "買家看重 Colma BART、Serramonte 購物、寧靜住宅區，以及低於 Daly City 的半島入場價。"],
hist:["Ohlone land; after San Francisco banned new burials in 1900, cemeteries moved here and Colma incorporated in 1924 — its motto notes more residents below ground than above. Retail along El Camino and Serramonte followed.", "原為 Ohlone 土地；三藩市 1900 年禁止新葬後墓園遷至此地，Colma 1924 年建鎮 — 其格言指地下居民多於地上。其後 El Camino 與 Serramonte 零售業發展。"],
schools:[["Jefferson Elementary SD", "Mixed", "Garden Village and other Daly City-area schools — verify by address.", "Garden Village 等 Daly City 一帶學校 — 須按地址核實。"], ["Jefferson Union HSD", "Mixed", "Westmoor / Jefferson High area — verify by address.", "Westmoor／Jefferson High 一帶 — 須按地址核實。"], ["South San Francisco USD (east)", "Mixed", "A slice of Colma feeds SSFUSD — verify by address.", "Colma 一部分屬 SSFUSD — 須按地址核實。"]],
eat:["Serramonte Center dining and El Camino Real restaurants; Daly City's Westlake and SF dining are close.", "Serramonte Center 餐飲與 El Camino Real 餐廳；鄰近 Daly City Westlake 與三藩市餐飲。"],
parks:["Colma's historic cemeteries and memorial parks, Sterling Park recreation and San Bruno Mountain trails nearby.", "Colma 歷史墓園與紀念公園、Sterling Park 康樂設施，鄰近 San Bruno Mountain 步道。"],
people:["Famous burials include Joe DiMaggio and Wyatt Earp in Colma's cemeteries.", "Colma 墓園的著名安葬者包括 Joe DiMaggio 與 Wyatt Earp。"],
biz:["Serramonte retail, auto dealers and cemetery/memorial services are the main local employers.", "Serramonte 零售、汽車經銷商與墓園／紀念服務是主要本地僱主。"],
prices:["≈ $1.02M", "≈ $925K", "≈ $935K", "Medians by type: Redfin, Apr 2026. Colma has very few sales — medians swing wildly, judge by comparable homes.", "按類型中位價：Redfin，2026 年 4 月。Colma 成交極少 — 中位價波動大，應以可比住宅判斷。", "https://propertiesincorporated.com/california/colma"],
hoods:[["Sterling Park", "The main residential neighbourhood, postwar homes near BART.", "主要住宅區，BART 附近的戰後住宅。"], ["Serramonte", "Shopping centre, condos and townhomes.", "購物中心、公寓與聯排屋。"], ["El Camino Real corridor", "Retail, auto row and apartments.", "零售、汽車街與公寓。"], ["Cemetery district", "Memorial parks across much of the town.", "佔全鎮大片土地的紀念公園。"]]},
"east-palo-alto":{tag:["Bayfront community beside Palo Alto and Meta", "Palo Alto 與 Meta 旁的海灣社區"],
why:["Buyers come for Peninsula access at the county's lowest house prices, bayfront trails, Ravenswood schools improving, and minutes to Meta, Stanford and Palo Alto.", "買家看重以全縣最低獨立屋價進入半島、海灣步道、Ravenswood 學校改善中，以及數分鐘達 Meta、史丹佛與 Palo Alto。"],
hist:["Ohlone land in Rancho de las Pulgas; a farming and later working-class community, long unincorporated, it incorporated in 1983 after a close vote. The Ravenswood area and University Ave corridor anchor its history.", "原為 Ohlone 土地，屬 Rancho de las Pulgas；由農業社區發展為工薪社區，長期未建市，1983 年以接近票數建市。Ravenswood 一帶與 University Ave 走廊是其歷史核心。"],
schools:[["Ravenswood City ESD", "Lower-rated", "Elementary district for most of the city — check current scores.", "全市大部分地區的小學學區 — 查最新分數。"], ["Sequoia Union HSD", "Mixed", "Menlo-Atherton / Sequoia / Woodside by address.", "按地址屬 Menlo-Atherton／Sequoia／Woodside。"], ["East Palo Alto Academy", "7/10", "Charter high school with strong college outcomes.", "升學成果強的特許高中。"]],
eat:["University Ave and Ravenswood dining, Mi Rancho and local taquerias; Palo Alto and Menlo Park restaurants are across the freeway.", "University Ave 與 Ravenswood 餐飲、Mi Rancho 與本地墨西哥餐廳；高速公路另一邊是 Palo Alto 與 Menlo Park 餐廳。"],
parks:["Baylands Nature Preserve edge, Cooley Landing Park, Ravenswood Open Space and the Bay Trail.", "Baylands 自然保護區邊緣、Cooley Landing Park、Ravenswood Open Space 與 Bay Trail。"],
people:["Civil-rights and community organising shaped modern East Palo Alto; it was briefly renamed 'Nairobi' by a 1968 community vote that was never official.", "民權與社區組織塑造了現代 East Palo Alto；1968 年社區投票曾短暫改名「Nairobi」，但從未正式生效。"],
biz:["Meta's Menlo Park campus is across US-101; IKEA, Home Depot and Ravenswood retail are local anchors.", "Meta 的 Menlo Park 園區在 US-101 另一邊；IKEA、Home Depot 與 Ravenswood 零售是本地核心。"],
prices:["≈ $1.10M", "≈ $520K", "≈ $960K", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Ravenswood / University Ave", "Retail corridor and older homes near the freeway.", "零售走廊與高速公路附近的舊住宅。"], ["Bayfront / Cooley Landing", "Homes and condos toward the bay and trails.", "往海灣與步道的住宅及公寓。"], ["Gardens / Weeks", "Quiet residential streets in the south.", "南部寧靜住宅街道。"], ["Palo Alto border", "Streets closest to Palo Alto and the creek.", "最接近 Palo Alto 與溪流的街道。"]]},
"foster-city":{tag:["Planned lagoon city on the bay", "海灣旁的規劃潟湖城市"],
why:["Buyers come for lagoon-front homes, top San Mateo-Foster City schools, Bay Trail cycling, and a central Peninsula commute to SF and Silicon Valley.", "買家看重潟湖邊住宅、頂尖 San Mateo-Foster City 學校、Bay Trail 單車，以及往三藩市與矽谷的半島中央通勤位置。"],
hist:["Built on Brewer's Island marshland filled in the 1960s by developer T. Jack Foster; incorporated in 1971 as a master-planned city of lagoons, parks and neighbourhood villages.", "建於 1960 年代由發展商 T. Jack Foster 填平的 Brewer's Island 沼澤；1971 年建市，是潟湖、公園與社區村落的整體規劃城市。"],
schools:[["Foster City Elementary", "9/10", "San Mateo-Foster City SD.", "San Mateo-Foster City 學區。"], ["Bowditch Middle", "8/10", "The city's middle school.", "全市初中。"], ["San Mateo Union HSD", "9/10", "Aragon / Hillsdale / San Mateo High by address.", "按地址屬 Aragon／Hillsdale／San Mateo High。"]],
eat:["Metro Center and Edgewater dining — Pacific Catch, local Asian restaurants and lagoon-side cafes.", "Metro Center 與 Edgewater 餐飲 — Pacific Catch、本地亞洲餐廳與潟湖邊咖啡店。"],
parks:["Leo Ryan Park, the lagoon waterways, Bay Trail, Seal Point Park and the Foster City library.", "Leo Ryan Park、潟湖水道、Bay Trail、Seal Point Park 與 Foster City 圖書館。"],
people:["A fully planned city — every neighbourhood, lagoon and park was drawn before the first homes were sold in the 1960s.", "完全規劃的城市 — 每個社區、潟湖與公園在 1960 年代首批住宅出售前已繪定。"],
biz:["Gilead Sciences headquarters, Visa and Metro Center offices; many residents commute across the Peninsula.", "Gilead Sciences 總部、Visa 與 Metro Center 辦公樓；不少居民在半島各地通勤。"],
prices:["≈ $2.22M", "≈ $1.04M", "≈ $1.43M", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Lagoon-front villages", "Homes on the water in Beach Park, Gull and Marlin areas.", "Beach Park、Gull 與 Marlin 一帶的水邊住宅。"], ["Metro Center", "Condos and townhomes by shopping and offices.", "購物與辦公樓旁的公寓及聯排屋。"], ["Edgewater / Bayfront", "Bay Trail homes toward San Mateo.", "往 San Mateo 的 Bay Trail 住宅。"], ["Sea Cloud / Shad Park", "Family streets in the south of the city.", "市南部的家庭街道。"]]},
"half-moon-bay":{tag:["Coastside farms, beaches and Main Street", "海岸農場、海灘與 Main Street"],
why:["Buyers come for beaches, farm stands, a historic Main Street, cooler coastal weather and a slower pace — with a tunnel commute to the Peninsula.", "買家看重海灘、農場攤檔、歷史 Main Street、較涼爽的海岸天氣與慢節奏 — 經隧道通勤往半島。"],
hist:["Ohlone land; Spanish and Mexican ranchos, then the town of Spanishtown, renamed Half Moon Bay for the crescent bay and incorporated in 1959. Farming, fishing and the pumpkin harvest still define it.", "原為 Ohlone 土地；西班牙與墨西哥牧場後形成 Spanishtown，以半月形海灣改名 Half Moon Bay，1959 年建市。農業、漁業與南瓜收成至今仍是其特色。"],
schools:[["Hatch / El Granada Elementary", "7/10", "Cabrillo Unified elementary schools.", "Cabrillo Unified 小學。"], ["Cunha Intermediate", "7/10", "The coastside middle school.", "海岸初中。"], ["Half Moon Bay High", "7/10", "Cabrillo Unified's comprehensive high school.", "Cabrillo Unified 的綜合高中。"]],
eat:["Main Street dining — Pasta Moon, It's Italia, Cafe Capistrano and Sam's Chowder House on the coast.", "Main Street 餐飲 — Pasta Moon、It's Italia、Cafe Capistrano 與海岸的 Sam's Chowder House。"],
parks:["Half Moon Bay State Beach, Coastal Trail, Pillar Point Harbor, Mavericks surf break and Burleigh Murray Ranch.", "Half Moon Bay State Beach、Coastal Trail、Pillar Point Harbor、Mavericks 衝浪點與 Burleigh Murray Ranch。"],
people:["The annual Art & Pumpkin Festival draws the region each October; Mavericks' big-wave surf contest made the coast famous worldwide.", "每年十月的 Art & Pumpkin Festival 吸引全區訪客；Mavericks 大浪衝浪賽令海岸聞名全球。"],
biz:["Farming, nurseries, fishing at Pillar Point, hospitality and the Ritz-Carlton nearby; many commute over CA-92.", "農業、苗圃、Pillar Point 漁業、酒店業與鄰近 Ritz-Carlton；不少人經 CA-92 通勤。"],
prices:["≈ $1.67M", "≈ $757K", "≈ $946K", "House & condo medians: San Mateo County market report, Oct 2026. Townhouse median: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋與公寓中位價：San Mateo County 市場報告，2026 年 10 月。聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://blog.bassickadvisors.com/san-mateo-county-housing-market-october-2026/"],
hoods:[["Downtown / Main Street", "Historic homes walkable to shops and dining.", "可步行至商店餐飲的歷史住宅。"], ["Ocean Colony / Miramar", "Golf-course and beach homes in the south.", "南部高爾夫球場與海灘住宅。"], ["Alsace Lorraine / Frenchmans Creek", "Quieter residential streets east of CA-1.", "CA-1 以東較寧靜的住宅街道。"], ["El Granada / Princeton (unincorporated)", "Harbour-side communities just north of the city.", "市北面海港旁的社區（非建制）。"]]},
"hillsborough":{tag:["Estate lots and top schools, no commercial strip", "莊園地段與頂尖學校，沒有商業街"],
why:["Buyers come for half-acre-plus estate lots, Hillsborough City schools, privacy and a central Peninsula location by Burlingame and SFO.", "買家看重半英畝以上莊園地段、Hillsborough City 學校、私隱，以及鄰近 Burlingame 與 SFO 的半島中央位置。"],
hist:["Ohlone land in Rancho San Mateo; grand estates were built from the 1860s, and the town incorporated in 1910 to preserve large lots and exclude commerce. The Carolands and other mansions mark its Gilded Age past.", "原為 Ohlone 土地，屬 Rancho San Mateo；1860 年代起興建大型莊園，1910 年建鎮以保留大地段並排除商業。Carolands 等大宅見證其鍍金時代。"],
schools:[["North / South / West Hillsborough Elementary", "10/10", "Top-percentile CAASPP scores.", "CAASPP 成績屬最高百分位。"], ["Crocker Middle", "10/10", "Hillsborough City SD middle school.", "Hillsborough City 學區初中。"], ["Burlingame / Aragon High", "10/10", "San Mateo Union HSD by address.", "按地址屬 San Mateo Union 高中學區。"]],
eat:["No restaurants in town by design — Burlingame Avenue and Broadway dining are minutes away.", "鎮內按設計沒有餐廳 — Burlingame Avenue 與 Broadway 餐飲數分鐘可達。"],
parks:["Crystal Springs Reservoir trails, the Hillsborough library branch and estate gardens; Bay Trail is in Burlingame.", "Crystal Springs Reservoir 步道、Hillsborough 圖書館分館與莊園花園；Bay Trail 在 Burlingame。"],
people:["The Carolands mansion and Hillsborough's estate era drew San Francisco's wealthiest families after 1906.", "Carolands 大宅與 Hillsborough 莊園時代在 1906 年後吸引三藩市最富裕家庭。"],
biz:["No large employers in town — residents work across the Peninsula, San Francisco and Silicon Valley.", "鎮內沒有大型僱主 — 居民在半島、三藩市與矽谷工作。"],
prices:["≈ $6.41M", "None", "None", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Lower Hillsborough", "Flatter estate streets near Burlingame.", "鄰近 Burlingame 的較平坦莊園街道。"], ["Upper / Skyline Hillsborough", "Hillside estates toward I-280 and Crystal Springs.", "往 I-280 與 Crystal Springs 的山坡莊園。"], ["West Hillsborough", "Streets around West School and the reservoir.", "West School 與水庫一帶街道。"], ["South Hillsborough", "Near San Mateo and South School.", "鄰近 San Mateo 與 South School。"]]},
"millbrae":{tag:["BART and Caltrain in one station, by SFO", "BART 與 Caltrain 同站，鄰近 SFO"],
why:["Buyers come for the Peninsula's only BART-Caltrain interchange, top Millbrae schools, a strong Asian dining scene and minutes to SFO.", "買家看重半島唯一 BART-Caltrain 轉乘站、頂尖 Millbrae 學校、濃厚的亞洲餐飲，以及數分鐘達 SFO。"],
hist:["Ohlone land in Rancho Buri Buri; named for the Millbrae dairy estate of Darius Ogden Mills. Incorporated in 1948 and grew as a Peninsula suburb; the intermodal station opened in 2003.", "原為 Ohlone 土地，屬 Rancho Buri Buri；以 Darius Ogden Mills 的 Millbrae 乳品莊園命名。1948 年建市，發展為半島郊區；綜合車站 2003 年啟用。"],
schools:[["Meadows / Green Hills Elementary", "9/10", "Millbrae School District.", "Millbrae 學區。"], ["Taylor Middle", "9/10", "Millbrae's middle school.", "Millbrae 初中。"], ["Mills High", "8/10", "San Mateo Union HSD.", "San Mateo Union 高中學區。"]],
eat:["Broadway and El Camino Asian dining — Hong Kong Flower Lounge, Ipoh Garden and a full Cantonese restaurant row.", "Broadway 與 El Camino 亞洲餐飲 — Hong Kong Flower Lounge、Ipoh Garden 與完整廣東餐廳街。"],
parks:["Central Park, the Spur Trail, Millbrae library and San Andreas Lake trails nearby.", "Central Park、Spur Trail、Millbrae 圖書館，鄰近 San Andreas Lake 步道。"],
people:["Darius Ogden Mills' Millbrae estate gave the city its name; the 2003 BART-Caltrain station reshaped its centre.", "Darius Ogden Mills 的 Millbrae 莊園為城市命名；2003 年 BART-Caltrain 站重塑市中心。"],
biz:["SFO and airport-related employers, El Camino retail and the station-area offices.", "SFO 與機場相關僱主、El Camino 零售業與車站一帶辦公樓。"],
prices:["≈ $2.33M", "≈ $904K", "Rare", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Millbrae Highlands", "Hillside homes with bay views toward I-280.", "往 I-280 的山坡住宅，可望海灣。"], ["Meadows / Central", "Flat family streets near schools and Broadway.", "學校與 Broadway 附近平坦家庭街道。"], ["Station / El Camino", "Condos and newer homes by BART-Caltrain.", "BART-Caltrain 旁的公寓與較新住宅。"], ["Green Hills", "Streets around Green Hills Elementary.", "Green Hills Elementary 一帶街道。"]]},
"pacifica":{tag:["Beach neighbourhoods along the coast", "沿海岸的海灘社區"],
why:["Buyers come for beaches and surf, coastal trails, cooler weather and Peninsula access at below-bayside prices.", "買家看重海灘衝浪、海岸步道、較涼天氣，以及低於海灣一側的半島入場價。"],
hist:["Ohlone land; Spanish explorers named the coast, and small beach communities — Sharp Park, Rockaway, Linda Mar — united and incorporated as Pacifica in 1957. The Devil's Slide tunnels opened in 2013.", "原為 Ohlone 土地；西班牙探險家為海岸命名，Sharp Park、Rockaway、Linda Mar 等小海灘社區 1957 年合併建市為 Pacifica。Devil's Slide 隧道 2013 年通車。"],
schools:[["Pacifica SD elementary", "7/10", "Cabrillo, Ortega, Sunset Ridge and others.", "Cabrillo、Ortega、Sunset Ridge 等。"], ["Terra Nova High", "7/10", "Jefferson Union HSD, south Pacifica.", "Jefferson Union 高中學區，Pacifica 南部。"], ["Oceana High", "7/10", "Jefferson Union HSD, north Pacifica.", "Jefferson Union 高中學區，Pacifica 北部。"]],
eat:["Rockaway Beach and Linda Mar dining — Nick's, Moonraker, Mazzetti's Bakery and local taquerias.", "Rockaway Beach 與 Linda Mar 餐飲 — Nick's、Moonraker、Mazzetti's Bakery 與本地墨西哥餐廳。"],
parks:["Pacifica State Beach (Linda Mar), Mori Point, Pedro Point, Devil's Slide Trail and Montara Mountain.", "Pacifica State Beach（Linda Mar）、Mori Point、Pedro Point、Devil's Slide Trail 與 Montara Mountain。"],
people:["Linda Mar is a famed beginner surf beach; the Sanchez Adobe, built in the 1840s, is among the county's oldest buildings.", "Linda Mar 是著名初學者衝浪海灘；1840 年代興建的 Sanchez Adobe 是全縣最古老建築之一。"],
biz:["Hospitality, retail and Sharp Park offices; most residents commute to San Francisco and the bayside Peninsula.", "酒店、零售與 Sharp Park 辦公樓；多數居民通勤往三藩市與海灣一側半島。"],
prices:["≈ $1.36M", "≈ $1.06M", "≈ $750K", "House & condo medians: San Mateo County market report, Oct 2026. Townhouse median: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋與公寓中位價：San Mateo County 市場報告，2026 年 10 月。聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://blog.bassickadvisors.com/san-mateo-county-housing-market-october-2026/"],
hoods:[["Sharp Park / Fairway", "North-end homes by the golf course and pier.", "北端高爾夫球場與碼頭旁住宅。"], ["Rockaway / Vallemar", "Beach hotels, cottages and hillside homes.", "海灘酒店、小屋與山坡住宅。"], ["Linda Mar / Pedro Point", "Surf beach neighbourhoods in the south.", "南部衝浪海灘社區。"], ["Park Pacifica / Sun Valley", "Inland tracts toward the hills.", "往山丘的內陸屋苑。"]]},
"portola-valley":{tag:["Redwood valley, trails and privacy by Stanford", "史丹佛旁的紅木山谷、步道與私隱"],
why:["Buyers come for acre lots under redwoods and oaks, top Portola Valley schools, trail networks and minutes to Stanford and Sand Hill Road.", "買家看重紅木橡樹下的一英畝地段、頂尖 Portola Valley 學校、步道網絡，以及數分鐘達史丹佛與 Sand Hill Road。"],
hist:["Ohlone land; named for explorer Gaspar de Portolà, who camped here in 1769. Incorporated in 1964 to preserve its rural, low-density character along Alpine Road and Los Trancos Creek.", "原為 Ohlone 土地；以 1769 年在此紮營的探險家 Gaspar de Portolà 命名。1964 年建鎮，以保留 Alpine Road 與 Los Trancos Creek 沿線的鄉郊低密度特色。"],
schools:[["Ormondale Elementary", "10/10", "A+ on Niche; 10/10 GreatSchools.", "Niche A+；GreatSchools 10/10。"], ["Corte Madera School", "10/10", "A+ on Niche; 10/10 GreatSchools.", "Niche A+；GreatSchools 10/10。"], ["Woodside High", "8/10", "Sequoia Union HSD; A on Niche.", "Sequoia Union 高中學區；Niche A。"]],
eat:["Almost no dining in town — Ladera and Woodside cafes, plus Menlo Park and Palo Alto restaurants nearby.", "鎮內幾乎沒有餐飲 — Ladera 與 Woodside 咖啡店，以及鄰近 Menlo Park 與 Palo Alto 餐廳。"],
parks:["Windy Hill and Russian Ridge preserves, Portola Valley trails, redwood groves and the town library.", "Windy Hill 與 Russian Ridge 保護區、Portola Valley 步道、紅木林與鎮圖書館。"],
people:["Gaspar de Portolà's 1769 expedition camped in the valley; the town still guards its dark skies and rural roads.", "Gaspar de Portolà 1769 年遠征隊在山谷紮營；小鎮至今守護其暗夜星空與鄉郊道路。"],
biz:["No large employers in town — Stanford, Sand Hill Road and Silicon Valley are the job centres.", "鎮內沒有大型僱主 — 史丹佛、Sand Hill Road 與矽谷是就業中心。"],
prices:["≈ $4.03M", "None", "None", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Central Portola Valley", "Homes along Alpine Road and the town centre.", "Alpine Road 與鎮中心沿線住宅。"], ["Westridge", "Hillside lots toward Skyline.", "往 Skyline 的山坡地段。"], ["Los Trancos Woods", "Redwood-shaded streets by the creek.", "溪流旁紅木遮蔭街道。"], ["Ladera (unincorporated)", "Neighbouring community with shops and pool.", "鄰近社區，有商店與泳池（非建制）。"]]},
"redwood-city":{tag:["County seat with a lively downtown and port", "有熱鬧市中心與港口的縣治"],
why:["Buyers come for a real downtown with dining and theatre, Caltrain, Redwood Shores bayfront homes, and prices below San Carlos and Menlo Park.", "買家看重有餐飲劇院的真正市中心、Caltrain、Redwood Shores 海灣住宅，以及低於 San Carlos 與 Menlo Park 的樓價。"],
hist:["Ohlone land in Rancho de las Pulgas; a port and lumber town named for its redwood wharves, incorporated in 1867 and long the San Mateo County seat. Downtown revived around Courthouse Square in the 2000s.", "原為 Ohlone 土地，屬 Rancho de las Pulgas；以紅木碼頭命名的港口木材鎮，1867 年建市，長期是 San Mateo 縣治。市中心在 2000 年代圍繞 Courthouse Square 復興。"],
schools:[["North Star Academy", "10/10", "Top-percentile CAASPP scores; choice program.", "CAASPP 成績屬最高百分位；選擇課程。"], ["Roy Cloud Elementary", "9/10", "Redwood City SD, hillside campus.", "Redwood City 學區，山坡校園。"], ["Sequoia High", "7/10", "A- on Niche; 7/10 GreatSchools.", "Niche A-；GreatSchools 7/10。"]],
eat:["Downtown Broadway and Theatre Way — Vesta, Donato Enoteca, Sakura and a full dining row by Courthouse Square.", "市中心 Broadway 與 Theatre Way — Vesta、Donato Enoteca、Sakura 與 Courthouse Square 旁完整餐飲街。"],
parks:["Courthouse Square, Redwood Shores Bay Trail, Edgewood Park, the port and San Mateo County History Museum.", "Courthouse Square、Redwood Shores Bay Trail、Edgewood Park、港口與 San Mateo County History Museum。"],
people:["The historic courthouse dome anchors downtown; the port is the only deepwater port in the South Bay.", "歷史法院圓頂是市中心地標；其港口是南灣唯一深水港。"],
biz:["County government, Oracle and Redwood Shores tech offices, the port and downtown employers.", "縣政府、Oracle 與 Redwood Shores 科技辦公樓、港口與市中心僱主。"],
prices:["≈ $2.30M", "≈ $1.18M", "≈ $1.67M", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Downtown / Mt Carmel", "Historic homes walkable to Broadway dining.", "可步行至 Broadway 餐飲的歷史住宅。"], ["Redwood Shores", "Bayfront lagoons, condos and tech offices.", "海灣潟湖、公寓與科技辦公樓。"], ["Emerald Hills / Farm Hill", "Hillside homes with bay views.", "可望海灣的山坡住宅。"], ["Friendly Acres / North Fair Oaks edge", "Flatter, more attainable streets east of El Camino.", "El Camino 以東較平坦、較入門的街道。"]]},
"san-bruno":{tag:["BART, Caltrain and hill views by SFO", "SFO 旁的 BART、Caltrain 與山景"],
why:["Buyers come for BART and Caltrain, San Bruno Mountain trails, Tanforan shopping and Peninsula access below Millbrae prices.", "買家看重 BART 與 Caltrain、San Bruno Mountain 步道、Tanforan 購物，以及低於 Millbrae 的半島入場價。"],
hist:["Ohlone land in Rancho Buri Buri; a dairy and later streetcar suburb, incorporated in 1914. Tanforan racetrack became a wartime assembly centre in 1942 and later a shopping centre.", "原為 Ohlone 土地，屬 Rancho Buri Buri；由乳品業發展為電車郊區，1914 年建市。Tanforan 馬場 1942 年成為戰時集結中心，其後改為購物中心。"],
schools:[["San Bruno Park SD elementary", "7/10", "Belle Air, Portola and other elementaries.", "Belle Air、Portola 等小學。"], ["Parkside Intermediate", "7/10", "San Bruno Park SD middle school.", "San Bruno Park 學區初中。"], ["Capuchino High", "8/10", "San Mateo Union HSD.", "San Mateo Union 高中學區。"]],
eat:["San Mateo Ave downtown dining, Tanforan restaurants and El Camino Asian food row.", "San Mateo Ave 市中心餐飲、Tanforan 餐廳與 El Camino 亞洲餐飲街。"],
parks:["San Bruno Mountain State Park, Junipero Serra Park, the city library and Bay Trail nearby.", "San Bruno Mountain State Park、Junipero Serra Park、市圖書館，鄰近 Bay Trail。"],
people:["YouTube's headquarters campus is in San Bruno; Tanforan's wartime history is marked at the shopping centre.", "YouTube 總部園區在 San Bruno；Tanforan 的戰時歷史在購物中心有標記。"],
biz:["YouTube, Tanforan retail, SFO-related employers and Skyline College nearby.", "YouTube、Tanforan 零售、SFO 相關僱主，鄰近 Skyline College。"],
prices:["≈ $1.46M", "≈ $459K", "≈ $1.45M", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Downtown / San Mateo Ave", "Older homes walkable to Caltrain and dining.", "可步行至 Caltrain 與餐飲的舊住宅。"], ["Crestmoor / Rollingwood", "Hillside tracts with bay views.", "可望海灣的山坡屋苑。"], ["Tanforan / Bayhill", "Condos, offices and shopping by BART.", "BART 旁的公寓、辦公樓與購物。"], ["Portola Highlands", "Streets toward Skyline and the mountain park.", "往 Skyline 與山地公園的街道。"]]},
"san-carlos":{tag:["Laurel Street village and top schools", "Laurel Street 村落與頂尖學校"],
why:["Buyers come for Laurel Street dining, top San Carlos schools, Caltrain and a village feel between Belmont and Redwood City.", "買家看重 Laurel Street 餐飲、頂尖 San Carlos 學校、Caltrain，以及 Belmont 與 Redwood City 之間的村落感覺。"],
hist:["Ohlone land in Rancho de las Pulgas; a farming and later suburban town, incorporated in 1925. The Hiller Aviation Museum and airport mark its aviation past.", "原為 Ohlone 土地，屬 Rancho de las Pulgas；由農業鎮發展為郊區，1925 年建市。Hiller Aviation Museum 與機場見證其航空歷史。"],
schools:[["Arundel / White Oaks Elementary", "10/10", "Top-percentile CAASPP scores.", "CAASPP 成績屬最高百分位。"], ["Central Middle", "9/10", "San Carlos School District.", "San Carlos 學區。"], ["Carlmont / Sequoia High", "7–10/10", "Sequoia Union HSD by address.", "按地址屬 Sequoia Union 高中學區。"]],
eat:["Laurel Street — Town, Piacere, Refuge and a walkable dining row; East San Carlos breweries.", "Laurel Street — Town、Piacere、Refuge 與宜步行餐飲街；East San Carlos 啤酒廠。"],
parks:["Burton Park, Eaton Park, Big Canyon trails and Hiller Aviation Museum at the airport.", "Burton Park、Eaton Park、Big Canyon 步道與機場的 Hiller Aviation Museum。"],
people:["San Carlos Airport and Hiller Aviation Museum keep the city's aviation heritage visible.", "San Carlos Airport 與 Hiller Aviation Museum 保留城市航空傳統。"],
biz:["Biotech and offices in East San Carlos, Laurel Street retail and the airport.", "East San Carlos 生物科技與辦公樓、Laurel Street 零售業與機場。"],
prices:["≈ $2.74M", "≈ $968K", "≈ $1.92M", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["White Oaks / Howard Park", "Flat streets walkable to Laurel Street.", "可步行至 Laurel Street 的平坦街道。"], ["Belmont border / Carlmont side", "Hillside homes feeding Carlmont High.", "屬 Carlmont High 的山坡住宅。"], ["Devonshire / Brittan Acres", "Family tracts toward Redwood City.", "往 Redwood City 的家庭屋苑。"], ["East San Carlos", "Bayfront offices, condos and breweries.", "海灣辦公樓、公寓與啤酒廠。"]]},
"san-mateo":{tag:["Downtown dining, Bay Meadows and Caltrain", "市中心餐飲、Bay Meadows 與 Caltrain"],
why:["Buyers come for a full downtown, top San Mateo Union high schools, Caltrain, Bay Meadows new homes and the Peninsula's widest price range.", "買家看重完整市中心、頂尖 San Mateo Union 高中、Caltrain、Bay Meadows 新屋，以及半島最闊的價格範圍。"],
hist:["Ohlone land in Rancho San Mateo; incorporated in 1894, it grew with the railroad, Bay Meadows racetrack (1934–2008) and postwar suburbs. Downtown and the bayfront keep evolving.", "原為 Ohlone 土地，屬 Rancho San Mateo；1894 年建市，隨鐵路、Bay Meadows 馬場（1934–2008）與戰後郊區發展。市中心與海灣持續演變。"],
schools:[["Baywood / Aragon area elementary", "9/10", "San Mateo-Foster City SD by address.", "按地址屬 San Mateo-Foster City 學區。"], ["Aragon High", "10/10", "A+ on Niche; 10/10 GreatSchools.", "Niche A+；GreatSchools 10/10。"], ["Hillsdale / San Mateo High", "9/10", "Both A+ on Niche; 9/10 GreatSchools.", "兩校均 Niche A+；GreatSchools 9/10。"]],
eat:["Downtown San Mateo — Sushi Sam's, Backhaus, 31st Union and a deep Asian dining scene on B Street.", "市中心 San Mateo — Sushi Sam's、Backhaus、31st Union 與 B Street 深厚的亞洲餐飲。"],
parks:["Central Park and Japanese Garden, Coyote Point, Bay Trail, Seal Point and the San Mateo library.", "Central Park 與日本庭園、Coyote Point、Bay Trail、Seal Point 與 San Mateo 圖書館。"],
people:["Bay Meadows racetrack hosted Seabiscuit-era racing; its site is now a new neighbourhood by the Caltrain station.", "Bay Meadows 馬場曾舉辦 Seabiscuit 年代賽事；原址現為 Caltrain 站旁新社區。"],
biz:["Bay Meadows and bayfront offices, downtown retail, healthcare and the College of San Mateo.", "Bay Meadows 與海灣辦公樓、市中心零售、醫療業與 College of San Mateo。"],
prices:["≈ $2.22M", "≈ $854K", "≈ $1.39M", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Baywood / Aragon", "Tree-lined streets by Aragon High and Central Park.", "Aragon High 與 Central Park 旁綠樹街道。"], ["Bay Meadows", "Newer homes and condos by Hillsdale Caltrain.", "Hillsdale Caltrain 旁較新住宅與公寓。"], ["Downtown / North Central", "Historic homes and condos walkable to B Street.", "可步行至 B Street 的歷史住宅與公寓。"], ["Laurelwood / Sugarloaf", "Hillside homes toward I-280.", "往 I-280 的山坡住宅。"]]},
"south-san-francisco":{tag:["Biotech hub with BART and Caltrain", "有 BART 與 Caltrain 的生物科技中心"],
why:["Buyers come for biotech jobs, BART and Caltrain, Sign Hill views and Peninsula access below San Bruno and Daly City prices.", "買家看重生物科技職位、BART 與 Caltrain、Sign Hill 景觀，以及低於 San Bruno 與 Daly City 的半島入場價。"],
hist:["Ohlone land; an industrial city incorporated in 1908, famed for steel and meatpacking, then reinvented as the birthplace of biotech with Genentech in 1976. The hillside 'South San Francisco' sign dates to 1923.", "原為 Ohlone 土地；1908 年建市的工業城市，以鋼鐵與肉類加工聞名，其後因 Genentech 1976 年在此創立而成為生物科技發源地。山坡「South San Francisco」字牌源自 1923 年。"],
schools:[["South San Francisco USD elementary", "Mixed", "Buri Buri, Monte Verde and others — verify by address.", "Buri Buri、Monte Verde 等 — 須按地址核實。"], ["South San Francisco High", "6/10", "SSFUSD comprehensive high school.", "SSFUSD 綜合高中。"], ["El Camino High", "6/10", "SSFUSD, west side of the city.", "SSFUSD，市西區。"]],
eat:["Grand Avenue downtown dining, Spruce and El Camino Asian restaurants; Oyster Point waterfront cafes.", "Grand Avenue 市中心餐飲、Spruce 與 El Camino 亞洲餐廳；Oyster Point 濱水咖啡店。"],
parks:["Sign Hill Park, Oyster Point and Bay Trail, Orange Memorial Park and the SSF library.", "Sign Hill Park、Oyster Point 與 Bay Trail、Orange Memorial Park 與 SSF 圖書館。"],
people:["Genentech's 1976 founding here launched the biotech industry; the hillside sign is a National Register landmark.", "Genentech 1976 年在此創立，開啟生物科技產業；山坡字牌是國家史蹟名錄地標。"],
biz:["Genentech and the Oyster Point / East of 101 biotech campus cluster — among the world's largest.", "Genentech 與 Oyster Point／101 以東生物科技園區群 — 全球最大之一。"],
prices:["≈ $1.30M", "≈ $845K", "Rare", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Downtown / Grand Ave", "Older homes walkable to Caltrain and dining.", "可步行至 Caltrain 與餐飲的舊住宅。"], ["Westborough / Stonegate", "Hillside tracts toward Daly City.", "往 Daly City 的山坡屋苑。"], ["Buri Buri / Sunshine Gardens", "Postwar family streets in the centre.", "中央戰後家庭街道。"], ["Oyster Point / East of 101", "Biotech campuses, hotels and bayfront condos.", "生物科技園區、酒店與海灣公寓。"]]},
"woodside":{tag:["Equestrian estates under the redwoods", "紅木林下的馬術莊園"],
why:["Buyers come for acre-plus equestrian lots, redwood trails, top Woodside Elementary and privacy minutes from Sand Hill Road and Stanford.", "買家看重一英畝以上馬術地段、紅木步道、頂尖 Woodside Elementary，以及距 Sand Hill Road 與史丹佛數分鐘的私隱。"],
hist:["Ohlone land; a logging town in the redwoods from the 1850s, later an estate and equestrian community, incorporated in 1956 to preserve rural character. Buck's restaurant is a Silicon Valley institution.", "原為 Ohlone 土地；1850 年代起是紅木林伐木鎮，其後成為莊園馬術社區，1956 年建鎮以保留鄉郊特色。Buck's 餐廳是矽谷老字號。"],
schools:[["Woodside Elementary", "10/10", "A+ on Niche; 10/10 GreatSchools.", "Niche A+；GreatSchools 10/10。"], ["Woodside High", "8/10", "Sequoia Union HSD; A on Niche.", "Sequoia Union 高中學區；Niche A。"], ["Kings Mountain Elementary", "10/10", "Small Skyline-area school; some Woodside addresses.", "Skyline 一帶小型學校；部分 Woodside 地址。"]],
eat:["Woodside village — Buck's of Woodside, the Village Pub and Alice's Restaurant on Skyline.", "Woodside 村落 — Buck's of Woodside、Village Pub 與 Skyline 的 Alice's Restaurant。"],
parks:["Wunderlich and Huddart parks, Filoli gardens nearby, redwood trails and the Woodside library.", "Wunderlich 與 Huddart 公園、鄰近 Filoli 花園、紅木步道與 Woodside 圖書館。"],
people:["Buck's of Woodside famously hosted early Silicon Valley deals over breakfast; Filoli estate is just south.", "Buck's of Woodside 以早餐桌上的早期矽谷交易聞名；Filoli 莊園就在南面。"],
biz:["No large employers in town — Sand Hill Road, Stanford and Silicon Valley are the job centres.", "鎮內沒有大型僱主 — Sand Hill Road、史丹佛與矽谷是就業中心。"],
prices:["≈ $4.06M", "None", "None", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Woodside Village", "Homes near Buck's, the library and elementary school.", "Buck's、圖書館與小學附近住宅。"], ["Woodside Hills / Glens", "Redwood-shaded hillside lots.", "紅木遮蔭山坡地段。"], ["Skyline / Kings Mountain", "Ridge-top homes toward the coast.", "往海岸的山脊住宅。"], ["Canada Road / Filoli area", "Estate lots along the reservoir corridor.", "水庫走廊沿線莊園地段。"]]},
"campbell":{tag:["Downtown Campbell, light rail and orchard roots", "Campbell 市中心、輕鐵與果園根源"],
why:["Buyers come for a walkable downtown, VTA light rail, Westmont and Branham schools, and prices below Los Gatos and Saratoga.", "買家看重宜步行市中心、VTA 輕鐵、Westmont 與 Branham 學校，以及低於 Los Gatos 與 Saratoga 的樓價。"],
hist:["Ohlone land; Benjamin Campbell's 1851 orchard town grew with canneries and dried-fruit packing, incorporated in 1952. Downtown's East Campbell Avenue revived as a dining row.", "原為 Ohlone 土地；Benjamin Campbell 1851 年的果園鎮隨罐頭與乾果包裝業發展，1952 年建市。市中心 East Campbell Avenue 復興為餐飲街。"],
schools:[["Campbell Union SD elementary", "8/10", "Forest Hill, Marshall Lane and others.", "Forest Hill、Marshall Lane 等。"], ["Westmont High", "9/10", "A on Niche; 9/10 GreatSchools.", "Niche A；GreatSchools 9/10。"], ["Branham / Leigh High", "8–9/10", "Campbell Union HSD by address.", "按地址屬 Campbell Union 高中學區。"]],
eat:["Downtown Campbell — Orchard City Kitchen, Willard Hicks, Aqui and a full East Campbell Ave dining row.", "Campbell 市中心 — Orchard City Kitchen、Willard Hicks、Aqui 與完整 East Campbell Ave 餐飲街。"],
parks:["Los Gatos Creek Trail, Campbell Park, Ainsley House museum and the Sunday downtown farmers market.", "Los Gatos Creek Trail、Campbell Park、Ainsley House 博物館與周日市中心農夫市集。"],
people:["The Ainsley House preserves Campbell's cannery-era history; the Pruneyard was once a Sunsweet packing plant.", "Ainsley House 保存 Campbell 罐頭時代歷史；Pruneyard 曾是 Sunsweet 包裝廠。"],
biz:["Pruneyard offices, downtown retail and nearby San Jose tech employers.", "Pruneyard 辦公樓、市中心零售業與鄰近 San Jose 科技僱主。"],
prices:["≈ $2.17M", "≈ $767K", "≈ $1.55M", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Downtown / Central Campbell", "Historic homes walkable to East Campbell Ave.", "可步行至 East Campbell Ave 的歷史住宅。"], ["West Campbell / Westmont", "Family tracts toward Saratoga and Los Gatos.", "往 Saratoga 與 Los Gatos 的家庭屋苑。"], ["East Campbell / Pruneyard", "Condos and townhomes by light rail and offices.", "輕鐵與辦公樓旁的公寓及聯排屋。"], ["South Campbell / Hamilton", "Streets toward Los Gatos Creek Trail.", "往 Los Gatos Creek Trail 的街道。"]]},
"gilroy":{tag:["Garlic capital, farms and wine country", "蒜都、農場與葡萄酒產區"],
why:["Buyers come for the South Bay's lowest house prices, newer tracts, farm and winery weekends, and Caltrain to San Jose.", "買家看重南灣最低獨立屋價、較新屋苑、農場酒莊周末，以及 Caltrain 往 San Jose。"],
hist:["Ohlone land; John Gilroy, a Scottish sailor, settled here in the 1810s and married into the Ortega family. Incorporated in 1870, it became a farming centre famed for garlic — the Garlic Festival began in 1979.", "原為 Ohlone 土地；蘇格蘭水手 John Gilroy 1810 年代在此定居並與 Ortega 家族聯姻。1870 年建市，成為以大蒜聞名的農業中心 — Garlic Festival 始於 1979 年。"],
schools:[["Gilroy Unified elementary", "Mixed", "Rod Kelley, El Roble and others — verify by address.", "Rod Kelley、El Roble 等 — 須按地址核實。"], ["Christopher High", "7/10", "Gilroy USD's newer high school.", "Gilroy 學區較新高中。"], ["Gilroy High", "6/10", "The city's historic high school.", "全市歷史高中。"]],
eat:["Downtown Monterey Street dining, garlic everything, and Santa Clara Valley wineries in the hills.", "市中心 Monterey Street 餐飲、各式蒜味美食，以及山丘的 Santa Clara Valley 酒莊。"],
parks:["Gilroy Gardens, Christmas Hill Park, Coyote Lake and Uvas Canyon waterfalls nearby.", "Gilroy Gardens、Christmas Hill Park、Coyote Lake，鄰近 Uvas Canyon 瀑布。"],
people:["Gilroy is the self-styled Garlic Capital of the World; its festival drew hundreds of thousands before its 2019 tragedy and later revival.", "Gilroy 自稱世界蒜都；其節慶在 2019 年悲劇及後來復辦前曾吸引數十萬訪客。"],
biz:["Garlic and food processing, Gilroy Premium Outlets, healthcare and agriculture.", "大蒜與食品加工、Gilroy Premium Outlets、醫療業與農業。"],
prices:["≈ $1.15M", "≈ $695K", "≈ $745K", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Downtown / Monterey St", "Historic homes near Caltrain and dining.", "Caltrain 與餐飲附近的歷史住宅。"], ["West Gilroy / Eagle Ridge", "Newer tracts and golf-course homes toward the hills.", "往山丘的較新屋苑與高爾夫球場住宅。"], ["East Gilroy", "More attainable streets east of US-101.", "US-101 以東較入門的街道。"], ["South Gilroy / Hecker Pass", "Farm and winery country toward Watsonville.", "往 Watsonville 的農場酒莊地區。"]]},
"los-altos":{tag:["Village downtown and top Los Altos schools", "村落市中心與頂尖 Los Altos 學校"],
why:["Buyers come for a walkable village downtown, Los Altos School District, large flat lots and minutes to Apple, Google and Stanford.", "買家看重宜步行村落市中心、Los Altos 學區、大型平坦地段，以及數分鐘達 Apple、Google 與史丹佛。"],
hist:["Ohlone land; apricot orchards and the Paul Shoup subdivision grew with the interurban railroad, incorporated in 1952 to preserve low-density village character.", "原為 Ohlone 土地；杏桃果園與 Paul Shoup 屋苑隨城際鐵路發展，1952 年建市以保留低密度村落特色。"],
schools:[["Los Altos SD elementary", "10/10", "Covington, Almond, Santa Rita and others.", "Covington、Almond、Santa Rita 等。"], ["Egan / Blach Intermediate", "10/10", "Los Altos SD middle schools.", "Los Altos 學區初中。"], ["Los Altos High", "10/10", "A+ on Niche; 10/10 GreatSchools.", "Niche A+；GreatSchools 10/10。"]],
eat:["Downtown Los Altos — State Street Market, Rustic House, Murdoch's and village cafes.", "Los Altos 市中心 — State Street Market、Rustic House、Murdoch's 與村落咖啡店。"],
parks:["Shoup Park, Redwood Grove, Los Altos History Museum and the Thursday farmers market.", "Shoup Park、Redwood Grove、Los Altos History Museum 與周四農夫市集。"],
people:["The J. Gilbert Smith House and orchard-era cottages preserve Los Altos' apricot past.", "J. Gilbert Smith House 與果園時代小屋保存 Los Altos 的杏桃歷史。"],
biz:["Downtown retail and offices; Apple, Google and Stanford are minutes away.", "市中心零售與辦公樓；Apple、Google 與史丹佛數分鐘可達。"],
prices:["≈ $4.89M", "≈ $1.15M", "≈ $2.52M", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Downtown / Old Los Altos", "Historic homes walkable to State Street.", "可步行至 State Street 的歷史住宅。"], ["North Los Altos", "Large flat lots toward Mountain View.", "往 Mountain View 的大型平坦地段。"], ["South Los Altos / Loyola Corners", "Streets toward Los Altos Hills and Homestead.", "往 Los Altos Hills 與 Homestead 的街道。"], ["Rancho / Covington area", "Family streets by Covington Elementary.", "Covington Elementary 旁的家庭街道。"]]},
"los-gatos":{tag:["Historic downtown, creek trail and Netflix", "歷史市中心、溪流步道與 Netflix"],
why:["Buyers come for a historic walkable downtown, Los Gatos schools, creek-trail cycling and foothill views below Saratoga prices.", "買家看重歷史宜步行市中心、Los Gatos 學校、溪流步道單車與山麓景觀，價格低於 Saratoga。"],
hist:["Ohlone land; a mill and stagecoach town on the road to Santa Cruz from the 1850s, incorporated in 1887. Victorians, the Forbes Mill and later Netflix mark its eras.", "原為 Ohlone 土地；1850 年代起是往 Santa Cruz 路上的磨坊驛站鎮，1887 年建市。維多利亞建築、Forbes Mill 與後來的 Netflix 標誌其不同年代。"],
schools:[["Los Gatos Union SD elementary", "10/10", "Blossom Hill, Van Meter and others.", "Blossom Hill、Van Meter 等。"], ["Fisher Middle", "9/10", "Los Gatos Union SD middle school.", "Los Gatos Union 學區初中。"], ["Los Gatos High", "10/10", "A+ on Niche; 10/10 GreatSchools.", "Niche A+；GreatSchools 10/10。"]],
eat:["Downtown Los Gatos — Manresa's former home, Dio Deka, Los Gatos Soda Works and Santa Cruz Ave dining.", "Los Gatos 市中心 — Manresa 舊址、Dio Deka、Los Gatos Soda Works 與 Santa Cruz Ave 餐飲。"],
parks:["Los Gatos Creek Trail, Vasona Lake, Oak Meadow Park, Forbes Mill museum and St Joseph's Hill trails.", "Los Gatos Creek Trail、Vasona Lake、Oak Meadow Park、Forbes Mill 博物館與 St Joseph's Hill 步道。"],
people:["Netflix is headquartered in Los Gatos; the town's Victorian downtown survived the 1989 Loma Prieta earthquake and was restored.", "Netflix 總部在 Los Gatos；鎮內維多利亞市中心在 1989 年 Loma Prieta 地震後修復保留。"],
biz:["Netflix headquarters, downtown retail and healthcare; San Jose tech is minutes away.", "Netflix 總部、市中心零售業與醫療業；San Jose 科技業數分鐘可達。"],
prices:["≈ $2.67M", "Rare", "≈ $1.47M", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Downtown / Almond Grove", "Victorians and cottages walkable to Santa Cruz Ave.", "可步行至 Santa Cruz Ave 的維多利亞建築與小屋。"], ["Blossom Hill / Kennedy", "Family streets toward Saratoga.", "往 Saratoga 的家庭街道。"], ["Vasona / University Ave", "Homes by the creek trail and lake.", "溪流步道與湖旁住宅。"], ["Los Gatos Mountains (unincorporated)", "Redwood canyon homes toward Santa Cruz.", "往 Santa Cruz 的紅木峽谷住宅（非建制）。"]]},
"milpitas":{tag:["BART, Great Mall and East Bay access", "BART、Great Mall 與往東灣方便"],
why:["Buyers come for Milpitas BART, Asian dining and markets, newer condos and townhomes, and prices below Sunnyvale and Santa Clara.", "買家看重 Milpitas BART、亞洲餐飲超市、較新公寓聯排屋，以及低於 Sunnyvale 與 Santa Clara 的樓價。"],
hist:["Ohlone land; a farming town named for the milpitas (small cornfields) of Rancho Milpitas, incorporated in 1954. Ford's plant, then tech and the Great Mall, reshaped it.", "原為 Ohlone 土地；以 Rancho Milpitas 的 milpitas（小玉米田）命名的農業鎮，1954 年建市。Ford 工廠、其後科技業與 Great Mall 重塑全市。"],
schools:[["Milpitas USD elementary", "8/10", "Curtner, Randall and others.", "Curtner、Randall 等。"], ["Thomas Russell Middle", "8/10", "Milpitas USD middle school.", "Milpitas 學區初中。"], ["Milpitas High", "9/10", "A on Niche; 9/10 GreatSchools.", "Niche A；GreatSchools 9/10。"]],
eat:["Milpitas Square and Barber Lane Asian dining — Cantonese, Vietnamese and Indian restaurants and markets.", "Milpitas Square 與 Barber Lane 亞洲餐飲 — 廣東、越南、印度餐廳與超市。"],
parks:["Ed Levin County Park, the Milpitas library, Penitencia Creek trails and Great Mall shopping.", "Ed Levin County Park、Milpitas 圖書館、Penitencia Creek 步道與 Great Mall 購物。"],
people:["The Great Mall, in the former Ford assembly plant, is one of the region's largest outlet centres.", "設於前 Ford 裝配廠的 Great Mall 是區內最大名牌折扣中心之一。"],
biz:["Cisco's San Jose campus is next door; Milpitas hosts tech, logistics and Great Mall retail employers.", "Cisco 的 San Jose 園區就在鄰旁；Milpitas 有科技、物流與 Great Mall 零售僱主。"],
prices:["≈ $1.62M", "≈ $968K", "≈ $1.16M", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Midtown / BART area", "Newer condos and townhomes by the station.", "車站旁較新公寓及聯排屋。"], ["Milpitas Square / Barber Lane", "Homes near Asian markets and dining.", "亞洲超市餐飲附近住宅。"], ["Sunnyhills / East Milpitas", "Hillside homes toward Ed Levin Park.", "往 Ed Levin Park 的山坡住宅。"], ["Great Mall / South Milpitas", "Condos and tracts toward San Jose.", "往 San Jose 的公寓與屋苑。"]]},
"monte-sereno":{tag:["Quiet estate lots between Los Gatos and Saratoga", "Los Gatos 與 Saratoga 之間的寧靜莊園地段"],
why:["Buyers come for half-acre-plus quiet lots, Los Gatos and Saratoga schools, and a purely residential town with no commercial strip.", "買家看重半英畝以上寧靜地段、Los Gatos 與 Saratoga 學校，以及沒有商業街的純住宅小鎮。"],
hist:["Ohlone land; orchard and estate land between Los Gatos and Saratoga, incorporated in 1957 to preserve large lots and a rural residential character.", "原為 Ohlone 土地；Los Gatos 與 Saratoga 之間的果園莊園土地，1957 年建市以保留大地段與鄉郊住宅特色。"],
schools:[["Los Gatos Union SD (east)", "10/10", "Blossom Hill / Fisher side — verify by address.", "Blossom Hill／Fisher 一側 — 須按地址核實。"], ["Saratoga Union SD (west)", "10/10", "Saratoga elementary side — verify by address.", "Saratoga 小學一側 — 須按地址核實。"], ["Los Gatos / Saratoga High", "10/10", "Both A+ on Niche; by address.", "兩校均 Niche A+；按地址派位。"]],
eat:["No restaurants in town — downtown Los Gatos and Saratoga Village dining are minutes away.", "鎮內沒有餐廳 — Los Gatos 市中心與 Saratoga Village 餐飲數分鐘可達。"],
parks:["Quiet lanes, oak trees and nearby Los Gatos Creek Trail and Vasona Lake.", "寧靜街道、橡樹，以及鄰近 Los Gatos Creek Trail 與 Vasona Lake。"],
people:["Monte Sereno — 'serene mountain' — has kept its estate character since incorporating in 1957.", "Monte Sereno 意為「寧靜山丘」，自 1957 年建市以來保留莊園特色。"],
biz:["No large employers in town — Netflix, San Jose tech and Silicon Valley are nearby.", "鎮內沒有大型僱主 — Netflix、San Jose 科技業與矽谷在鄰近。"],
prices:["≈ $4.55M", "Rare", "None", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["East Monte Sereno", "Lots toward Los Gatos and Blossom Hill.", "往 Los Gatos 與 Blossom Hill 的地段。"], ["West Monte Sereno", "Lots toward Saratoga and Quito Road.", "往 Saratoga 與 Quito Road 的地段。"], ["Highway 9 corridor", "Homes along the Los Gatos-Saratoga road.", "Los Gatos-Saratoga 路沿線住宅。"], ["Hillside lanes", "Quieter elevated streets with views.", "較寧靜的高地街道，有景觀。"]]},
"morgan-hill":{tag:["Wine country, newer homes and Caltrain", "葡萄酒產區、較新住宅與 Caltrain"],
why:["Buyers come for newer homes and larger lots, wineries and reservoirs, Morgan Hill schools and Caltrain — below San Jose prices.", "買家看重較新住宅與較大地段、酒莊水庫、Morgan Hill 學校與 Caltrain — 價格低於 San Jose。"],
hist:["Ohlone land; named for Hiram Morgan Hill, whose ranch El Toro anchored the valley. Incorporated in 1906, it grew from farming and orchards into a wine-country suburb.", "原為 Ohlone 土地；以 Hiram Morgan Hill 命名，其 El Toro 牧場是山谷核心。1906 年建市，由農業果園發展為葡萄酒產區郊區。"],
schools:[["Morgan Hill USD elementary", "7/10", "Barrett, Paradise Valley and others.", "Barrett、Paradise Valley 等。"], ["Live Oak High", "8/10", "8/10 GreatSchools.", "GreatSchools 8/10。"], ["Ann Sobrato High", "7/10", "Morgan Hill USD's newer high school.", "Morgan Hill 學區較新高中。"]],
eat:["Downtown Monterey Road dining, wineries on Watsonville Road and farm stands.", "市中心 Monterey Road 餐飲、Watsonville Road 酒莊與農場攤檔。"],
parks:["Anderson Lake, Coyote Creek trail, Henry Coe State Park nearby and the Morgan Hill library.", "Anderson Lake、Coyote Creek 步道、鄰近 Henry Coe State Park 與 Morgan Hill 圖書館。"],
people:["El Toro peak and the Morgan Hill ranch house overlook the city; wine grapes have grown here since the 1800s.", "El Toro 山峰與 Morgan Hill 牧場大宅俯瞰全市；釀酒葡萄自 1800 年代在此種植。"],
biz:["Healthcare, wineries, downtown retail and San Jose tech commuting.", "醫療業、酒莊、市中心零售業，以及通勤往 San Jose 科技業。"],
prices:["≈ $1.53M", "≈ $623K", "≈ $720K", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Downtown / Monterey Road", "Older homes walkable to dining and Caltrain.", "可步行至餐飲與 Caltrain 的舊住宅。"], ["West Morgan Hill / Jackson Oaks", "Hillside homes toward the wineries.", "往酒莊的山坡住宅。"], ["East Morgan Hill / Anderson Lake", "Tracts toward the reservoir and Coyote Creek.", "往水庫與 Coyote Creek 的屋苑。"], ["North Morgan Hill / Cochrane", "Newer tracts toward San Jose.", "往 San Jose 的較新屋苑。"]]},
"santa-clara":{tag:["Tech campuses, university and Levi's Stadium", "科技園區、大學與 Levi's Stadium"],
why:["Buyers come for NVIDIA, Intel and tech campuses, Santa Clara University, Levi's Stadium events and Caltrain — below Sunnyvale prices.", "買家看重 NVIDIA、Intel 與科技園區、Santa Clara University、Levi's Stadium 活動與 Caltrain — 價格低於 Sunnyvale。"],
hist:["Ohlone land; Mission Santa Clara de Asís was founded in 1777, the university in 1851, and the city incorporated in 1852. Orchards gave way to Intel and Silicon Valley campuses.", "原為 Ohlone 土地；Mission Santa Clara de Asís 1777 年創立，大學 1851 年創立，城市 1852 年建市。果園其後讓位給 Intel 與矽谷園區。"],
schools:[["Santa Clara USD elementary", "8/10", "Buchser, Laurelwood and others — verify by address.", "Buchser、Laurelwood 等 — 須按地址核實。"], ["Wilcox High", "8/10", "A+ on Niche.", "Niche A+。"], ["Santa Clara High", "7/10", "Santa Clara USD comprehensive high school.", "Santa Clara 學區綜合高中。"]],
eat:["El Camino Real and Lawrence Expressway Asian dining, Franklin Square and university-area cafes.", "El Camino Real 與 Lawrence Expressway 亞洲餐飲、Franklin Square 與大學一帶咖啡店。"],
parks:["Mission Santa Clara and university gardens, Central Park, Ulistac Natural Area and Levi's Stadium.", "Mission Santa Clara 與大學花園、Central Park、Ulistac Natural Area 與 Levi's Stadium。"],
people:["Santa Clara University, founded in 1851, is California's oldest operating university; the 49ers play at Levi's Stadium.", "1851 年創立的 Santa Clara University 是加州最古老運作中的大學；49ers 在 Levi's Stadium 主場作賽。"],
biz:["NVIDIA, Intel, AMD and Applied Materials campuses, Levi's Stadium and the university.", "NVIDIA、Intel、AMD 與 Applied Materials 園區、Levi's Stadium 與大學。"],
prices:["≈ $1.92M", "≈ $715K", "≈ $1.18M", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Old Quad / University", "Historic homes by the mission and university.", "教堂與大學旁的歷史住宅。"], ["North Santa Clara / Rivermark", "Newer homes and condos by the bay and stadium.", "海灣與球場旁較新住宅與公寓。"], ["West Santa Clara / Lawrence", "Tracts toward Sunnyvale and Cupertino schools edge.", "往 Sunnyvale 與 Cupertino 學區邊緣的屋苑。"], ["East Santa Clara / El Camino", "Condos and tracts toward San Jose.", "往 San Jose 的公寓與屋苑。"]]},
"saratoga":{tag:["Saratoga Village, Montalvo and top schools", "Saratoga Village、Montalvo 與頂尖學校"],
why:["Buyers come for Saratoga High and top elementary districts, large wooded lots, the Village and Montalvo arts centre.", "買家看重 Saratoga High 與頂尖小學學區、大型林木地段、Village 與 Montalvo 藝術中心。"],
hist:["Ohlone land; a mill and resort town named for its mineral springs after Saratoga Springs, New York, incorporated in 1956 to preserve large lots and village character. Villa Montalvo was Senator James Phelan's estate.", "原為 Ohlone 土地；以礦泉仿紐約 Saratoga Springs 命名的磨坊度假鎮，1956 年建市以保留大地段與村落特色。Villa Montalvo 是參議員 James Phelan 的莊園。"],
schools:[["Saratoga Union SD elementary", "10/10", "Argonaut, Foothill and Saratoga Elementary.", "Argonaut、Foothill 與 Saratoga Elementary。"], ["Redwood Middle", "10/10", "Saratoga Union SD middle school.", "Saratoga Union 學區初中。"], ["Saratoga High", "10/10", "A+ on Niche; 10/10 GreatSchools.", "Niche A+；GreatSchools 10/10。"]],
eat:["Saratoga Village — Plumed Horse, Hero Ranch Kitchen and Big Basin Way cafes; Hakone Gardens nearby.", "Saratoga Village — Plumed Horse、Hero Ranch Kitchen 與 Big Basin Way 咖啡店；鄰近 Hakone Gardens。"],
parks:["Montalvo Arts Center trails, Hakone Gardens, Wildwood Park and Sanborn County Park redwoods.", "Montalvo Arts Center 步道、Hakone Gardens、Wildwood Park 與 Sanborn County Park 紅木林。"],
people:["Villa Montalvo and Hakone Gardens are Saratoga landmarks; the Village keeps its 1800s main-street scale.", "Villa Montalvo 與 Hakone Gardens 是 Saratoga 地標；Village 保留 1800 年代主街規模。"],
biz:["No large employers in town — San Jose and Silicon Valley tech are minutes away.", "鎮內沒有大型僱主 — San Jose 與矽谷科技業數分鐘可達。"],
prices:["≈ $4.30M", "≈ $985K", "≈ $1.26M", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Saratoga Village / Golden Triangle", "Homes walkable to Big Basin Way dining.", "可步行至 Big Basin Way 餐飲的住宅。"], ["Saratoga Woods / Argonaut", "Family streets by top elementary schools.", "頂尖小學旁的家庭街道。"], ["Saratoga Hills / Montalvo", "Wooded estate lots toward Skyline.", "往 Skyline 的林木莊園地段。"], ["Quito / Prospect edge", "Streets toward Campbell Union schools — verify.", "往 Campbell Union 學區的街道 — 須核實。"]]},
"sunnyvale":{tag:["Downtown Sunnyvale and tech campuses", "Sunnyvale 市中心與科技園區"],
why:["Buyers come for tech campuses, Caltrain and light rail, a revived downtown, and Homestead and Fremont high schools.", "買家看重科技園區、Caltrain 與輕鐵、復興的市中心，以及 Homestead 與 Fremont 高中。"],
hist:["Ohlone land; orchards and the Murphy family ranch, incorporated in 1912. Lockheed and later tech campuses, plus a rebuilt downtown, define modern Sunnyvale.", "原為 Ohlone 土地；果園與 Murphy 家族牧場，1912 年建市。Lockheed 與後來科技園區，加上重建市中心，定義現代 Sunnyvale。"],
schools:[["Sunnyvale SD elementary", "9/10", "Cherry Chase, Cumberland and others.", "Cherry Chase、Cumberland 等。"], ["Homestead High (west)", "10/10", "A+ on Niche; 10/10 GreatSchools — Fremont Union HSD.", "Niche A+；GreatSchools 10/10 — Fremont Union 高中學區。"], ["Fremont High", "8/10", "Fremont Union HSD, central Sunnyvale.", "Fremont Union 高中學區，Sunnyvale 中央。"]],
eat:["Downtown Murphy Avenue dining, El Camino Asian restaurants and Lawrence Expressway food row.", "市中心 Murphy Avenue 餐飲、El Camino 亞洲餐廳與 Lawrence Expressway 美食街。"],
parks:["Baylands Park, Sunnyvale Heritage Park Museum, Las Palmas Park and the Bay Trail.", "Baylands Park、Sunnyvale Heritage Park Museum、Las Palmas Park 與 Bay Trail。"],
people:["Lockheed Martin's Sunnyvale campus anchored the space industry; Murphy Avenue keeps the orchard-era street pattern.", "Lockheed Martin 的 Sunnyvale 園區是太空產業核心；Murphy Avenue 保留果園時代街道格局。"],
biz:["LinkedIn, Apple, Google and Lockheed Martin campuses across north Sunnyvale.", "LinkedIn、Apple、Google 與 Lockheed Martin 園區遍佈 Sunnyvale 北部。"],
prices:["≈ $2.63M", "≈ $832K", "≈ $1.42M", "House median: MLS closed sales, 12 months to 27 Oct 2026 (Boyenga Team). Condo/townhouse medians: Redfin by type, May 2026 — small samples swing, treat as approx.", "獨立屋中位價：MLS 成交，截至 2026 年 10 月 27 日的 12 個月（Boyenga Team）。公寓／聯排屋中位價：Redfin 按類型，2026 年 5 月 — 樣本小、波動大，只作約數。", "https://www.boyengateam.com/blog/where-to-live-in-silicon-valley"],
hoods:[["Downtown / Murphy Ave", "Homes and condos walkable to Caltrain and dining.", "可步行至 Caltrain 與餐飲的住宅及公寓。"], ["West Sunnyvale / Homestead", "Streets feeding Homestead High toward Los Altos.", "往 Los Altos、屬 Homestead High 的街道。"], ["North Sunnyvale / Baylands", "Condos and tracts by tech campuses and Bay Trail.", "科技園區與 Bay Trail 旁的公寓與屋苑。"], ["East Sunnyvale / Lakewood", "Family tracts toward Santa Clara.", "往 Santa Clara 的家庭屋苑。"]]}
};


/* ---------- city guide pages ---------- */
function slugOf(name){ return name.toLowerCase().replace(/[^a-z0-9]+/g,"-"); }
function esc(x){ return String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
var currentCity=null;
var cityView=document.getElementById("cityView");
var CITY_DETAIL={
"cupertino":{county:["Santa Clara County","Santa Clara County"],neighbours:[["Los Altos Hills","los-altos-hills"],["Mountain View","mountain-view"],["San Jose","san-jose"],["Sunnyvale",null],["Saratoga",null]],
transit:["No BART or Caltrain station inside the city — most people drive I-280 or CA-85, use VTA buses, or reach Caltrain at Sunnyvale / Lawrence. Stevens Creek Trail is the main bike route.","市內沒有 BART 或 Caltrain 站 — 多數人駕車行 I-280 或 CA-85、乘 VTA 巴士，或往 Sunnyvale／Lawrence 乘 Caltrain。Stevens Creek Trail 是主要單車路線。"],
housing:["Mostly 1950s–70s ranch and two-storey single-family homes, with newer condos and townhomes near Main Street and the former Vallco site. Very few apartment buildings.","以 1950–70 年代平房與兩層獨立屋為主，Main Street 與前 Vallco 地段附近有較新公寓及聯排屋。公寓大廈很少。"],
daily:["Asian supermarkets and restaurants, De Anza College, a busy library, Memorial Park festivals — and quiet, car-oriented evenings.","亞洲超市餐廳、De Anza College、繁忙的圖書館、Memorial Park 節慶 — 晚上寧靜、以駕車為主。"],
check:["School assignment splits between Cupertino Union and Fremont Union by address, so verify the exact house. Older homes still carry a school premium; check Vallco-area construction if you buy nearby.","學區按地址分屬 Cupertino Union 或 Fremont Union，必須核實確切房屋。舊屋仍有學區溢價；買 Vallco 附近要留意工程。"]},
"palo-alto":{county:["Santa Clara County","Santa Clara County"],neighbours:[["Menlo Park","menlo-park"],["Mountain View","mountain-view"],["Los Altos Hills","los-altos-hills"],["East Palo Alto",null],["Stanford",null]],
transit:["Caltrain at Palo Alto and California Avenue stations, US-101 and I-280, plus some of the Peninsula's best bike boulevards.","Palo Alto 與 California Avenue 兩個 Caltrain 站、US-101 與 I-280，加上半島最佳的單車大道之一。"],
housing:["Victorian and Craftsman homes in the north, Eichler tracts in the south, condos near downtown and California Ave. Tree-protection and design-review rules are strict.","北部維多利亞與 Craftsman 住宅、南部 Eichler 屋苑、市中心與 California Ave 附近公寓。樹木保護與設計審查規則嚴格。"],
daily:["University Ave dining, Stanford lectures and sports, Sunday farmers market, Baylands and Foothills trails on weekends.","University Ave 餐飲、史丹佛講座與體育、週日農夫市集，週末往 Baylands 與 Foothills 步道。"],
check:["Creek and Baylands flood zones, historic-review limits on remodels, and PAUSD assignment by address. Price per square foot is among the Bay Area's highest.","溪流與 Baylands 水浸區、歷史審查對改建的限制，以及按地址的 PAUSD 派位。每平方呎價格屬灣區最高之列。"]},
"san-jose":{county:["Santa Clara County","Santa Clara County"],neighbours:[["Cupertino","cupertino"],["Mountain View","mountain-view"],["Fremont","fremont"],["Milpitas",null],["Santa Clara",null],["Campbell",null],["Los Gatos",null]],
transit:["BART at Berryessa, Caltrain at Diridon, VTA light rail, San Jose airport (SJC), and US-101 / I-280 / I-680 / CA-87. A downtown BART extension is planned.","Berryessa BART、Diridon Caltrain、VTA 輕鐵、San Jose 機場（SJC），以及 US-101／I-280／I-680／CA-87。市中心 BART 延伸線在規劃中。"],
housing:["The widest range in this guide: downtown high-rise condos, Willow Glen cottages, larger Almaden and Evergreen homes, Berryessa townhomes.","本指南中選擇最廣：市中心高層公寓、Willow Glen 小屋、Almaden 與 Evergreen 大屋、Berryessa 聯排屋。"],
daily:["Santana Row, SAP Center events, Japantown, Little Saigon food, and neighbourhood festivals across a very large city.","Santana Row、SAP Center 活動、日本城、Little Saigon 美食，以及這個大城市各區的節慶。"],
check:["School district changes completely by neighbourhood — never assume from the city name. Also check airport noise, creek flood zones, HOA fees and your exact commute direction.","學區隨社區完全不同 — 切勿只憑城市名假設。亦要查機場噪音、溪流水浸區、HOA 費用與確切通勤方向。"]},
"mountain-view":{county:["Santa Clara County","Santa Clara County"],neighbours:[["Palo Alto","palo-alto"],["Los Altos Hills","los-altos-hills"],["San Jose","san-jose"],["Los Altos",null],["Sunnyvale",null]],
transit:["Caltrain at Mountain View and San Antonio, VTA light rail, US-101 / CA-85 / CA-237, and easy cycling to Google's campus.","Mountain View 與 San Antonio Caltrain 站、VTA 輕鐵、US-101／CA-85／CA-237，騎單車往 Google 園區方便。"],
housing:["Eichler and ranch homes, condos and townhomes near Castro Street and San Antonio Center, and newer apartment complexes near employers.","Eichler 與平房、Castro Street 與 San Antonio Center 附近的公寓聯排屋，以及僱主附近的新建公寓群。"],
daily:["Castro Street's pedestrian dining blocks, Sunday farmers market, Shoreline Park trails and concerts.","Castro Street 行人餐飲街、週日農夫市集、Shoreline Park 步道與演唱會。"],
check:["High-school assignment (Mountain View vs Los Altos High) depends on the exact address. Homes closest to Google carry a clear premium.","高中派位（Mountain View 或 Los Altos High）視確切地址而定。最接近 Google 的房屋有明顯溢價。"]},
"castro-valley":{county:["Alameda County (unincorporated)","Alameda County（非建制）"],neighbours:[["Hayward","hayward"],["San Leandro","san-leandro"],["Dublin","dublin"],["Oakland Hills","oakland-hills"],["Pleasanton",null]],
transit:["Castro Valley BART station, I-580 and I-238, AC Transit buses. Most other trips are by car.","Castro Valley BART 站、I-580 與 I-238、AC Transit 巴士。其他出行多靠駕車。"],
housing:["Ranch homes on larger lots, hillside communities at Palomares Hills and Five Canyons, condos near the village and BART. Permits run through Alameda County, not a city hall.","地段較大的平房、Palomares Hills 與 Five Canyons 山坡社區、村落與 BART 附近公寓。許可證經 Alameda County 而非市政府。"],
daily:["Village shops on Castro Valley Blvd, Lake Chabot boating and trails, the Rowell Ranch Rodeo, farmers market.","Castro Valley Blvd 村落商店、Lake Chabot 泛舟步道、Rowell Ranch Rodeo、農夫市集。"],
check:["Unincorporated status means county rules and services. In the hills, check fire-insurance cost, and some properties use septic systems.","非建制地位代表縣政府規則與服務。山區要查火災保險費用，部分物業使用化糞系統。"]},
"fremont":{county:["Alameda County","Alameda County"],neighbours:[["Union City","union-city"],["Hayward","hayward"],["San Jose","san-jose"],["Newark",null],["Milpitas",null]],
transit:["BART at Fremont and Warm Springs / South Fremont, I-880 and I-680, CA-84 Dumbarton Bridge, and ACE / Amtrak at Fremont station.","Fremont 與 Warm Springs／South Fremont BART 站、I-880 與 I-680、CA-84 Dumbarton Bridge，以及 Fremont 站的 ACE／Amtrak。"],
housing:["Mission hills single-family homes, newer Warm Springs condos and townhomes, Niles cottages, and the planned Ardenwood community.","Mission 山區獨立屋、Warm Springs 新建公寓聯排屋、Niles 小屋，以及規劃社區 Ardenwood。"],
daily:["Lake Elizabeth and Central Park, Pacific Commons shopping, Ardenwood farm, and Chinese, Indian and Afghan dining.","Lake Elizabeth 與 Central Park、Pacific Commons 購物、Ardenwood 農場，以及中、印、阿富汗餐飲。"],
check:["Fremont Unified attendance areas decide the school, not the city name — Mission San Jose is the most contested. Near the bay, check flood and liquefaction maps.","Fremont Unified 學區範圍決定學校，而非城市名 — Mission San Jose 競爭最激烈。近海灣要查水浸與液化地圖。"]},
"hayward":{county:["Alameda County","Alameda County"],neighbours:[["Castro Valley","castro-valley"],["San Leandro","san-leandro"],["San Lorenzo","san-lorenzo"],["Union City","union-city"],["Fremont","fremont"]],
transit:["BART at Hayward and South Hayward, I-880 / I-580 / CA-92, and Amtrak Capitol Corridor at Hayward station.","Hayward 與 South Hayward BART 站、I-880／I-580／CA-92，以及 Hayward 站的 Amtrak Capitol Corridor。"],
housing:["Hayward Highlands view homes, postwar tracts, and condos/townhomes in South Hayward — generally more attainable than neighbouring cities.","Hayward Highlands 望景住宅、戰後屋苑、南 Hayward 公寓聯排屋 — 一般比鄰近城市更入門。"],
daily:["B Street downtown dining, Japanese Gardens, shoreline trails, CSU East Bay and Chabot College events.","B Street 市中心餐飲、日本庭園、海岸步道、CSU East Bay 與 Chabot College 活動。"],
check:["The Hayward Fault runs through the city — check fault-zone disclosure and retrofit. School ratings vary, so verify assignment and visit schools.","Hayward 斷層貫穿城市 — 查斷層區披露與加固。學校評分不一，核實派位並親自參觀。"]},
"dublin":{county:["Alameda County","Alameda County"],neighbours:[["Castro Valley","castro-valley"],["Pleasanton",null],["San Ramon",null],["Livermore",null]],
transit:["BART at West Dublin / Pleasanton and Dublin / Pleasanton, plus the I-580 / I-680 interchange.","West Dublin／Pleasanton 與 Dublin／Pleasanton BART 站，加上 I-580／I-680 交匯處。"],
housing:["Newer master-planned single-family homes and townhomes/condos in east Dublin; older homes in the west. Many newer areas carry HOA and Mello-Roos charges.","東 Dublin 較新的規劃獨立屋與聯排屋公寓；西部較舊。不少新區有 HOA 與 Mello-Roos 收費。"],
daily:["Emerald Glen Park, The Wave aquatics centre, Persimmon Place dining, and the March St. Patrick's Day parade.","Emerald Glen Park、The Wave 水上中心、Persimmon Place 餐飲，以及三月聖帕特里克節巡遊。"],
check:["Add HOA plus Mello-Roos to the monthly cost before comparing prices, and confirm Dublin Unified school assignment for new developments.","比較價格前把 HOA 加 Mello-Roos 計入每月成本，並確認新發展的 Dublin Unified 派位。"]},
"union-city":{county:["Alameda County","Alameda County"],neighbours:[["Fremont","fremont"],["Hayward","hayward"],["Newark",null]],
transit:["Union City BART station, I-880, and CA-84 toward the Dumbarton Bridge. A larger rail-hub role is planned around the station.","Union City BART 站、I-880，以及往 Dumbarton Bridge 的 CA-84。車站周邊規劃更大鐵路樞紐角色。"],
housing:["Alvarado Victorians, older Decoto homes, Seven Hills tracts, and newer Bay Colony / Creekside townhomes.","Alvarado 維多利亞屋、Decoto 舊屋、Seven Hills 屋苑，以及較新的 Bay Colony／Creekside 聯排屋。"],
daily:["Union Landing shopping and cinemas, Alvarado old-town streets, Dry Creek park trails.","Union Landing 購物戲院、Alvarado 舊鎮街道、Dry Creek 公園步道。"],
check:["New Haven Unified also serves part of south Hayward — assignment is by address. West-side areas: check flood and liquefaction maps.","New Haven Unified 亦服務南 Hayward 部分地區 — 派位按地址。西區查水浸與液化地圖。"]},
"san-leandro":{county:["Alameda County","Alameda County"],neighbours:[["San Lorenzo","san-lorenzo"],["Castro Valley","castro-valley"],["Hayward","hayward"],["Oakland",null]],
transit:["BART at San Leandro and Bay Fair, I-880 / I-580 / I-238. The marina shoreline trail is the main bike route.","San Leandro 與 Bay Fair BART 站、I-880／I-580／I-238。碼頭海岸步道是主要單車路線。"],
housing:["Bay-O-Vista hillside homes, historic Estudillo Estates, Washington Manor postwar tracts, and marina-area condos.","Bay-O-Vista 山坡住宅、歷史 Estudillo Estates、Washington Manor 戰後屋苑、碼頭區公寓。"],
daily:["Downtown dining, the marina and shoreline, Drake's and 21st Amendment breweries, cherry-festival tradition.","市中心餐飲、碼頭海岸、Drake's 與 21st Amendment 啤酒廠、櫻桃節傳統。"],
check:["Southern addresses can fall in San Lorenzo Unified instead of San Leandro Unified. Also check Hayward Fault disclosure, shoreline flood maps and Oakland airport flight paths.","南部地址可能屬 San Lorenzo Unified 而非 San Leandro Unified。亦查 Hayward 斷層披露、海岸水浸地圖與 Oakland 機場航道。"]},
"san-lorenzo":{county:["Alameda County (unincorporated)","Alameda County（非建制）"],neighbours:[["San Leandro","san-leandro"],["Hayward","hayward"],["Castro Valley","castro-valley"],["Ashland",null]],
transit:["No station in the village — San Leandro and Hayward BART are a short drive, with I-880 / I-238 and AC Transit on Hesperian Blvd.","村內沒有車站 — San Leandro 與 Hayward BART 短途車程可達，另有 I-880／I-238 與 Hesperian Blvd 的 AC Transit。"],
housing:["1940s San Lorenzo Village homes on modest lots and postwar tracts; condos are rare. Permits and services run through Alameda County.","1940 年代 San Lorenzo Village 住宅（地段不大）與戰後屋苑；公寓罕有。許可證與服務經 Alameda County。"],
daily:["Village-centre shops and bakeries, community park, creek trail — a quiet, residential rhythm.","村落中心商店餅店、社區公園、溪邊步道 — 寧靜的住宅節奏。"],
check:["Unincorporated county rules apply. Verify school assignment by address and check San Lorenzo Creek flood maps for low-lying streets.","適用非建制縣政府規則。按地址核實學區，低窪街道查 San Lorenzo Creek 水浸地圖。"]},
"alameda":{county:["Alameda County","Alameda County"],neighbours:[["Oakland",null],["San Leandro","san-leandro"]],
transit:["Ferries from Main Street and Harbor Bay to San Francisco, AC Transit buses, and the Posey/Webster tubes to Oakland. No BART station on the island; the flat streets suit cycling.","Main Street 與 Harbor Bay 渡輪往三藩市、AC Transit 巴士、Posey／Webster 隧道往 Oakland。島上沒有 BART 站；平坦街道適合騎單車。"],
housing:["Victorians and Gold Coast mansions, Bay Farm Island townhomes/condos, and new homes at Alameda Point. Historic-preservation rules limit some changes.","維多利亞屋與 Gold Coast 大宅、Bay Farm Island 聯排屋公寓、Alameda Point 新屋。歷史保護規則限制部分改動。"],
daily:["Park Street dining and theatre, Crown Beach, USS Hornet Museum, farmers markets.","Park Street 餐飲戲院、Crown Beach、USS Hornet 博物館、農夫市集。"],
check:["Tube and bridge traffic at peak hours, flood and sea-level maps for the west end and Bay Farm, historic review, and Encinal vs Alameda High assignment.","繁忙時間隧道橋樑交通、西區與 Bay Farm 的水浸海平面地圖、歷史審查，以及 Encinal 與 Alameda High 派位。"]},
"oakland-hills":{county:["Alameda County (Oakland neighbourhoods)","Alameda County（Oakland 社區）"],neighbours:[["Piedmont","piedmont"],["Berkeley","berkeley"],["Castro Valley","castro-valley"],["San Leandro","san-leandro"],["Oakland flatlands",null]],
transit:["No BART in the hills — Rockridge and MacArthur stations are below, with CA-13 / CA-24 and I-580. Winding roads make it car-dependent.","山區沒有 BART — Rockridge 與 MacArthur 站在山下，另有 CA-13／CA-24 與 I-580。蜿蜒道路令出行依賴駕車。"],
housing:["Montclair Eichlers and traditional homes, Skyline Blvd view homes, historic Crocker Highlands. Many lots are steep with long driveways.","Montclair Eichler 與傳統住宅、Skyline Blvd 望景屋、歷史 Crocker Highlands。不少地段陡峭、車道長。"],
daily:["Montclair Village shops and farmers market, redwood regional parks, Lake Temescal, Chabot Space & Science Center.","Montclair Village 商店農夫市集、紅木區域公園、Lake Temescal、Chabot 太空科學中心。"],
check:["Fire-zone insurance and defensible space are the big costs — get quotes before offering. Also check retaining walls, drainage, and Oakland Unified assignment by address.","火災區保險與防火空間是主要成本 — 出價前先取報價。亦查擋土牆、排水，以及按地址的 Oakland Unified 派位。"]},
"piedmont":{county:["Alameda County","Alameda County"],neighbours:[["Oakland Hills","oakland-hills"],["Oakland",null]],
transit:["No BART and no commercial corridors — AC Transit buses, with MacArthur and Rockridge BART a short drive into Oakland.","沒有 BART 與商業走廊 — AC Transit 巴士，MacArthur 與 Rockridge BART 短途車程往 Oakland。"],
housing:["Grand early-1900s homes on modest lots; condos essentially do not exist and townhouses are rare. Purely residential by design.","1900 年代初大宅、地段不大；基本上沒有公寓，聯排屋罕有。設計上純住宅。"],
daily:["Piedmont Park and the Exedra, school-centred community life, and Oakland's Piedmont Ave / Grand Ave dining just outside the border.","Piedmont Park 與 Exedra、以學校為中心的社區生活，以及邊界外 Oakland 的 Piedmont Ave／Grand Ave 餐飲。"],
check:["Piedmont Unified residency is strictly by address — the border on the map matters. Budget for parcel taxes and older-home systems; errands mean driving into Oakland.","Piedmont Unified 居住資格嚴格按地址 — 地圖上的邊界很重要。預算地稅附加費與舊屋系統；日常購物要駕車往 Oakland。"]},
"berkeley":{county:["Alameda County","Alameda County"],neighbours:[["Oakland Hills","oakland-hills"],["Piedmont","piedmont"],["El Cerrito","el-cerrito"],["Albany",null],["Kensington",null],["Emeryville",null]],
transit:["BART at Downtown Berkeley, North Berkeley and Ashby; Amtrak at Berkeley station; I-80 / I-580, AC Transit and strong cycling.","Downtown Berkeley、North Berkeley、Ashby BART 站；Berkeley Amtrak 站；I-80／I-580、AC Transit 與完善單車網絡。"],
housing:["Craftsman and Victorian homes and flats, hillside view homes, west-side and downtown condos, co-ops near campus. Many rentals sit under rent control.","Craftsman 與維多利亞住宅單位、山坡望景屋、西區市中心公寓、校園附近合作住宅。不少出租單位受租金管制。"],
daily:["Gourmet Ghetto and Chez Panisse, Fourth Street, Tilden Park, BAMPFA, farmers markets.","美食區與 Chez Panisse、Fourth Street、Tilden Park、BAMPFA、農夫市集。"],
check:["Hills fire insurance and narrow streets, seismic retrofit for older flats, Berkeley Unified assignment zones, and parking permits near campus/downtown.","山區火災保險與狹窄街道、舊單位抗震加固、Berkeley Unified 派位區，以及校園市中心附近停車許可。"]},
"el-cerrito":{county:["Contra Costa County","Contra Costa County"],neighbours:[["Berkeley","berkeley"],["Albany",null],["Kensington",null],["Richmond",null]],
transit:["Two BART stations — El Cerrito Plaza in the south and El Cerrito del Norte in the north, a bus hub for AC Transit, Golden Gate Transit, WestCAT and others — plus I-80 / I-580 and the Ohlone Greenway running under the BART tracks.","兩個 BART 站 — 南面的 El Cerrito Plaza 與北面的 El Cerrito del Norte（AC Transit、Golden Gate Transit、WestCAT 等巴士樞紐）— 加上 I-80／I-580，以及 BART 路軌下的 Ohlone Greenway。"],
housing:["1920s–50s bungalows, Craftsman and ranch homes on the flats; mid-century modern and ranch view homes in the hills; condos and townhomes near the Plaza, del Norte and San Pablo Ave, with new housing being built on former Plaza BART parking lots.","平地有 1920–50 年代平房、Craftsman 與 ranch 住宅；山上有世紀中期現代與 ranch 望景屋；Plaza、del Norte 與 San Pablo Ave 附近有公寓聯排屋，前 Plaza BART 停車場亦正興建新住宅。"],
daily:["El Cerrito Plaza farmers market, Cerrito Theater, the swim center, Ohlone Greenway walks and rides, Hillside Natural Area trails, and San Pablo Ave dining and groceries.","El Cerrito Plaza 農夫市集、Cerrito Theater、游泳中心、Ohlone Greenway 散步騎車、Hillside Natural Area 步道，以及 San Pablo Ave 餐飲超市。"],
check:["The Hayward Fault runs through the city — check fault-zone disclosure and seismic retrofit. In the hills, check fire-hazard zones, insurance cost and defensible space. West Contra Costa Unified assignment varies by address (Madera vs Fairmont/Harding), so verify the exact house before you offer.","Hayward 斷層貫穿全市 — 查斷層區披露與抗震加固。山區要查火災危險區、保險費用與防火空間。West Contra Costa Unified 派位按地址而異（Madera 或 Fairmont／Harding），出價前須核實確切房屋。"]},
"daly-city":{county:["San Mateo County","San Mateo County"],neighbours:[["San Francisco","san-francisco"],["Colma",null],["Pacifica",null],["South San Francisco",null],["Brisbane",null]],
transit:["BART at Daly City and Colma, I-280, and SamTrans / Muni connections into San Francisco.","Daly City 與 Colma BART 站、I-280，以及往三藩市的 SamTrans／Muni 接駁。"],
housing:["Doelger-built Westlake homes, Serramonte condos and townhomes, older Top of the Hill houses near Mission Street.","Doelger 興建的 Westlake 住宅、Serramonte 公寓聯排屋、Mission Street 附近山頂舊屋。"],
daily:["Serramonte Center, Koi Palace dim sum, Filipino bakeries, Mussel Rock and Thornton Beach bluffs.","Serramonte Center、Koi Palace 點心、菲律賓餅店、Mussel Rock 與 Thornton Beach 懸崖。"],
check:["Fog varies street by street — visit at different times of day. Elementary and high-school districts are separate (Jefferson Elementary / Jefferson Union), so verify both.","霧景逐街不同 — 不同時間親自參觀。小學與高中屬不同學區（Jefferson Elementary／Jefferson Union），兩者都要核實。"]},
"san-francisco":{county:["San Francisco city-county","三藩市市縣"],neighbours:[["Daly City","daly-city"],["Brisbane",null]],
transit:["Muni Metro and buses, BART, Caltrain at 4th & King, ferries and cable cars. Parking is scarce and expensive in most neighbourhoods.","Muni Metro 與巴士、BART、4th & King Caltrain、渡輪與纜車。多數社區停車位少且貴。"],
housing:["Victorian and Edwardian flats, Marina homes, downtown / SoMa / Mission Bay high-rise condos, and tenancy-in-common (TIC) units with special financing.","維多利亞與愛德華式單位、Marina 住宅、市中心／SoMa／Mission Bay 高層公寓，以及融資較特別的 TIC 單位。"],
daily:["Neighbourhood main streets, Golden Gate Park, Presidio, de Young / SFMOMA / Exploratorium, and a world-class food scene.","社區主街、Golden Gate Park、Presidio、de Young／SFMOMA／Exploratorium，以及世界級美食。"],
check:["HOA and TIC financing, rent control and tenant occupancy, soft-story seismic retrofit, SFUSD lottery assignment, parking permits, and bayfront flood maps.","HOA 與 TIC 融資、租金管制與租客佔用、軟層抗震加固、SFUSD 抽籤派位、停車許可，以及海灣水浸地圖。"]},
"menlo-park":{county:["San Mateo County","San Mateo County"],neighbours:[["Palo Alto","palo-alto"],["East Palo Alto",null],["Atherton",null],["Redwood City",null],["Portola Valley",null]],
transit:["Caltrain at Menlo Park station, US-101, and I-280 via Sand Hill / Alpine roads. Cycling to Stanford and Meta is common.","Menlo Park Caltrain 站、US-101，以及經 Sand Hill／Alpine 路往 I-280。騎單車往史丹佛與 Meta 普遍。"],
housing:["Sharon Heights homes and condos and Allied Arts historic houses in the west; more attainable Belle Haven homes east of US-101.","西部 Sharon Heights 住宅公寓與 Allied Arts 歷史屋；US-101 以東 Belle Haven 較入門。"],
daily:["Santa Cruz Ave cafes and shops, Burgess Park, Allied Arts Guild gardens, Bedwell Bayfront Park trails.","Santa Cruz Ave 咖啡店商店、Burgess Park、Allied Arts Guild 花園、Bedwell Bayfront Park 步道。"],
check:["The east/west school-district divide (Menlo Park City vs Ravenswood) is the key price factor. Also check creek/bay flood zones and heritage-tree rules.","東西學區分界（Menlo Park City 與 Ravenswood）是關鍵價格因素。亦查溪流海灣水浸區與古樹規則。"]},
"los-altos-hills":{county:["Santa Clara County","Santa Clara County"],neighbours:[["Palo Alto","palo-alto"],["Mountain View","mountain-view"],["Cupertino","cupertino"],["Los Altos",null],["Portola Valley",null]],
transit:["No transit station — I-280 and Foothill Expressway by car, plus the town path and equestrian trail network.","沒有公共交通站 — 駕車行 I-280 與 Foothill Expressway，另有全鎮步道與馬術徑網絡。"],
housing:["One-acre-plus estate lots with ranch and modern estate homes and guest houses. No condos, townhouses or commercial zoning by design.","一英畝以上莊園地段，平房與現代莊園住宅及客屋。按設計沒有公寓、聯排屋或商業分區。"],
daily:["Byrne Preserve, Westwind Community Barn, Foothill College, and downtown Los Altos dining minutes away.","Byrne Preserve、Westwind Community Barn、Foothill College，Los Altos 市中心餐飲數分鐘可達。"],
check:["Some properties use septic systems or wells. Check fire-insurance cost, defensible space, hillside grading/tree rules, and the Los Altos vs Palo Alto Unified split in the north.","部分物業使用化糞系統或水井。查火災保險、防火空間、山坡平整／樹木規則，以及北部 Los Altos 與 Palo Alto Unified 分界。"]},
"atherton":{county:["San Mateo County", "San Mateo County"],neighbours:[["Menlo Park", "menlo-park"], ["Redwood City", "redwood-city"], ["Woodside", "woodside"], ["East Palo Alto", "east-palo-alto"]],
transit:["No station in town — Menlo Park Caltrain, US-101 and I-280 via Sand Hill Road; most trips are by car or bike.", "鎮內沒有車站 — Menlo Park Caltrain、US-101，以及經 Sand Hill Road 往 I-280；多數行程靠駕車或單車。"],
housing:["Almost entirely large single-family estates on one-acre-plus lots; no condos, townhouses or commercial corridors.", "幾乎全是一英畝以上地段的大型獨立屋莊園；沒有公寓、聯排屋或商業走廊。"],
daily:["Quiet lanes, Holbrook-Palmer Park events, the library, and shopping and dining in Menlo Park and Palo Alto.", "寧靜街道、Holbrook-Palmer Park 活動、圖書館，以及往 Menlo Park 與 Palo Alto 購物用餐。"],
check:["School district splits by address (Las Lomitas vs Menlo Park City), heritage-tree and lot-coverage rules are strict, and many homes rely on wells, septic or private roads — verify each.", "學區按地址分屬 Las Lomitas 或 Menlo Park City，古樹與地段覆蓋規則嚴格，不少住宅靠水井、化糞池或私人道路 — 逐項核實。"]},
"belmont":{county:["San Mateo County", "San Mateo County"],neighbours:[["San Carlos", "san-carlos"], ["San Mateo", "san-mateo"], ["Redwood City", "redwood-city"], ["Foster City", "foster-city"]],
transit:["Belmont Caltrain station, US-101 and I-280 via Ralston Ave; SamTrans buses along El Camino Real.", "Belmont Caltrain 站、US-101，以及經 Ralston Ave 往 I-280；El Camino Real 有 SamTrans 巴士。"],
housing:["1950s–70s single-family homes in the hills and flats, with condos and townhomes near El Camino and the station.", "山丘與平地的 1950–70 年代獨立屋，El Camino 與車站附近有公寓及聯排屋。"],
daily:["Twin Pines farmers market, Water Dog Lake trails, library and Ralston Ave dining; Redwood Shores and San Carlos are minutes away.", "Twin Pines 農夫市集、Water Dog Lake 步道、圖書館與 Ralston Ave 餐飲；Redwood Shores 與 San Carlos 數分鐘可達。"],
check:["Hillside lots can mean slope, drainage and retaining-wall costs; school assignment is Belmont-Redwood Shores plus Sequoia Union — verify by address.", "山坡地段可能涉及斜坡、排水與擋土牆成本；學區屬 Belmont-Redwood Shores 加 Sequoia Union — 須按地址核實。"]},
"brisbane":{county:["San Mateo County", "San Mateo County"],neighbours:[["San Francisco", "san-francisco"], ["Daly City", "daly-city"], ["South San Francisco", "south-san-francisco"], ["Colma", "colma"]],
transit:["US-101 and Bayshore Blvd, SamTrans and Caltrain at Bayshore station nearby; BART is in Daly City.", "US-101 與 Bayshore Blvd，鄰近 Bayshore Caltrain 站與 SamTrans；BART 在 Daly City。"],
housing:["Small hillside cottages and postwar homes in the village, condos at Sierra Point and the marina.", "村內小型山坡小屋與戰後住宅，Sierra Point 與碼頭有公寓。"],
daily:["Village farmers market, marina walks, San Bruno Mountain hikes and a short hop to San Francisco.", "村落農夫市集、碼頭散步、San Bruno Mountain 行山，往三藩市路程短。"],
check:["Bayfront and fill areas need flood, liquefaction and sea-level checks; hillside streets are steep and parking tight.", "海灣與填海地區須查水浸、液化與海平面上升；山坡街道陡峭、泊車緊張。"]},
"burlingame":{county:["San Mateo County", "San Mateo County"],neighbours:[["Millbrae", "millbrae"], ["San Mateo", "san-mateo"], ["Hillsborough", "hillsborough"], ["San Bruno", "san-bruno"]],
transit:["Burlingame and Broadway Caltrain stations, US-101, I-280 and SFO minutes away; El Camino Real buses.", "Burlingame 與 Broadway 兩個 Caltrain 站、US-101、I-280，SFO 數分鐘可達；El Camino Real 有巴士。"],
housing:["Historic single-family homes on tree-lined lots, condos near downtown and the bayfront, few townhouses.", "綠樹地段上的歷史獨立屋，市中心與海灣附近有公寓，聯排屋較少。"],
daily:["Burlingame Avenue shopping, Sunday farmers market, Washington Park and bayfront walks.", "Burlingame Avenue 購物、周日農夫市集、Washington Park 與海灣散步。"],
check:["Aircraft noise varies by street under SFO flight paths; tree-protection rules and school assignment (Burlingame vs Mills) need address-level checks.", "SFO 航道下飛機噪音因街道而異；樹木保護規則與學區（Burlingame 或 Mills）須按地址查證。"]},
"colma":{county:["San Mateo County", "San Mateo County"],neighbours:[["Daly City", "daly-city"], ["San Bruno", "san-bruno"], ["South San Francisco", "south-san-francisco"], ["Pacifica", "pacifica"]],
transit:["Colma BART station, I-280 and El Camino Real; SamTrans buses to Serramonte and Daly City.", "Colma BART 站、I-280 與 El Camino Real；SamTrans 巴士往 Serramonte 與 Daly City。"],
housing:["A small stock of postwar single-family homes in Sterling Park, condos and townhomes near Serramonte; very few sales each year.", "Sterling Park 少量戰後獨立屋，Serramonte 附近有公寓及聯排屋；每年成交很少。"],
daily:["Serramonte shopping, Sterling Park recreation, and BART rides to San Francisco and SFO.", "Serramonte 購物、Sterling Park 康樂，以及乘 BART 往三藩市與 SFO。"],
check:["Sales are so few that medians swing wildly — judge by comparable homes, not the town median; check fog, wind and cemetery adjacency.", "成交太少，中位價波動大 — 應以可比住宅判斷，不要只看全鎮中位數；留意霧、風與鄰近墓園。"]},
"east-palo-alto":{county:["San Mateo County", "San Mateo County"],neighbours:[["Menlo Park", "menlo-park"], ["Palo Alto", "palo-alto"], ["Atherton", "atherton"], ["Redwood City", "redwood-city"]],
transit:["US-101 at University Ave, SamTrans and Dumbarton Express buses; Caltrain is in Palo Alto and Menlo Park.", "University Ave 的 US-101、SamTrans 與 Dumbarton Express 巴士；Caltrain 在 Palo Alto 與 Menlo Park。"],
housing:["Older single-family homes, newer condos and townhomes near Ravenswood and the bayfront; some flood-zone streets.", "舊獨立屋，Ravenswood 與海灣附近有較新公寓及聯排屋；部分街道屬水浸區。"],
daily:["Cooley Landing and Bay Trail walks, Ravenswood shopping, and Palo Alto/Menlo Park dining minutes away.", "Cooley Landing 與 Bay Trail 散步、Ravenswood 購物，Palo Alto／Menlo Park 餐飲數分鐘可達。"],
check:["Check flood zones, insurance and San Francisquito Creek levee work; verify Ravenswood vs Sequoia school assignment by address.", "查水浸區、保險與 San Francisquito Creek 堤壩工程；按地址核實 Ravenswood 與 Sequoia 學區派位。"]},
"foster-city":{county:["San Mateo County", "San Mateo County"],neighbours:[["San Mateo", "san-mateo"], ["Belmont", "belmont"], ["San Carlos", "san-carlos"], ["Redwood City", "redwood-city"]],
transit:["US-101 and CA-92 (San Mateo Bridge) at the door; SamTrans buses, no Caltrain station in the city.", "US-101 與 CA-92（San Mateo Bridge）就在門口；SamTrans 巴士，市內沒有 Caltrain 站。"],
housing:["1960s–80s single-family homes, many lagoon-front, plus a large condo and townhome stock — the Peninsula's highest condo share.", "1960–80 年代獨立屋，不少臨潟湖，加上大量公寓及聯排屋 — 半島公寓比例最高。"],
daily:["Lagoon kayaking, Leo Ryan Park concerts, Bay Trail rides and Metro Center shopping.", "潟湖獨木舟、Leo Ryan Park 音樂會、Bay Trail 騎車與 Metro Center 購物。"],
check:["Filled-land city: check flood maps, levee assessments, liquefaction and HOA reserves for condos.", "填海城市：查水浸圖、堤壩徵費、液化風險，以及公寓 HOA 儲備。"]},
"half-moon-bay":{county:["San Mateo County", "San Mateo County"],neighbours:[["Pacifica", "pacifica"], ["San Mateo", "san-mateo"], ["Woodside", "woodside"], ["Belmont", "belmont"]],
transit:["CA-1 along the coast and CA-92 over the hill to San Mateo; SamTrans coastside buses. No rail.", "CA-1 沿海岸，CA-92 越山往 San Mateo；SamTrans 海岸巴士。沒有鐵路。"],
housing:["Beach cottages, farmhouses, newer tracts and condos; larger lots than the bayside Peninsula.", "海灘小屋、農舍、較新屋苑與公寓；地段比海灣一側半島大。"],
daily:["Beach walks, farm stands, Main Street shops, harbour seafood and pumpkin season.", "海灘散步、農場攤檔、Main Street 商店、海港海鮮與南瓜季。"],
check:["Coastal fog, CA-92 commute reliability, septic/well on some lots, and flood and erosion checks near creeks and shore.", "海岸霧、CA-92 通勤可靠性、部分地段的化糞池／水井，以及溪流海岸附近的水浸侵蝕查證。"]},
"hillsborough":{county:["San Mateo County", "San Mateo County"],neighbours:[["Burlingame", "burlingame"], ["San Mateo", "san-mateo"], ["Millbrae", "millbrae"], ["Belmont", "belmont"]],
transit:["No station in town — Burlingame Caltrain, US-101 and I-280; SFO is minutes away.", "鎮內沒有車站 — Burlingame Caltrain、US-101 與 I-280；SFO 數分鐘可達。"],
housing:["Almost entirely large single-family estates on half-acre-plus lots; no condos, townhouses or shops.", "幾乎全是半英畝以上地段的大型獨立屋莊園；沒有公寓、聯排屋或商店。"],
daily:["Quiet estate lanes, school and library life, and Burlingame Avenue for shopping and dining.", "寧靜莊園街道、學校圖書館生活，以及往 Burlingame Avenue 購物用餐。"],
check:["Strict design review, tree rules and lot-coverage limits; check sewer, drainage and aircraft noise by street.", "設計審查、樹木規則與地段覆蓋限制嚴格；按街道查排污、排水與飛機噪音。"]},
"millbrae":{county:["San Mateo County", "San Mateo County"],neighbours:[["Burlingame", "burlingame"], ["San Bruno", "san-bruno"], ["Hillsborough", "hillsborough"], ["South San Francisco", "south-san-francisco"]],
transit:["Millbrae station: BART to SF and SFO, Caltrain down the Peninsula; US-101 and I-280 both close.", "Millbrae 站：BART 往三藩市與 SFO，Caltrain 往半島南面；US-101 與 I-280 均接近。"],
housing:["Postwar single-family homes, hillside houses with views, condos near the station; townhouses are rare.", "戰後獨立屋、有景觀的山坡住宅、車站附近公寓；聯排屋罕有。"],
daily:["Broadway dining, Central Park, library and easy BART trips to San Francisco.", "Broadway 餐飲、Central Park、圖書館，以及乘 BART 往三藩市方便。"],
check:["Aircraft noise under SFO paths varies by street; check school assignment and station-area parking.", "SFO 航道下飛機噪音因街道而異；查學區派位與車站一帶泊車。"]},
"pacifica":{county:["San Mateo County", "San Mateo County"],neighbours:[["Daly City", "daly-city"], ["Colma", "colma"], ["Half Moon Bay", "half-moon-bay"], ["San Bruno", "san-bruno"]],
transit:["CA-1 is the spine, CA-35 Skyline to Daly City and I-280; SamTrans buses, BART in Daly City.", "CA-1 是主幹，CA-35 Skyline 往 Daly City 與 I-280；SamTrans 巴士，BART 在 Daly City。"],
housing:["Beach cottages, postwar tracts and hillside homes; condos and townhomes in Linda Mar and Sharp Park.", "海灘小屋、戰後屋苑與山坡住宅；Linda Mar 與 Sharp Park 有公寓及聯排屋。"],
daily:["Surf, coastal trails, farmers market and beach-town dining; fog is part of daily life.", "衝浪、海岸步道、農夫市集與海灘小鎮餐飲；霧是日常生活一部分。"],
check:["Coastal erosion, flood and landslide checks near shore and hillsides; CA-1 commute and fog affect daily driving.", "海岸侵蝕、水浸與山泥傾瀉查證（近岸與山坡）；CA-1 通勤與霧影響日常駕駛。"]},
"portola-valley":{county:["San Mateo County", "San Mateo County"],neighbours:[["Woodside", "woodside"], ["Menlo Park", "menlo-park"], ["Palo Alto", "palo-alto"], ["Los Altos Hills", "los-altos-hills"]],
transit:["Alpine Road and CA-84 to I-280; no rail — Caltrain is in Menlo Park and Palo Alto.", "Alpine Road 與 CA-84 往 I-280；沒有鐵路 — Caltrain 在 Menlo Park 與 Palo Alto。"],
housing:["Large single-family homes on acre-plus wooded lots; no condos, townhouses or commercial corridors.", "一英畝以上林木地段的大型獨立屋；沒有公寓、聯排屋或商業走廊。"],
daily:["Trail riding and hiking, town events, library, and shopping in Ladera, Woodside and Menlo Park.", "騎馬行山、鎮內活動、圖書館，以及往 Ladera、Woodside 與 Menlo Park 購物。"],
check:["Wildfire and insurance checks are essential in wooded areas; septic, wells, private roads and tree rules vary by lot.", "林木地區必須查山火與保險；化糞池、水井、私人道路與樹木規則因地段而異。"]},
"redwood-city":{county:["San Mateo County", "San Mateo County"],neighbours:[["San Carlos", "san-carlos"], ["Menlo Park", "menlo-park"], ["Atherton", "atherton"], ["Woodside", "woodside"], ["Belmont", "belmont"]],
transit:["Redwood City Caltrain station downtown, US-101 and I-280 via Woodside Road; SamTrans hub.", "市中心 Redwood City Caltrain 站、US-101，以及經 Woodside Road 往 I-280；SamTrans 樞紐。"],
housing:["Historic downtown homes, hillside houses, Redwood Shores condos and townhomes, and new downtown apartments.", "市中心歷史住宅、山坡住宅、Redwood Shores 公寓聯排屋，以及市中心新公寓。"],
daily:["Courthouse Square concerts and farmers market, Fox Theatre, Bay Trail and downtown dining.", "Courthouse Square 音樂會與農夫市集、Fox Theatre、Bay Trail 與市中心餐飲。"],
check:["School quality varies sharply by address — verify Redwood City SD assignment; bayfront areas need flood checks.", "學校質素因地址差異大 — 核實 Redwood City 學區派位；海灣地區須查水浸。"]},
"san-bruno":{county:["San Mateo County", "San Mateo County"],neighbours:[["Millbrae", "millbrae"], ["South San Francisco", "south-san-francisco"], ["Pacifica", "pacifica"], ["Colma", "colma"]],
transit:["San Bruno BART and Caltrain stations, I-280, I-380 and US-101; SFO minutes away.", "San Bruno BART 與 Caltrain 站、I-280、I-380 與 US-101；SFO 數分鐘可達。"],
housing:["Postwar single-family tracts, hillside homes, and a large condo stock near Tanforan and BART.", "戰後獨立屋屋苑、山坡住宅，以及 Tanforan 與 BART 附近大量公寓。"],
daily:["San Mateo Ave dining, mountain hikes, Tanforan shopping and BART to San Francisco.", "San Mateo Ave 餐飲、行山、Tanforan 購物，以及乘 BART 往三藩市。"],
check:["Aircraft noise, hillside slope and drainage, and condo HOA reserves near Tanforan need checks.", "飛機噪音、山坡斜度排水，以及 Tanforan 附近公寓 HOA 儲備須查證。"]},
"san-carlos":{county:["San Mateo County", "San Mateo County"],neighbours:[["Belmont", "belmont"], ["Redwood City", "redwood-city"], ["San Mateo", "san-mateo"], ["Foster City", "foster-city"]],
transit:["San Carlos Caltrain station by Laurel Street, US-101 and I-280 via Holly Street.", "Laurel Street 旁的 San Carlos Caltrain 站、US-101，以及經 Holly Street 往 I-280。"],
housing:["Postwar and remodelled single-family homes, condos and townhomes near El Camino and East San Carlos.", "戰後及翻新獨立屋，El Camino 與 East San Carlos 附近有公寓及聯排屋。"],
daily:["Laurel Street dining and farmers market, Burton Park events and Big Canyon hikes.", "Laurel Street 餐飲與農夫市集、Burton Park 活動與 Big Canyon 行山。"],
check:["High-school assignment splits between Carlmont and Sequoia by address — a key price factor; check airport noise in the east.", "高中派位按地址分屬 Carlmont 或 Sequoia — 關鍵價格因素；東區查機場噪音。"]},
"san-mateo":{county:["San Mateo County", "San Mateo County"],neighbours:[["Burlingame", "burlingame"], ["Hillsborough", "hillsborough"], ["Belmont", "belmont"], ["Foster City", "foster-city"]],
transit:["Three Caltrain stations (San Mateo, Hayward Park, Hillsdale), US-101, CA-92 and I-280.", "三個 Caltrain 站（San Mateo、Hayward Park、Hillsdale）、US-101、CA-92 與 I-280。"],
housing:["Historic homes, postwar tracts, Bay Meadows new construction and a large condo/townhome stock.", "歷史住宅、戰後屋苑、Bay Meadows 新建築，以及大量公寓聯排屋。"],
daily:["Downtown dining, Central Park, farmers markets and Bay Trail cycling.", "市中心餐飲、Central Park、農夫市集與 Bay Trail 單車。"],
check:["School assignment and flood zones vary by neighbourhood; downtown condos need HOA and reserve checks.", "學區派位與水浸區因社區而異；市中心公寓須查 HOA 與儲備。"]},
"south-san-francisco":{county:["San Mateo County", "San Mateo County"],neighbours:[["San Bruno", "san-bruno"], ["Daly City", "daly-city"], ["Brisbane", "brisbane"], ["Colma", "colma"]],
transit:["South San Francisco Caltrain and BART stations, US-101, I-280 and I-380; SFO minutes away.", "South San Francisco Caltrain 與 BART 站、US-101、I-280 與 I-380；SFO 數分鐘可達。"],
housing:["Postwar single-family tracts, hillside homes, condos near BART and Oyster Point; townhouses are fewer.", "戰後獨立屋屋苑、山坡住宅、BART 與 Oyster Point 附近公寓；聯排屋較少。"],
daily:["Grand Avenue dining, Sign Hill hikes, Bay Trail and farmers market.", "Grand Avenue 餐飲、Sign Hill 行山、Bay Trail 與農夫市集。"],
check:["Industrial legacy means soil and groundwater checks in East of 101; aircraft noise and fog vary by neighbourhood.", "工業歷史令 101 以東須查土壤地下水；飛機噪音與霧因社區而異。"]},
"woodside":{county:["San Mateo County", "San Mateo County"],neighbours:[["Portola Valley", "portola-valley"], ["Redwood City", "redwood-city"], ["Menlo Park", "menlo-park"], ["Atherton", "atherton"]],
transit:["CA-84 Woodside Road to I-280 and US-101; no rail — Caltrain is in Redwood City and Menlo Park.", "CA-84 Woodside Road 往 I-280 與 US-101；沒有鐵路 — Caltrain 在 Redwood City 與 Menlo Park。"],
housing:["Large single-family and equestrian estates on acre-plus lots; no condos or townhouses.", "一英畝以上地段的大型獨立屋與馬術莊園；沒有公寓或聯排屋。"],
daily:["Trail riding, village dining, Filoli gardens and redwood hikes.", "騎馬、村落餐飲、Filoli 花園與紅木行山。"],
check:["Wildfire, insurance, septic/well and private-road checks are essential; school district splits six ways by address.", "山火、保險、化糞池／水井與私人道路查證不可少；學區按地址分屬六個學區。"]},
"campbell":{county:["Santa Clara County", "Santa Clara County"],neighbours:[["San Jose", "san-jose"], ["Los Gatos", "los-gatos"], ["Saratoga", "saratoga"], ["Santa Clara", "santa-clara"]],
transit:["VTA light rail (Downtown Campbell, Hamilton), CA-17 and CA-85; Los Gatos Creek Trail cycling.", "VTA 輕鐵（Downtown Campbell、Hamilton）、CA-17 與 CA-85；Los Gatos Creek Trail 單車。"],
housing:["Postwar single-family homes, downtown cottages, condos and townhomes near light rail and the Pruneyard.", "戰後獨立屋、市中心小屋，輕鐵與 Pruneyard 附近有公寓及聯排屋。"],
daily:["Downtown dining and farmers market, creek-trail rides and Campbell Park events.", "市中心餐飲與農夫市集、溪流步道騎車與 Campbell Park 活動。"],
check:["School assignment splits across Campbell Union and Union districts — verify by address; check creek flood zones.", "學區分屬 Campbell Union 與 Union — 按地址核實；查溪流水浸區。"]},
"gilroy":{county:["Santa Clara County", "Santa Clara County"],neighbours:[["Morgan Hill", "morgan-hill"], ["San Jose", "san-jose"]],
transit:["Gilroy Caltrain station (weekday commute service), US-101 and CA-152 Hecker Pass to the coast.", "Gilroy Caltrain 站（平日通勤服務）、US-101 與 CA-152 Hecker Pass 往海岸。"],
housing:["Newer single-family tracts, historic downtown homes, condos and townhomes; larger lots than the north valley.", "較新獨立屋屋苑、市中心歷史住宅、公寓及聯排屋；地段比北谷大。"],
daily:["Farm stands, wineries, Gilroy Gardens, outlets and downtown dining.", "農場攤檔、酒莊、Gilroy Gardens、名牌折扣店與市中心餐飲。"],
check:["Long US-101 commute to Silicon Valley, summer heat, and school scores vary — verify assignment and test the drive.", "往矽谷的 US-101 通勤長、夏季炎熱、學校分數參差 — 核實派位並親試車程。"]},
"los-altos":{county:["Santa Clara County", "Santa Clara County"],neighbours:[["Los Altos Hills", "los-altos-hills"], ["Mountain View", "mountain-view"], ["Palo Alto", "palo-alto"], ["Cupertino", "cupertino"], ["Sunnyvale", "sunnyvale"]],
transit:["No rail station in the city — Mountain View Caltrain, I-280 and CA-85; strong cycling to tech campuses.", "市內沒有鐵路站 — Mountain View Caltrain、I-280 與 CA-85；單車往科技園區方便。"],
housing:["Large single-family homes on flat quarter-acre-plus lots, some condos and townhomes near downtown.", "平坦四分一英畝以上地段的大型獨立屋，市中心附近有部分公寓及聯排屋。"],
daily:["Village shopping, farmers market, Shoup Park and Redwood Grove walks.", "村落購物、農夫市集、Shoup Park 與 Redwood Grove 散步。"],
check:["School premium is steep; verify Los Altos SD vs Cupertino Union assignment at the southern edge.", "學區溢價高；南緣須核實 Los Altos 學區或 Cupertino Union 派位。"]},
"los-gatos":{county:["Santa Clara County", "Santa Clara County"],neighbours:[["Monte Sereno", "monte-sereno"], ["Saratoga", "saratoga"], ["Campbell", "campbell"], ["San Jose", "san-jose"]],
transit:["CA-17 to Santa Cruz and San Jose, CA-85; VTA buses, no rail station in town.", "CA-17 往 Santa Cruz 與 San Jose、CA-85；VTA 巴士，鎮內沒有鐵路站。"],
housing:["Victorians, postwar homes and hillside houses; condos are rare, townhomes near downtown and the creek.", "維多利亞建築、戰後住宅與山坡住宅；公寓罕有，市中心與溪流附近有聯排屋。"],
daily:["Downtown dining, creek-trail rides, Vasona Lake and Sunday farmers market.", "市中心餐飲、溪流步道騎車、Vasona Lake 與周日農夫市集。"],
check:["CA-17 commute traffic, hillside wildfire and slope checks, and school assignment at the edges.", "CA-17 通勤交通、山坡山火斜度查證，以及邊緣地區學區派位。"]},
"milpitas":{county:["Santa Clara County", "Santa Clara County"],neighbours:[["San Jose", "san-jose"], ["Fremont", "fremont"], ["Santa Clara", "santa-clara"], ["Sunnyvale", "sunnyvale"]],
transit:["Milpitas BART station, VTA light rail, I-680, I-880 and CA-237 — the South Bay's East Bay gateway.", "Milpitas BART 站、VTA 輕鐵、I-680、I-880 與 CA-237 — 南灣往東灣的門戶。"],
housing:["Postwar tracts plus many newer condos and townhomes — over half of sales are attached homes.", "戰後屋苑加大量較新公寓聯排屋 — 過半成交是相連住宅。"],
daily:["Asian markets and dining, Great Mall, Ed Levin Park hikes and BART to the East Bay.", "亞洲超市餐飲、Great Mall、Ed Levin Park 行山，以及乘 BART 往東灣。"],
check:["Newer condo HOA dues and reserves, freeway noise, and school assignment near the Fremont border.", "較新公寓 HOA 費與儲備、高速公路噪音，以及 Fremont 邊界附近學區派位。"]},
"monte-sereno":{county:["Santa Clara County", "Santa Clara County"],neighbours:[["Los Gatos", "los-gatos"], ["Saratoga", "saratoga"], ["Campbell", "campbell"]],
transit:["CA-9 between Los Gatos and Saratoga, CA-17 and CA-85 nearby; no rail station.", "CA-9 連接 Los Gatos 與 Saratoga，鄰近 CA-17 與 CA-85；沒有鐵路站。"],
housing:["Almost entirely large single-family homes on half-acre-plus lots; condos rare, no townhouse market.", "幾乎全是半英畝以上地段的大型獨立屋；公寓罕有，沒有聯排屋市場。"],
daily:["Quiet lanes, Los Gatos and Saratoga dining and shopping minutes away.", "寧靜街道，Los Gatos 與 Saratoga 餐飲購物數分鐘可達。"],
check:["School district splits east-west — the key price factor; check septic, wells and tree rules on larger lots.", "學區東西分界 — 關鍵價格因素；大地段查化糞池、水井與樹木規則。"]},
"morgan-hill":{county:["Santa Clara County", "Santa Clara County"],neighbours:[["Gilroy", "gilroy"], ["San Jose", "san-jose"]],
transit:["Morgan Hill Caltrain station (weekday commute service) and US-101 to San Jose.", "Morgan Hill Caltrain 站（平日通勤服務）與 US-101 往 San Jose。"],
housing:["Newer single-family tracts, hillside homes, condos and townhomes; larger lots than north valley cities.", "較新獨立屋屋苑、山坡住宅、公寓及聯排屋；地段比北谷城市大。"],
daily:["Wineries, reservoirs, downtown dining and Coyote Creek trail rides.", "酒莊、水庫、市中心餐飲與 Coyote Creek 步道騎車。"],
check:["US-101 commute length, summer heat and wildfire insurance at the wildland edge.", "US-101 通勤長度、夏季炎熱，以及荒野邊緣的山火保險。"]},
"santa-clara":{county:["Santa Clara County", "Santa Clara County"],neighbours:[["Sunnyvale", "sunnyvale"], ["San Jose", "san-jose"], ["Cupertino", "cupertino"], ["Mountain View", "mountain-view"], ["Milpitas", "milpitas"]],
transit:["Santa Clara Caltrain station, VTA light rail, US-101, CA-237 and I-880.", "Santa Clara Caltrain 站、VTA 輕鐵、US-101、CA-237 與 I-880。"],
housing:["Historic Old Quad homes, postwar tracts, Rivermark new homes and many condos and townhomes.", "Old Quad 歷史住宅、戰後屋苑、Rivermark 新屋，以及大量公寓聯排屋。"],
daily:["University events, stadium games, Central Park and El Camino dining.", "大學活動、球場賽事、Central Park 與 El Camino 餐飲。"],
check:["Stadium event traffic and noise in the north; school assignment splits with Cupertino Union at the west edge.", "北部球場活動交通噪音；西緣學區與 Cupertino Union 分界。"]},
"saratoga":{county:["Santa Clara County", "Santa Clara County"],neighbours:[["Los Gatos", "los-gatos"], ["Monte Sereno", "monte-sereno"], ["Cupertino", "cupertino"], ["Campbell", "campbell"], ["San Jose", "san-jose"]],
transit:["CA-9 and CA-85, Quito Road to San Jose; no rail station in the city.", "CA-9 與 CA-85、Quito Road 往 San Jose；市內沒有鐵路站。"],
housing:["Large single-family homes on wooded lots, some condos and townhomes near the Village and Prospect Road.", "林木地段的大型獨立屋，Village 與 Prospect Road 附近有部分公寓及聯排屋。"],
daily:["Village dining, Montalvo concerts, Hakone Gardens and redwood hikes.", "Village 餐飲、Montalvo 音樂會、Hakone Gardens 與紅木行山。"],
check:["School assignment splits between Saratoga Union and Campbell Union — a major price factor; hillside wildfire checks.", "學區分屬 Saratoga Union 或 Campbell Union — 主要價格因素；山坡查山火。"]},
"sunnyvale":{county:["Santa Clara County", "Santa Clara County"],neighbours:[["Mountain View", "mountain-view"], ["Santa Clara", "santa-clara"], ["Cupertino", "cupertino"], ["Los Altos", "los-altos"], ["San Jose", "san-jose"]],
transit:["Sunnyvale and Lawrence Caltrain stations, VTA light rail, US-101, CA-237 and CA-85.", "Sunnyvale 與 Lawrence Caltrain 站、VTA 輕鐵、US-101、CA-237 與 CA-85。"],
housing:["Postwar tracts, Eichler-style homes, downtown condos and townhomes; large attached-home stock.", "戰後屋苑、Eichler 風格住宅、市中心公寓及聯排屋；相連住宅存量大。"],
daily:["Murphy Avenue dining and farmers market, Baylands Park and heritage museum.", "Murphy Avenue 餐飲與農夫市集、Baylands Park 與歷史博物館。"],
check:["High-school assignment (Homestead vs Fremont) drives prices — verify by address; check condo HOA reserves.", "高中派位（Homestead 或 Fremont）主導價格 — 按地址核實；查公寓 HOA 儲備。"]}
};

var CITY_STATS={"atherton": [6993, 250001, 5.0], "belmont": [27337, 205297, 4.6], "brisbane": [4692, 156169, 3.0], "burlingame": [30525, 174000, 4.4], "colma": [1636, 148295, 1.9], "east-palo-alto": [29069, 113493, 2.5], "foster-city": [32792, 199143, 3.8], "half-moon-bay": [11391, 157884, 6.2], "hillsborough": [11099, 250001, 6.2], "millbrae": [22689, 163476, 3.3], "pacifica": [37261, 160523, 12.6], "portola-valley": [4305, 250001, 9.1], "redwood-city": [82447, 157814, 19.3], "san-bruno": [42307, 141272, 5.5], "san-carlos": [29614, 237470, 5.4], "san-mateo": [103105, 153504, 12.1], "south-san-francisco": [64305, 136578, 9.2], "woodside": [5126, 250001, 11.5], "campbell": [42781, 145268, 6.1], "gilroy": [59004, 133107, 16.6], "los-altos": [30698, 250001, 6.5], "los-gatos": [32786, 217554, 11.6], "milpitas": [78578, 178798, 13.5], "monte-sereno": [3461, 250001, 1.6], "morgan-hill": [45425, 163920, 12.9], "santa-clara": [130256, 178958, 18.3], "saratoga": [30319, 250001, 12.8], "sunnyvale": [154236, 186170, 22.1], "el-cerrito": [25994, 127876, 3.7], "oakland-hills": [439418, 101600, 56.0], "menlo-park": [32727, 210025, 10.0], "alameda": [77238, 137697, 10.4], "union-city": [67464, 133715, 19.4], "berkeley": [120257, 108092, 10.4], "san-jose": [990138, 146427, 177.9], "san-leandro": [87826, 101420, 13.3], "fremont": [228295, 181506, 78.1], "mountain-view": [83732, 189917, 12.0], "daly-city": [101964, 123547, 7.6], "dublin": [70803, 214385, 15.2], "hayward": [158801, 113318, 45.8], "palo-alto": [67237, 231101, 24.1], "piedmont": [10945, 250001, 1.7], "cupertino": [58566, 234707, 11.3], "los-altos-hills": [8377, 250001, 9.1], "san-francisco": [830235, 140970, 46.7], "san-lorenzo": [29171, 112660, 3.0], "castro-valley": [65001, 142779, 16.8]};
var CITY_LABELS={
 back:["← All cities","← 全部城市"], why:["Why people move here","點解啲人搬嚟呢度"],
 prices:["Home prices (approx. median)","樓價（約中位價）"], sfh:["Single-family","獨立屋"],
 condo:["Condo","公寓"], th:["Townhouse","聯排屋"], source:["Source","資料來源"],
 schools:["Schools & scores","學校與分數"], eat:["Famous restaurants & food","出名餐廳與美食"],
 parks:["Parks & museums","公園與博物館"], people:["Notable people","出名人物"],
 biz:["Major companies & employers","大公司與主要僱主"], hoods:["Neighbourhoods","細區介紹"],
 hist:["History","城市歷史"], ask:["Ask Vicki about ","向 Vicki 查詢 "],
 prev:["← Previous city","← 上一個城市"], next:["Next city →","下一個城市 →"],
 glance:["At a glance","城市概覽"], population:["Population (ACS 2024)","人口（ACS 2024）"],
 income:["Median household income","家庭收入中位數"], land:["Land area","陸地面積"], county:["County","縣"],
 sqmi:["sq mi","平方英里"], citywide:["Oakland citywide figure","Oakland 全市數字"],
 mapTitle:["Interactive city boundary map","互動城市分界地圖"],
 mapHint:["Drag to pan, scroll or pinch to zoom. The thick black line is the boundary — it does not rely on colour. Tap a neighbouring city name on the map to open its guide.","拖動平移、捲動或雙指縮放。粗黑線就係分界線 — 唔靠顏色分辨。㩒地圖上鄰近城市名可開佢嘅指南。"],
 toggleBoundary:["City boundary","城市分界線"], toggleNeighbours:["Neighbouring areas","鄰近地區"],
 resetView:["Reset view","重設視角"],
 legendCurrent:["Thick black line (dashed on the interactive map) = this area's boundary","粗黑線（互動地圖上為虛線）= 本區分界線"],
 legendNeighbour:["Thin grey dashed line = neighbouring area","幼灰虛線 = 鄰近地區"],
 boundaryWords:["Boundary in words — neighbouring areas:","文字版分界 — 鄰近地區："],
 mapSource:["Boundary: U.S. Census Bureau place boundaries (TIGERweb), simplified for display. A city boundary is not a school-district boundary — always confirm school assignment by exact address.",
             "分界線：美國人口普查局地方邊界（TIGERweb），經簡化顯示。城市分界不等於學區分界 — 必須按確切地址確認學區派位。"],
 mapOakland:["Oakland Hills is a group of Oakland neighbourhoods, so the line shown is the City of Oakland boundary, centred on the hills.",
             "Oakland Hills 是 Oakland 的社區群，所以顯示的是 Oakland 市界，地圖中心放在山區。"],
 mapSF:["The San Francisco city-county boundary extends into the bay and Pacific waters shown shaded.",
        "三藩市市縣邊界伸入圖中陰影所示的海灣與太平洋水域。"],
 mapCDP:["This is an unincorporated community; the line is its Census-designated place boundary.",
         "這是非建制社區；圖中線為其人口普查指定地區邊界。"],
 transit:["Getting around","交通出行"], housing:["Housing & streets","房屋與街道"],
 daily:["Daily life","日常生活"], check:["Check before you buy","買樓前要查"],
 schoolNote:["Scores are never shown by colour alone: each one has its number or grade, a word (Excellent / Strong / Mixed / Lower-rated), and filled blocks — more filled blocks means a higher score.",
             "分數永遠唔會淨靠顏色顯示：每個分數都有數字或等級、文字說明（優秀／良好／一般／評分較低）同實心格 — 實心格越多，分數越高。"],
 statsSource:["Population and income: U.S. Census Bureau ACS 2024 5-year estimates. Land area: U.S. Census Bureau.",
              "人口與收入：美國人口普查局 ACS 2024 五年估算。陸地面積：美國人口普查局。"],
 disclaimer:["Prices are approximate medians for the period shown and move with the market; school ratings differ by source. Confirm the exact school assignment and current prices with Vicki before you decide.",
             "樓價為所示期間的約中位價，會隨市場變動；學校評分因來源而異。決定前請向 Vicki 確認確切學區派位與最新價格。"]
};
function L(k){ return t(CITY_LABELS[k]); }
function scoreInfo(raw){
  var s=String(raw).trim();
  var words={excellent:["Excellent","優秀"],strong:["Strong","良好"],mixed:["Mixed","一般／參差"],
    lower:["Lower-rated","評分較低"],varies:["Varies by address","按地址而異"],check:["Check by address","按地址查證"]};
  var m=s.match(/(\d+(?:\.\d+)?)(?:–(\d+(?:\.\d+)?))?\/10/);
  if(m){
    var v=m[2]?(parseFloat(m[1])+parseFloat(m[2]))/2:parseFloat(m[1]);
    if(v>=9)return{filled:5,word:words.excellent};
    if(v>=7)return{filled:4,word:words.strong};
    if(v>=5.5)return{filled:3,word:words.mixed};
    if(v>=4.5)return{filled:2,word:words.mixed};
    return{filled:1,word:words.lower};
  }
  if(/top scores/i.test(s)||/A\+/.test(s))return{filled:5,word:words.excellent};
  if(/A-|(^|\s)A(\s|$)/.test(s))return{filled:4,word:words.strong};
  if(/B\+/.test(s))return{filled:3,word:words.mixed};
  if(/lower/i.test(s))return{filled:1,word:words.lower};
  if(/mixed/i.test(s))return{filled:-1,word:words.mixed};
  return{filled:-1,word:words.varies};
}
function scoreHtml(raw){
  var info=scoreInfo(raw);
  var blocks="";
  for(var i=0;i<5;i++){
    blocks+='<i class="'+(info.filled<0?"unknown":(i<info.filled?"on":""))+'" aria-hidden="true"></i>';
  }
  var label=t(["Score ","分數 "])+raw+", "+t(info.word)+
    (info.filled>=0?t([", "+info.filled+" of 5 blocks filled","，5 格填滿 "+info.filled+" 格"])
                  :t([", varies — check by address","，按地址查證"]));
  return '<span class="score" role="img" aria-label="'+esc(label)+'">'
    +'<span class="score-num">'+esc(raw)+'</span>'
    +'<span class="score-meter" aria-hidden="true">'+blocks+'</span>'
    +'<span class="score-word">'+esc(t(info.word))+'</span></span>';
}
/* ---------- interactive boundary map ---------- */
var boundaryPromise=null,mapHandle=null,mapToken=0;
var mapState={boundary:true,neighbours:true};
function loadBoundaries(){
  if(!boundaryPromise){
    boundaryPromise=fetch("/assets/city-boundaries.json").then(function(r){
      if(!r.ok)throw new Error("boundary fetch "+r.status);
      return r.json();
    });
  }
  return boundaryPromise;
}
function destroyCityMap(){
  mapToken++;
  if(mapHandle){ try{mapHandle.destroy();}catch(e){} mapHandle=null; }
}
function mountCityMap(slug){
  var el=document.getElementById("cityMap");
  var fallback=document.getElementById("mapFallback");
  if(!el)return;
  if(mapHandle){ try{mapHandle.destroy();}catch(e){} mapHandle=null; }
  var token=++mapToken;
  function showFallback(){
    if(token!==mapToken)return;
    el.hidden=true;
    if(fallback)fallback.hidden=false;
  }
  el.hidden=false;
  if(fallback)fallback.hidden=true;
  loadBoundaries().then(function(fc){
    if(token!==mapToken||currentCity!==slug)return;
    var bySlug={};
    fc.features.forEach(function(f){ bySlug[f.properties.slug]=f; });
    var current=bySlug[slug];
    if(!current||!window.MapHelpers){ showFallback(); return; }
    var overlays=[];
    if(mapState.neighbours){
      overlays.push({id:"neighbours",
        data:{type:"FeatureCollection",features:fc.features.filter(function(f){return f.properties.slug!==slug;})},
        layers:[
          {id:"neighbours-fill",type:"fill",source:"neighbours",
           paint:{"fill-color":"#171717","fill-opacity":0.03}},
          {id:"neighbours-line",type:"line",source:"neighbours",
           paint:{"line-color":"#4a4a4a","line-width":1.6,"line-dasharray":[3,2.5]}}
        ]});
    }
    if(mapState.boundary){
      overlays.push({id:"boundary",
        data:{type:"FeatureCollection",features:[current]},
        layers:[
          {id:"boundary-fill",type:"fill",source:"boundary",
           paint:{"fill-color":"#cc2410","fill-opacity":0.10}},
          {id:"boundary-casing",type:"line",source:"boundary",
           paint:{"line-color":"#ffffff","line-width":7,"line-opacity":0.9}},
          {id:"boundary-line",type:"line",source:"boundary",
           paint:{"line-color":"#171717","line-width":3.5,"line-dasharray":[2.2,1.2]}}
        ]});
    }
    var places=AREAS.map(function(a){
      var f=bySlug[slugOf(a[2])];
      return {label:a[2],lat:f.properties.center[1],lng:f.properties.center[0]};
    });
    try{
      mapHandle=MapHelpers.mountMap(el,{
        places:places,
        center:{lat:current.properties.center[1],lng:current.properties.center[0]},
        zoom:current.properties.zoom,
        baseStyle:"grayscale",
        overlays:overlays,
        marker:function(place){
          var isCurrent=slugOf(place.label)===slug;
          return '<span class="city-pin'+(isCurrent?" city-pin-current":"")+'">'
            +(isCurrent?"★ ":"")+esc(place.label)+"</span>";
        },
        tooltip:function(feature){
          var p=feature&&feature.properties?feature.properties:{};
          return (p.name||"")+" — "+t(["boundary","分界線"]);
        },
        onSelectPlace:function(index){
          if(index===null||index===undefined)return;
          var target=slugOf(AREAS[index][2]);
          if(target!==slug)location.hash="city/"+target;
        }
      },showFallback);
    }catch(e){ showFallback(); }
  }).catch(showFallback);
}
function wireMapControls(slug){
  function wire(id,key){
    var btn=document.getElementById(id);
    if(!btn)return;
    function paint(){
      btn.setAttribute("aria-pressed",mapState[key]?"true":"false");
      btn.textContent=(mapState[key]?"✓ ":"○ ")+btn.getAttribute("data-label");
    }
    paint();
    btn.addEventListener("click",function(){
      mapState[key]=!mapState[key]; paint(); mountCityMap(slug);
    });
  }
  wire("mapToggleBoundary","boundary");
  wire("mapToggleNeighbours","neighbours");
  var reset=document.getElementById("mapReset");
  if(reset)reset.addEventListener("click",function(){ mountCityMap(slug); });
}
function fmtNum(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,","); }
function renderCity(slug){
  var idx=-1;
  AREAS.forEach(function(a,i){ if(slugOf(a[2])===slug) idx=i; });
  if(idx<0||!CITIES[slug]){ showHome(); return; }
  currentCity=slug;
  var a=AREAS[idx], c=CITIES[slug], d=CITY_DETAIL[slug], st=CITY_STATS[slug];
  var prev=AREAS[(idx+AREAS.length-1)%AREAS.length], next=AREAS[(idx+1)%AREAS.length];
  var nav=AREAS.map(function(x){
    var sl=slugOf(x[2]);
    return '<a href="#city/'+sl+'"'+(sl===slug?' aria-current="page"':'')+'>'+esc(x[2])+'</a>';
  }).join("");
  var schools=c.schools.map(function(sc){
    return '<div class="school-row"><div><b>'+esc(sc[0])+'</b><span>'+esc(t([sc[2],sc[3]]))+'</span></div>'+scoreHtml(sc[1])+'</div>';
  }).join("");
  var hoods=c.hoods.map(function(h){
    return '<article class="hood"><b>'+esc(h[0])+'</b><span>'+esc(t([h[1],h[2]]))+'</span></article>';
  }).join("");
  function card(title,pair){ return '<article class="city-card"><h3>'+esc(title)+'</h3><p>'+esc(t(pair))+'</p></article>'; }
  var income=st[1]>=250001?"$250,000+":"$"+fmtNum(st[1]);
  var glance='<div class="glance-grid">'
    +'<div class="glance-tile"><b>'+fmtNum(st[0])+'</b><span>'+esc(L("population"))+'</span></div>'
    +'<div class="glance-tile"><b>'+income+'</b><span>'+esc(L("income"))+'</span></div>'
    +'<div class="glance-tile"><b>'+st[2]+' '+esc(L("sqmi"))+'</b><span>'+esc(L("land"))+'</span></div>'
    +'<div class="glance-tile"><b style="font-size:1.05rem;padding-top:8px">'+esc(t(d.county))+'</b><span>'+esc(L("county"))+'</span></div>'
    +'</div><p class="source-note">'+esc(L("statsSource"))
    +(slug==="oakland-hills"?" "+esc(L("citywide"))+".":"")+'</p>';
  var neighbours=d.neighbours.map(function(n){
    return n[1]?'<a href="#city/'+n[1]+'">'+esc(n[0])+' →</a>':'<span>'+esc(n[0])+'</span>';
  }).join("");
  var mapNote=slug==="oakland-hills"?L("mapOakland")
    :(slug==="san-francisco"?L("mapSF")
    :((slug==="castro-valley"||slug==="san-lorenzo")?L("mapCDP"):""));
  var mapSection='<h2 class="title" style="margin-top:36px">'+esc(L("mapTitle"))+'</h2>'
    +'<p class="sub" style="max-width:none">'+esc(L("mapHint"))+'</p>'
    +'<div class="map-controls" role="group" aria-label="'+esc(L("mapTitle"))+'">'
    +'<button type="button" id="mapToggleBoundary" data-label="'+esc(L("toggleBoundary"))+'" aria-pressed="true"></button>'
    +'<button type="button" id="mapToggleNeighbours" data-label="'+esc(L("toggleNeighbours"))+'" aria-pressed="true"></button>'
    +'<button type="button" id="mapReset">↺ '+esc(L("resetView"))+'</button></div>'
    +'<div class="city-map" id="cityMap" role="application" aria-label="'+esc(a[2]+" — "+L("mapTitle"))+'"></div>'
    +'<div class="map-fallback" id="mapFallback" hidden>'
    +'<img src="/assets/maps/'+slug+'.png" width="880" height="500" alt="'+esc(t(["Map of "+a[2]+" with its boundary outlined in a thick black line",a[2]+" 地圖，粗黑線標示其分界線"]))+'">'
    +'<p class="source-note" style="padding:0 16px 12px"><a href="https://www.facebook.com/maps/attribution_terms" target="_blank" rel="noopener">© OpenStreetMap contributors, Map Data Legal Notices</a></p></div>'
    +'<div class="map-legend"><span class="item"><span class="legend-current" aria-hidden="true"></span>'+esc(L("legendCurrent"))+'</span>'
    +'<span class="item"><span class="legend-neighbour" aria-hidden="true"></span>'+esc(L("legendNeighbour"))+'</span></div>'
    +'<p class="source-note" style="margin-top:16px"><strong>'+esc(L("boundaryWords"))+'</strong></p>'
    +'<div class="neighbour-list">'+neighbours+'</div>'
    +'<p class="source-note">'+esc(L("mapSource"))+(mapNote?" "+esc(mapNote):"")+'</p>';
  cityView.innerHTML=
    '<div class="city-hero"><span class="region">'+esc(t([a[0],a[1]]))+'</span>'
    +'<h1>'+esc(a[2])+'</h1><p class="tag">'+esc(t(c.tag))+'</p>'
    +'<p class="lede">'+esc(t(c.why))+'</p>'
    +'<div class="city-actions"><a class="btn ghost-light" href="#areas">'+esc(L("back"))+'</a>'
    +'<button class="btn red" type="button" id="cityAsk">'+esc(L("ask")+a[2])+' →</button></div></div>'
    +'<nav class="city-nav" aria-label="City guides">'+nav+'</nav>'
    +'<section class="block"><div class="wrap" style="margin-top:18px">'
    +'<p class="kicker">'+esc(a[2])+'</p><h2 class="title">'+esc(L("glance"))+'</h2>'+glance
    +mapSection
    +'<h2 class="title" style="margin-top:36px">'+esc(L("prices"))+'</h2>'
    +'<div class="price-grid">'
    +'<div class="price-tile"><b>'+esc(c.prices[0])+'</b><span>'+esc(L("sfh"))+'</span></div>'
    +'<div class="price-tile"><b>'+esc(t([c.prices[1],c.prices[1]==="Rare"?"罕有":(c.prices[1]==="None"?"沒有":(c.prices[1]==="Rare in Hills"?"山區罕有":c.prices[1]))]))+'</b><span>'+esc(L("condo"))+'</span></div>'
    +'<div class="price-tile"><b>'+esc(t([c.prices[2],c.prices[2]==="Rare"?"罕有":(c.prices[2]==="None"?"沒有":(c.prices[2]==="Rare in Hills"?"山區罕有":c.prices[2]))]))+'</b><span>'+esc(L("th"))+'</span></div>'
    +'</div><p class="source-note">'+esc(t([c.prices[3],c.prices[4]]))+' '+esc(L("source"))+': <a href="'+esc(c.prices[5])+'" target="_blank" rel="noopener">'+esc(c.prices[5].replace(/^https?:\/\//,"").split("/")[0])+'</a></p>'
    +'<h2 class="title" style="margin-top:36px">'+esc(L("schools"))+'</h2>'
    +'<p class="school-note">'+esc(L("schoolNote"))+'</p>'+schools
    +'<div class="city-cols">'
    +card(L("transit"),d.transit)+card(L("housing"),d.housing)
    +card(L("daily"),d.daily)+card(L("check"),d.check)
    +card(L("eat"),c.eat)+card(L("parks"),c.parks)+card(L("people"),c.people)+card(L("biz"),c.biz)
    +'</div>'
    +'<h2 class="title" style="margin-top:36px">'+esc(L("hoods"))+' ('+c.hoods.length+')</h2>'
    +'<div class="hood-grid">'+hoods+'</div>'
    +'<h2 class="title" style="margin-top:36px">'+esc(L("hist"))+'</h2><p class="sub" style="max-width:none">'+esc(t(c.hist))+'</p>'
    +'<p class="source-note">'+esc(L("disclaimer"))+'</p>'
    +'<div class="city-actions"><button class="btn red" type="button" id="cityAsk2">'+esc(L("ask")+a[2])+' →</button>'
    +'<a class="btn" href="tel:+16503945303">☎ (650) 394-5303</a></div>'
    +'</div></section>'
    +'<div class="city-pager"><a class="btn" href="#city/'+slugOf(prev[2])+'">'+esc(L("prev"))+': '+esc(prev[2])+'</a>'
    +'<a class="btn" href="#city/'+slugOf(next[2])+'">'+esc(L("next"))+': '+esc(next[2])+'</a></div>';
  function ask(){
    showHome();
    setEnquiry("city:"+a[2], t(["City guide: "+a[2],"城市指南："+a[2]]),
      t(["Hi Vicki, I’d like to know more about living in "+a[2]+" — neighbourhoods, schools and current prices.",
         "Vicki 您好，我想了解 "+a[2]+" 的社區、學區與目前樓價。"]));
  }
  document.getElementById("cityAsk").addEventListener("click",ask);
  document.getElementById("cityAsk2").addEventListener("click",ask);
  wireMapControls(slug);
  mountCityMap(slug);
  document.title=a[2]+" City Guide — Boundary Map, Schools, Prices, Neighbourhoods | Vicki Wong";
}
function showCity(slug){
  currentBlog=null;
  currentBlogIndex=false;
  document.querySelectorAll("main > *:not(#cityView)").forEach(function(el){ el.hidden=true; });
  cityView.hidden=false;
  renderCity(slug);
  window.scrollTo({top:0,left:0,behavior:"instant"});
}
function showHome(){
  destroyCityMap();
  currentCity=null;
  currentBlog=null;
  currentBlogIndex=false;
  cityView.hidden=true;
  blogView.hidden=true;
  blogIndex.hidden=true;
  document.querySelectorAll("main > *:not(#cityView):not(#blogView):not(#blog)").forEach(function(el){ el.hidden=false; });
  document.title="Menlo Park, Mountain View, Palo Alto, San Jose, Santa Clara Listing Agent | Vicki Wong";
}
function route(){
  var h=location.hash.replace(/^#/,"")||window.__ROUTE__||"";
  if(h.indexOf("city/")===0){ showCity(h.slice(5)); return; }
  if(h==="blog"){ showBlogIndex(); return; }
  if(h.indexOf("blog/")===0){ showBlog(h.slice(5)); return; }
  var wasCity=!!currentCity||!!currentBlog||currentBlogIndex;
  showHome();
  if(h&&wasCity){
    var target=document.getElementById(h);
    if(target) setTimeout(function(){ target.scrollIntoView({behavior:"instant"}); },0);
  }
}
window.addEventListener("hashchange",route);

/* ---------- blog ---------- */
var BLOG_POSTS=[
{slug:"prop-19-property-tax-transfer",cat:["Tax · Sellers 55+","稅務 · 55 歲以上賣家"],read:["10 min read","閱讀約 10 分鐘"],
title:["California Prop 19: Carry Your Low Property-Tax Base to Your Next Home","加州 Prop 19：把舊屋低地稅基數搬到新屋"],
deck:["If you are 55 or older and have owned your Bay Area home for many years, your property-tax base may be far below today’s market value. Prop 19 lets you transfer that base to a replacement home anywhere in California — if you meet the age, residence, timing and filing rules. This guide works through each one, with the calculation most people get wrong.","如果您已年滿 55 歲、在灣區自住多年，您的地稅基數可能遠低於今天的市值。Prop 19 容許您把這個基數轉移到加州任何一間替代自住屋 — 前提是符合年齡、自住、期限與申報規則。本指南逐項講解，包括最多人計錯的公式。"],
facts:[["55+",["Age on the day you sell the old home","出售舊屋當日的年齡"]],["3×",["Lifetime transfers per eligible person","每位合資格人士一生可用次數"]],["2 years",["To buy or build the replacement home","買入或建成替代屋的期限"]],["BOE-19-B",["Claim form — file within 3 years","申報表格 — 3 年內提交"]]],
intro:[["Proposition 19 took effect for base-year transfers on April 1, 2021, replacing the older Propositions 60/90/110 rules. The two big improvements: the replacement home can be in any California county, not just your own or a cooperating county, and you can use the transfer up to three times in your lifetime instead of once. Severely and permanently disabled homeowners and victims of a Governor-declared wildfire or natural disaster can also qualify, without the age requirement.","Prop 19 的稅基轉移由 2021 年 4 月 1 日起生效，取代舊有的 Prop 60／90／110。兩大改進：替代屋可以位於加州任何縣，不再限於同縣或合作縣；而且一生可用三次，不再是一次。嚴重永久傷殘業主，以及州長宣佈的野火或自然災害受害者，亦可合資格，且不受年齡限制。"]],
sections:[
{h:["What Prop 19 does — and what it does not do","Prop 19 做甚麼 — 又不做甚麼"],
p:[["What transfers is your old home’s factored base year value: the assessed value your tax bill is built on, including the small annual inflation adjustments under Prop 13. It is not your whole tax bill. Your new home is taxed at the new address’s tax rate, and direct levies, Mello-Roos charges, HOA dues and insurance are whatever applies to the new property. Two homes with the same transferred base can still have noticeably different bills.","轉移的是舊屋的 factored base year value（經通脹調整的稅基）：即稅單所依據的應課稅值，包括 Prop 13 下每年小幅通脹調整。轉移的不是整張稅單。新屋按新地址的稅率徵稅，直接徵費、Mello-Roos、HOA 費與保險亦按新物業計算。兩間稅基相同的屋，稅單仍可相差不少。"],
["Prop 19 is a property-tax rule. It does not change income tax on the sale itself — that is governed separately, mainly by the $250,000 / $500,000 home-sale exclusion covered in the First-Time Seller Guide. And it only works inside California: buying your replacement home in another state ends the transfer.","Prop 19 是地稅規則，不改變出售本身的入息稅 — 那方面主要由 $250,000／$500,000 自住屋出售豁免規管，詳見《首次賣家指南》。而且只適用於加州境內：替代屋買在外州，轉移便不成立。"]],
ul:[]},
{h:["Who qualifies","誰合資格"],
p:[["All of the following must line up. The age test is the one most often misread: you must be at least 55 on the date the original home is sold, not on the date you buy the replacement. You can buy the replacement before turning 55, as long as you are 55 when the old home sells.","以下條件須全部符合。最常被誤讀的是年齡：您必須在出售舊屋當日已年滿 55 歲，而不是買替代屋當日。您可以先買替代屋、未滿 55 歲，只要賣舊屋時已夠 55 歲便可。"]],
ul:[["Age 55 or older when the original home is sold (or severely and permanently disabled, or a qualifying disaster victim).","出售舊屋時年滿 55 歲（或嚴重永久傷殘、或合資格災害受害者）。"],
["Both homes are your principal residence, eligible for the homeowners’ exemption or disabled veterans’ exemption. Rentals and vacation homes do not qualify.","兩間屋都是您的主要居所，合資格申請 homeowners’ exemption 或 disabled veterans’ exemption。出租屋與度假屋不合資格。"],
["The original home is sold for consideration, and the replacement is bought or newly built within two years before or after that sale.","舊屋須以有償方式出售，替代屋須在出售前後兩年內買入或新建成。"],
["At least one of the two transactions — the sale or the replacement purchase/construction — occurs on or after April 1, 2021.","兩宗交易中至少一宗（出售或買入／建成替代屋）發生在 2021 年 4 月 1 日或之後。"],
["Up to three transfers per eligible person in a lifetime, so a married couple may each have their own three — plan the sequence if you may move more than once.","每位合資格人士一生最多三次，夫婦各有三次 — 如可能多次搬遷，應預先規劃次序。"]]},
{h:["The calculation: 100%, 105% or 110%","計算方法：100%、105% 或 110%"],
p:[["If the replacement home’s full cash value is at or below a threshold based on your old home’s sale value, your entire old base transfers unchanged. The threshold depends on when you buy: 100% of the old home’s value if you buy before selling, 105% if you buy within the first year after the sale, and 110% if you buy within the second year.","如果替代屋的市值不超過按舊屋售價計算的門檻，舊稅基可原封不動全數轉移。門檻視乎買入時間：賣屋前買入為舊屋價值的 100%，賣後第一年內買入為 105%，第二年內買入為 110%。"],
["If the replacement costs more than the threshold, you do not lose the benefit — only the amount above the threshold is added to your transferred base. That partial relief is what makes Prop 19 workable in the Bay Area, where the next home often costs as much as or more than the one sold.","如果替代屋價格高於門檻，您不會失去福利 — 只有超出門檻的部分會加到轉移的稅基上。這種部分寬減令 Prop 19 在灣區切實可行，因為下一間屋往往與賣出的屋同價甚至更貴。"]],
ul:[["Bought before the sale: threshold = 100% of the original home’s full cash value.","賣屋前買入：門檻 = 舊屋市值的 100%。"],
["Bought within year 1 after the sale: threshold = 105%.","賣後第一年內買入：門檻 = 105%。"],
["Bought within year 2 after the sale: threshold = 110%. After two years, no transfer.","賣後第二年內買入：門檻 = 110%。超過兩年，不能轉移。"],
["New base = old factored base + max(0, replacement value − threshold).","新稅基 = 舊稅基 + max(0，替代屋價值 − 門檻）。"]]},
{h:["Timing, filing and the interim tax bill","期限、申報與過渡期稅單"],
p:[["The transfer is not automatic and escrow does not file it for you. After both transactions are complete and you are living in the replacement home, you file form BOE-19-B with the assessor of the county where the replacement home sits, with proof of age. Filing within three years of buying or completing the replacement home gives retroactive relief; filing later still works, but only from the year you file — the earlier years are not refunded.","轉移不是自動的，escrow 亦不會代您申報。兩宗交易完成、您已入住替代屋後，須向替代屋所在縣的 Assessor 提交 BOE-19-B 表格及年齡證明。在買入或建成替代屋後三年內提交，可獲追溯寬減；遲交仍可，但只由提交該年起計，之前年份不獲退回。"],
["Expect an interim bill based on the replacement home’s full market value while the claim is processed. Keep paying it — once the claim is approved, the county adjusts the assessment and refunds or credits the difference for the retroactive period. Some counties charge a processing fee; check with the assessor when you file. If you buy first and sell later, tax on the new home at full value for the overlap period is generally not refunded.","申報處理期間，預期會先收到按替代屋全市值計算的稅單。請照常繳付 — 申報獲批後，縣政府會調整應課稅值，並就追溯期退回或抵扣差額。部分縣收取處理費，提交時請向 Assessor 查詢。如先買後賣，重疊期間新屋按全市值繳付的稅款一般不獲退回。"]],
ul:[]},
{h:["Planning points for Bay Area movers","灣區搬遷規劃要點"],
p:[["Downsizing at a similar price is the classic win: sell for $2,000,000, buy for $2,000,000 within two years, and a $300,000 base can move across intact. Moving counties — say Santa Clara to Alameda, or the Peninsula to the East Bay — no longer blocks the transfer. The decisions that matter are sequencing (buy-first gets only the 100% threshold; waiting into year two gets 110% but means renting or carrying two homes), and using your three lifetime transfers wisely if another move is likely.","以相近價格縮小居住面積是典型得益：以 $2,000,000 賣出、兩年內以 $2,000,000 買入，$300,000 稅基可完整搬過去。跨縣搬遷（例如 Santa Clara 到 Alameda，或半島到東灣）不再構成障礙。關鍵決定在於次序（先買只有 100% 門檻；等到第二年有 110%，但要租屋或同時持有兩間屋），以及如日後可能再搬，如何善用一生三次的機會。"],
["Do not confuse this with Prop 19’s other half: the parent-child and grandparent-grandchild transfer exclusion, which Prop 19 narrowed considerably and which uses different forms and rules. If family transfer planning is part of your move, get advice on that separately and early.","不要與 Prop 19 的另一部分混淆：父母子女及祖孫之間的物業轉移豁免 — Prop 19 大幅收窄了該豁免，表格與規則亦不同。如搬遷涉及家庭轉移規劃，應及早另行諮詢。"]],
ul:[]}],
example:{title:["Worked example — downsizing in the Bay Area","實例 — 灣區縮小居住面積"],
rows:[[["Old home factored base year value","舊屋稅基"],"$300,000"],[["Old home sale price (full cash value)","舊屋售價（市值）"],"$2,000,000"],[["Replacement bought in year 2 for","第二年買入替代屋價格"],"$2,200,000"],[["Threshold: 110% × $2,000,000","門檻：110% × $2,000,000"],"$2,200,000"],[["Amount added above threshold","超出門檻加額"],"$0"]],
total:[["New assessed base on the replacement home","替代屋新應課稅基"],"$300,000"],
note:["Without Prop 19 the new home would be assessed near its $2,200,000 price. With it, the base stays at $300,000 — the actual tax bill then depends on the new address’s rate and levies. Try your own numbers in the calculator below.","沒有 Prop 19，新屋會按接近 $2,200,000 的價格評稅。有了 Prop 19，稅基維持 $300,000 — 實際稅單再按新地址的稅率與徵費計算。用下方計算機試算您的數字。"]},
calc:"prop19",
steps:[[["Check age and dates before listing","上市前核對年齡與日期"],["Confirm you will be 55 on the sale date, and map the two-year window for buying or building the replacement.","確認出售當日已年滿 55 歲，並規劃買入或建成替代屋的兩年期限。"]],
[["Sell the original home","出售舊屋"],["Keep the closing statement — the sale value sets your 100% / 105% / 110% threshold.","保留成交結算單 — 售價決定您的 100%／105%／110% 門檻。"]],
[["Buy or build within two years","兩年內買入或建成"],["Move in and make it your principal residence; claim the homeowners’ exemption.","入住並作為主要居所；申請 homeowners’ exemption。"]],
[["File BOE-19-B within three years","三年內提交 BOE-19-B"],["File with the replacement county’s assessor, with proof of age, for retroactive relief.","向替代屋所在縣 Assessor 提交，附年齡證明，以獲追溯寬減。"]],
[["Pay the interim bill, then reconcile","先繳過渡期稅單，再核對調整"],["Pay bills as issued; after approval, check the adjusted assessment and refund or credit.","按稅單繳付；獲批後核對調整後的應課稅值與退回／抵扣金額。"]]],
mistakes:[[["⚠ Assuming it is automatic","⚠ 以為自動辦理"],["No claim form means no transfer. Escrow, the lender and the assessor do not file BOE-19-B for you.","不交表格就沒有轉移。Escrow、貸款機構與 Assessor 都不會代您提交 BOE-19-B。"]],
[["⚠ Counting age from the purchase","⚠ 以買入日計算年齡"],["The test is age 55 on the sale date of the original home. Selling a month before your 55th birthday can forfeit the transfer.","測試是出售舊屋當日是否年滿 55 歲。在 55 歲生日前一個月出售，可能喪失轉移資格。"]],
[["⚠ Expecting the same tax bill","⚠ 以為稅單金額不變"],["Only the base transfers. The new tax rate, direct levies and Mello-Roos at the new address still apply.","轉移的只是稅基。新地址的稅率、直接徵費與 Mello-Roos 照樣適用。"]],
[["⚠ Missing the two-year window","⚠ 錯過兩年期限"],["Buy or complete construction more than two years from the sale and there is no transfer, however good the reason.","在出售兩年後才買入或建成，無論理由多充分都不能轉移。"]]],
faq:[[["Can I buy a more expensive home and still benefit?","買更貴的屋仍可受惠嗎？"],["Yes. Only the amount above your 100% / 105% / 110% threshold is added to the transferred base, so a pricier replacement still keeps most of the benefit.","可以。只有超出 100%／105%／110% 門檻的部分會加到稅基上，所以買更貴的替代屋仍可保留大部分福利。"]],
[["Does a condo or townhouse qualify?","公寓或聯排屋合資格嗎？"],["Generally yes, if it is your principal residence and eligible for the homeowners’ exemption. The property type matters less than how you use it.","一般可以，前提是作為主要居所並合資格申請 homeowners’ exemption。物業類型不如用途重要。"]],
[["What if I am under 55 but disabled?","未滿 55 歲但傷殘怎麼辦？"],["Severely and permanently disabled homeowners can qualify without the age requirement, with physician certification under the statutory definition.","嚴重永久傷殘業主可不受年齡限制合資格，須按法定定義提供醫生證明。"]],
[["Can I move out of California?","可以搬到加州以外嗎？"],["No — the replacement home must be in California. An out-of-state purchase is assessed under that state’s rules.","不可以 — 替代屋必須位於加州。外州物業按該州規則評稅。"]]],
checklist:[["Proof of age (driver’s licence, passport or birth certificate)","年齡證明（駕照、護照或出生證明）"],["Closing statements for both the sale and the purchase","出售與買入兩宗交易的成交結算單"],["Homeowners’ exemption on the replacement home","替代屋的 homeowners’ exemption"],["Form BOE-19-B filed with the replacement county assessor","向替代屋所在縣 Assessor 提交 BOE-19-B"],["Calendar reminders: 2-year purchase window, 3-year filing deadline","日曆提醒：兩年買入期限、三年申報期限"]],
sources:[["California Board of Equalization — Prop 19 base year value transfer FAQ (LTA 2024/044)","https://www.boe.ca.gov/proptaxes/pdf/lta24044.pdf"],["Santa Cruz County Assessor — Proposition 19","https://assessor.santacruzcountyca.gov/PropertyTaxSavings/Proposition19.aspx"]],
ask:["selling","Hi Vicki, I’m 55+ and thinking of moving. Can you help me check whether Prop 19 would let me carry my property-tax base to my next home?","Vicki 您好，我已年滿 55 歲並考慮搬遷。可以幫我看看 Prop 19 能否讓我把地稅基數搬到下一間屋嗎？"]},
{slug:"1031-exchange-guide",cat:["Tax · Investment Sellers","稅務 · 投資物業賣家"],read:["11 min read","閱讀約 11 分鐘"],
title:["The 1031 Exchange Guide: Sell Investment Property and Defer the Tax","1031 Exchange 完整指南：延稅賣出投資物業"],
deck:["Section 1031 of the Internal Revenue Code lets you sell investment or business real estate and reinvest in other qualifying real estate without paying tax on the gain at the time of sale. The tax is deferred, not forgiven — and the deadlines are unforgiving. Here is how a delayed exchange works, what can go wrong, and the California reporting layer many sellers miss.","《國內稅收法》第 1031 條容許您出售投資或商業房地產，再投資於其他合資格房地產，而無須在出售時就收益繳稅。稅款是延遲，不是免除 — 而且期限毫無寬限。以下講解延遲交換如何運作、常見出錯位，以及許多賣家忽略的加州申報要求。"],
facts:[["45 days",["To identify replacement property, in writing","以書面識別替代物業的期限"]],["180 days",["To close on the replacement property","完成替代物業交易的期限"]],["QI",["Qualified intermediary must hold the proceeds","須由 qualified intermediary 保管款項"]],["Form 8824",["IRS reporting for the exchange year","交換年度的 IRS 申報表格"]]],
intro:[["Most 1031 exchanges are delayed exchanges: you sell first, a qualified intermediary (QI) holds the proceeds, you identify replacement property within 45 days, and you close within 180 days. The planning has to happen before the first sale closes — once you receive the money yourself, the exchange is generally lost.","大多數 1031 exchange 是延遲交換：先出售，由 qualified intermediary（QI）保管款項，45 天內識別替代物業，180 天內完成交易。規劃必須在第一宗出售成交前完成 — 一旦您親自收取款項，交換一般便告失效。"]],
sections:[
{h:["What a 1031 exchange is — and is not","1031 exchange 是甚麼 — 又不是甚麼"],
p:[["Since 2018, Section 1031 applies only to real property held for investment or productive use in a trade or business. “Like-kind” is broad for real estate: a rental house can exchange into an apartment building, raw land into a warehouse, one condo into several smaller rentals. What does not qualify: your primary residence, a vacation home used personally, property held primarily for sale (flips and dealer inventory), and U.S. property exchanged for property outside the United States.","自 2018 年起，第 1031 條只適用於持有作投資或商業用途的房地產。房地產的「like-kind」（同類）定義寬廣：出租屋可換公寓大廈、空地可換倉庫、一間公寓可換多間較小的出租物業。不合資格的包括：主要居所、個人使用的度假屋、主要持有作出售的物業（炒賣與經銷存貨），以及以美國物業換取美國境外物業。"],
["Deferral works by carrying your old basis into the new property. The deferred gain — including depreciation you claimed over the years — stays embedded in the replacement property and is taxed when you later sell without another exchange. Repeated exchanges can defer for decades, but each one must independently meet the rules.","延稅的原理是把舊物業的成本基礎（basis）帶入新物業。延遲的收益 — 包括多年來申報的折舊 — 會留在替代物業內，日後出售而不再交換時便須繳稅。重複交換可延稅數十年，但每一次都必須獨立符合規則。"]],
ul:[]},
{h:["The two clocks: 45 days and 180 days","兩個期限：45 天與 180 天"],
p:[["Both clocks start on the day the relinquished property’s sale closes, run on calendar days (weekends and holidays count), and run at the same time — the 180 days includes the 45. The replacement must be received by the earlier of 180 days after the sale or the due date, including extensions, of your tax return for the year of the sale, which can shorten the window for year-end sales.","兩個期限都由出售物業成交當日起計，按曆日計算（週末與假期照計），而且同時進行 — 180 天包括 45 天在內。替代物業須在出售後 180 天或該年度報稅期限（包括延期）兩者較早者之前取得，年底出售的窗口可能因此縮短。"]],
ul:[["Identification must be in writing, signed, and delivered to the QI (or another party to the exchange) within 45 days, describing the property clearly, e.g. by street address.","識別須以書面、簽署，並在 45 天內交付 QI（或交換的另一方），清楚描述物業，例如街道地址。"],
["Three-property rule: identify up to three properties of any value — the most common approach.","三物業規則：可識別最多三個任何價值的物業 — 最常用的做法。"],
["200% rule: identify more than three if their combined value does not exceed 200% of the property sold.","200% 規則：如總價值不超過已售物業的 200%，可識別多於三個。"],
["95% rule: identify any number with no value cap, but you must actually acquire at least 95% of the total identified value.","95% 規則：可識別任意數量、無價值上限，但必須實際取得已識別總價值的至少 95%。"]]},
{h:["The money rules: deferring all of the gain","資金規則：全數延遲收益"],
p:[["To defer the entire gain, generally reinvest all of the net sale proceeds and buy replacement property of equal or greater value, replacing any debt you paid off with new debt or additional cash. Anything you keep — cash, or debt relief you do not replace — is “boot”, and gain is recognised up to the amount of boot received. A partial exchange is allowed; it just means partial tax.","要全數延遲收益，一般須把全部淨出售款項再投資，並買入價值相等或更高的替代物業，同時以新貸款或額外現金補回已償還的債務。任何保留的款項 — 現金，或未補回的債務減免 — 都屬於「boot」，收益會按 boot 金額確認。部分交換是容許的，只是要繳部分稅款。"],
["The QI is structural, not paperwork. The intermediary — who cannot be you, a related party, or generally your agent such as your attorney or accountant from the past two years — holds the proceeds under a written exchange agreement signed before the sale closes, and disburses them to buy the replacement. Touching the money, even briefly, can disqualify the exchange. Vet the QI’s solvency and experience: they will hold your capital for weeks or months.","QI 是結構性安排，不是文書手續。中介人 — 不能是您本人、關聯方，一般也不能是過去兩年內的代理人如您的律師或會計師 — 按出售成交前簽署的書面交換協議保管款項，並撥款買入替代物業。即使短暫接觸款項，也可令交換失效。應審查 QI 的償付能力與經驗：他們會保管您的資金數週至數月。"]],
ul:[]},
{h:["The California layer: FTB 3840 and withholding","加州層面：FTB 3840 與預扣稅"],
p:[["Exchanging California property for property in another state does not erase California’s claim. The deferred gain keeps its California source, and you must file Form FTB 3840 for the year of the exchange and every later year until the gain is recognised — even if you move away and have no other California filing requirement. When the replacement is eventually sold, California taxes the California-source portion. Exchanging into other California property does not require FTB 3840.","以加州物業換取外州物業，不會消除加州的徵稅權。延遲收益保留其加州來源，您須在交換年度及之後每一年提交 FTB 3840 表格，直至收益確認為止 — 即使您搬離加州、沒有其他加州申報要求亦然。日後出售替代物業時，加州會就加州來源部分徵稅。換取加州境內物業則無須 FTB 3840。"],
["California also generally withholds 3⅓% of the sale price at closing unless an exemption applies or the exchange is properly certified through escrow and the QI — coordinate this before closing, not after. And note the contrast with Prop 19: a 1031 exchange defers income tax, but a California replacement property is still reassessed for property tax at its purchase price. The two programs solve different taxes.","加州一般亦會在成交時預扣售價的 3⅓%，除非符合豁免或交換已透過 escrow 與 QI 正確證明 — 應在成交前協調，不要事後處理。另請注意與 Prop 19 的分別：1031 exchange 延遲入息稅，但加州替代物業仍會按買入價重新評定地稅。兩個計劃處理的是不同的稅。"]],
ul:[]},
{h:["Variations and risks worth knowing","值得了解的變化形式與風險"],
p:[["A reverse exchange lets you acquire the replacement before selling, using an exchange accommodation titleholder to park one of the properties, with the same 45/180-day discipline. Improvement exchanges can direct exchange funds into construction on the replacement, but only value in place by day 180 counts. Fractional Delaware Statutory Trust (DST) interests are marketed as replacement property for hands-off investors; they carry fees, illiquidity and sponsor risk, and need independent advice. Related-party exchanges and changing how title is held between the two legs are both heavily scrutinised — same taxpayer should generally sell and buy.","逆向交換容許您先取得替代物業再出售，透過 exchange accommodation titleholder 暫持其中一項物業，同樣受 45／180 天紀律約束。改良交換可把交換資金用於替代物業的建築工程，但只有第 180 天前已完成的價值才計算。Delaware Statutory Trust（DST） fractional interests 被推廣為免管理的替代物業；但涉及費用、流動性低與保薦人風險，須獨立諮詢。關聯方交換，以及兩段交易之間改變業權持有方式，都會受到嚴格審查 — 一般應由同一納稅人出售與買入。"],
["There is no simple statutory holding period that makes a property “investment” property — intent and facts matter, which is why converting a home to a rental, or moving into a former rental, needs advice well before either transaction.","法律沒有簡單的持有期可令物業自動成為「投資」物業 — 意圖與事實至關重要，因此把自住屋轉出租、或搬入舊出租屋，都應在交易前及早諮詢。"]],
ul:[]}],
example:{title:["Worked example — simplified, before costs and debt","實例 — 簡化版，未計成本與債務"],
rows:[[["Rental property sale price","出租物業售價"],"$1,500,000"],[["Adjusted basis (after depreciation)","調整後成本基礎（折舊後）"],"$700,000"],[["Realised gain","已實現收益"],"$800,000"],[["Replacement property purchased","買入替代物業"],"$1,600,000"],[["Cash kept (boot)","保留現金（boot）"],"$0"]],
total:[["Gain recognised now / deferred","現時確認／延遲的收益"],"$0 / $800,000"],
note:["If instead you kept $100,000 of the proceeds as cash boot, up to $100,000 of gain would generally be recognised in the exchange year, with the rest deferred. Your CPA models the real numbers with debt, exchange expenses and depreciation.","如改為保留 $100,000 款項作為現金 boot，一般會有最多 $100,000 收益在交換年度確認，其餘延遲。實際數字由您的會計師按債務、交換費用與折舊計算。"]},
calc:"exchange1031",
steps:[[["Plan before listing","上市前規劃"],["Talk to your CPA and engage a QI before the relinquished property closes; line up replacement candidates early.","在出售物業成交前與會計師商討並聘用 QI；及早物色替代物業。"]],
[["Sell through the QI","透過 QI 出售"],["Sign the exchange agreement before closing; proceeds go directly to the QI, never to you.","成交前簽署交換協議；款項直接交 QI，絕不經您手。"]],
[["Identify within 45 days","45 天內識別"],["Deliver a signed, written identification of replacement property to the QI.","向 QI 交付已簽署的替代物業書面識別。"]],
[["Close within 180 days","180 天內完成"],["The QI disburses funds to acquire the replacement; title goes to the same taxpayer.","QI 撥款取得替代物業；業權歸同一納稅人。"]],
[["Report the exchange","申報交換"],["File IRS Form 8824 for the sale year; file FTB 3840 annually if California property was exchanged out of state.","在出售年度提交 IRS 8824 表格；如加州物業換到外州，每年提交 FTB 3840。"]]],
mistakes:[[["⚠ Receiving the proceeds","⚠ 親自收取款項"],["Actual or constructive receipt of sale proceeds generally kills a deferred exchange. The QI must hold the money.","實際或推定收取出售款項，一般會令延遲交換失效。款項必須由 QI 保管。"]],
[["⚠ Starting after the sale closes","⚠ 成交後才開始"],["A QI engaged after closing cannot fix a completed taxable sale. Set the exchange up first.","成交後聘用的 QI 無法挽救已完成的應稅出售。必須先設立交換。"]],
[["⚠ Treating deadlines as business days","⚠ 以為期限按工作日計"],["45 and 180 days are calendar days. A deadline on a weekend or holiday is still the deadline.","45 天與 180 天都是曆日。期限落在週末或假期，仍是期限。"]],
[["⚠ Exchanging into a primary home","⚠ 換入主要居所"],["Replacement property must be held for investment or business use. Moving straight in undermines the exchange.","替代物業必須持有作投資或商業用途。立即搬入會損害交換資格。"]]],
faq:[[["Can a condo exchange into a single-family rental?","公寓可換獨立屋出租物業嗎？"],["Yes — for real estate, like-kind is about the nature of the property, not its grade, type or location within the U.S.","可以 — 就房地產而言，like-kind 指物業性質，而非等級、類型或美國境內地點。"]],
[["Can I exchange into property in another state?","可以換到外州物業嗎？"],["Yes for federal purposes. If the property you gave up was in California, file FTB 3840 every year until the deferred California gain is recognised.","聯邦層面可以。如您交出的是加州物業，須每年提交 FTB 3840，直至延遲的加州收益確認為止。"]],
[["What if I cannot find a replacement in time?","如未能及時找到替代物業怎麼辦？"],["The exchange fails and the gain is generally taxable in the year of sale. Identifying backup properties within the 45 days is the usual protection.","交換失敗，收益一般在出售年度應稅。在 45 天內識別後備物業是常見保障。"]],
[["Can I do a 1031 exchange on my own home?","自住屋可以做 1031 exchange 嗎？"],["No. A primary residence does not qualify; the $250,000 / $500,000 home-sale exclusion is the relevant relief instead.","不可以。主要居所不合資格；相關寬減是 $250,000／$500,000 自住屋出售豁免。"]]],
checklist:[["CPA and QI engaged before the sale closes","出售成交前聘用會計師與 QI"],["Exchange agreement signed; escrow instructed to pay the QI","簽署交換協議；指示 escrow 付款予 QI"],["Written identification delivered by day 45","第 45 天前交付書面識別"],["Replacement closed by day 180 (or tax-return due date if earlier)","第 180 天前完成替代交易（如報稅期限較早則按該期限）"],["Form 8824 filed; FTB 3840 diarised if exchanging out of California","提交 8824 表格；如換出加州，記錄 FTB 3840 年度申報"]],
sources:[["IRS — Like-kind exchanges, real estate tax tips","https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips?ref=blog.ghost.cointracker.io"],["IRS — Like-kind exchanges under IRC Section 1031 (FS-2008-18)","https://www.irs.gov/newsroom/like-kind-exchanges-under-irc-code-section-1031"]],
ask:["investment","Hi Vicki, I’m considering selling an investment property and doing a 1031 exchange. Can we talk through timing and replacement options?","Vicki 您好，我考慮出售投資物業並進行 1031 exchange。可以談談時間安排與替代物業選擇嗎？"]},
{slug:"first-time-buyer-guide",cat:["First-Time Buyer","首次買家"],read:["12 min read","閱讀約 12 分鐘"],
title:["First-Time Buyer Guide for the Bay Area: Down Payment, Loans, Assistance and Offers","灣區首次買樓指南：首期、貸款、援助與出價"],
deck:["Buying your first Bay Area home is a sequence of numbers and deadlines: what monthly payment you can carry, how much cash you need to close, which loan and assistance programs fit, and how to write an offer that wins without waiving protections you do not understand. This guide walks the whole sequence in order.","在灣區買第一間屋，是一連串數字與期限：您能負擔多少月供、成交需要多少現金、哪種貸款與援助計劃合適，以及如何寫出有競爭力又不放棄您不理解的保障的 offer。本指南按次序走完整個流程。"],
facts:[["3% / 3.5%",["Possible down payment: conventional / FHA, if eligible","可能首期：合資格 conventional／FHA"]],["2–5%",["Typical closing costs, per the CFPB","一般成交費用（CFPB）"]],["Pre-approval",["Get it before touring seriously","認真睇樓前先取得"]],["CalHFA",["State assistance via approved lenders","經核准貸款機構的州援助"]]],
intro:[["Start with the monthly payment, not the maximum a lender will approve. Your total payment includes principal and interest, property taxes, homeowner’s insurance, mortgage insurance if your down payment is under 20%, and HOA dues if any — plus maintenance and utilities the mortgage statement never shows. Keep an emergency cushion of roughly three to six months of expenses outside the purchase; a home bought with every last dollar is fragile.","由每月供款開始，而不是貸款機構批准的最高額。總供款包括本金與利息、地稅、房屋保險、首期低於 20% 時的按揭保險，以及（如有）HOA 費 — 另加按揭月結單不會顯示的維修與水電費。在買樓資金以外保留約三至六個月開支的應急儲備；用盡每一分錢買樓，財務會很脆弱。"]],
sections:[
{h:["Cash to close: the number that surprises buyers","成交現金：最令買家意外的數字"],
p:[["Your down payment is only part of the cash. The Consumer Financial Protection Bureau puts closing costs typically at 2% to 5% of the purchase price, on top of the down payment: lender charges, appraisal, title and escrow, government fees, and prepaid items such as the first year of insurance and initial escrow deposits for taxes and insurance. Earnest money, inspection fees and appraisal are usually paid earlier in the process, so cash leaves in stages, not all on closing day.","首期只是現金的一部分。消費者金融保護局（CFPB）指出，成交費用一般為樓價的 2% 至 5%，在首期以外另計：貸款機構收費、估價、產權與 escrow、政府費用，以及預付項目如首年保險與地稅保險的初始 escrow 存款。誠意金、驗樓費與估價費通常在流程較早階段支付，所以現金是分階段流出，不全在成交日。"],
["A smaller down payment is allowed — eligible conventional loans can go as low as 3% down and FHA loans 3.5% — but it raises the loan amount and usually adds mortgage insurance until you build enough equity. Compare the total monthly cost and how long mortgage insurance lasts, not just the cash saved upfront.","較低首期是容許的 — 合資格 conventional 貸款可低至 3% 首期，FHA 貸款 3.5% — 但貸款額會增加，而且通常要繳按揭保險直至累積足夠權益。應比較每月總成本與按揭保險持續多久，而不只是 upfront 節省的現金。"]],
ul:[]},
{h:["Loan options and California assistance","貸款選擇與加州援助"],
p:[["Conventional, FHA, VA (for eligible service members and veterans) and USDA (eligible rural areas) loans differ in down payment, credit flexibility, mortgage insurance and property requirements. There is no single credit-score line that fits every program and lender — get your actual file reviewed rather than relying on a number you read online.","Conventional、FHA、VA（合資格軍人與退伍軍人）與 USDA（合資格鄉郊地區）貸款在首期、信貸彈性、按揭保險與物業要求上各有不同。沒有一條適用於所有計劃與貸款機構的信貸分數線 — 應讓貸款機構審閱您的實際檔案，而不是依賴網上看到的數字。"],
["California’s CalHFA programs work through approved lenders, not directly. MyHome Assistance is a deferred-payment junior loan of up to 3.5% of the price with a CalHFA FHA loan, or 3% with a CalHFA conventional loan, for down payment and/or closing costs — no monthly payment, but it is a loan that comes due when you sell, refinance or pay off the first mortgage. Dream For All is a shared-appreciation loan for first-generation, first-time buyers, offered in application windows; when you sell, you repay the loan plus a share of appreciation. Income limits, education requirements and program windows change, so check current CalHFA terms before counting on any of it.","加州 CalHFA 計劃透過核准貸款機構運作，不直接放貸。MyHome Assistance 是延遲還款的次級貸款，配合 CalHFA FHA 貸款最高為樓價 3.5%，配合 CalHFA conventional 貸款最高 3%，可用於首期及／或成交費用 — 無須每月還款，但它是一筆貸款，在出售、再融資或還清第一按揭時到期。Dream For All 是為第一代首次買家而設的共享增值貸款，以申請窗口形式推出；出售時須償還貸款加一部分增值。收入上限、教育要求與計劃窗口會變，依賴任何援助前請查核 CalHFA 最新條款。"]],
ul:[]},
{h:["Pre-approval and comparing lenders","Pre-approval 與比較貸款機構"],
p:[["A pre-approval means a lender has pulled your credit and reviewed income, assets and debts, then stated what you can borrow. It is stronger than a pre-qualification based on numbers you supplied, and sellers in competitive Bay Area segments expect it with the offer. Compare more than one lender’s Loan Estimate — rate, points, lender fees and mortgage insurance together — and ask what would change the price of the loan.","Pre-approval 指貸款機構已查核您的信貸，並審閱收入、資產與債務，然後說明您可借多少。它比按您自報數字作出的 pre-qualification 更有力，灣區競爭激烈的市場板塊賣家會期望 offer 附上 pre-approval。比較多於一間貸款機構的 Loan Estimate — 利率、points、貸款機構費用與按揭保險一併看 — 並詢問甚麼會改變貸款價格。"],
["You will also sign a written buyer representation agreement before touring, covering services, duration and how your agent is compensated. Compensation is negotiable; read what you are agreeing to pay and under what conditions, and ask how it interacts with any amount a seller offers.","睇樓前您亦會簽署書面買家代理協議，涵蓋服務、期限與經紀報酬方式。報酬可以商議；請細閱您同意支付甚麼、在甚麼條件下支付，並詢問它與賣家提供的任何金額如何配合。"]],
ul:[["Documents lenders usually ask for: ID, recent pay stubs, W-2s and tax returns, bank and investment statements, and explanations for large deposits.","貸款機構通常要求的文件：身份證明、近期糧單、W-2 與稅表、銀行與投資結單，以及大額存款的說明。"],
["Gift funds from family are often allowed with a gift letter and paper trail — arrange the documentation before the money moves.","家人贈與資金通常容許，但須有贈與信與資金紀錄 — 在資金轉移前先安排文件。"],
["Avoid new debt, large unexplained deposits and job changes between pre-approval and closing without telling your lender.","在 pre-approval 與成交之間，避免新增債務、大額不明存款與轉工而不通知貸款機構。"]]},
{h:["Searching in the Bay Area without expensive surprises","在灣區搜尋物業，避免昂貴意外"],
p:[["Confirm school assignment by exact address, not by city name or listing text — district lines cut through neighbourhoods, and the city boundary is not the school boundary. For condos and townhouses, read the HOA budget, reserves, special assessments, litigation and insurance; a low price with a weak HOA can cost more than a higher-priced home. Check property-tax specifics: supplemental tax bills after purchase, Mello-Roos or other direct levies, and whether the seller’s low Prop 13 base will reset to your price — it generally will.","按確切地址確認學區派位，不要只看城市名或樓盤描述 — 學區界線會穿越社區，城市分界不等於學區分界。買公寓或聯排屋，要細閱 HOA 預算、儲備、特別徵費、訴訟與保險；HOA 財務弱的低價物業，總成本可能高於較貴的屋。查核地稅細節：買入後的 supplemental 稅單、Mello-Roos 或其他直接徵費，以及賣家的低 Prop 13 稅基會否按您的買入價重置 — 一般會。"],
["Also verify permits for additions, garage conversions and ADUs, insurability in fire-prone areas before you are committed, and commute reality at the hour you will actually travel.","亦要核實加建、車庫改建與 ADU 的許可，在承擔前確認火災高風險地區能否投保，以及在您實際出行的時間測試通勤。"]],
ul:[]},
{h:["Offer terms: price is only one lever","Offer 條款：價格只是其中一個槓桿"],
p:[["Sellers weigh certainty as well as price: earnest money, proof of funds, pre-approval strength, inspection, appraisal and loan contingencies, closing timeline, and flexibility such as a rent-back. Waiving contingencies can win a home and can also leave you owning problems you have not seen or paying an appraisal gap in cash. Understand exactly what each waiver risks before signing it — in a language you fully understand.","賣家會同時衡量確定性與價格：誠意金、資金證明、pre-approval 強度、驗樓、估價與貸款 contingencies、成交時間表，以及 rent-back 等彈性。放棄 contingencies 可以贏得物業，也可以令您承擔未看見的問題，或以現金補估價差額。簽署前要確切理解每項放棄的風險 — 用您完全理解的語言。"]],
ul:[]}],
example:{title:["Worked example — cash to close on a $1,200,000 home","實例 — $1,200,000 物業的成交現金"],
rows:[[["Purchase price","買入價"],"$1,200,000"],[["Down payment at 10%","首期 10%"],"$120,000"],[["Closing costs at 2.5% (illustrative)","成交費用 2.5%（示範）"],"$30,000"],[["Loan amount","貸款額"],"$1,080,000"]],
total:[["Cash to close before prepaid items and credits","未計預付項目與抵扣的成交現金"],"$150,000"],
note:["Prepaid insurance, escrow deposits, inspection and appraisal fees, and any seller or lender credits move the final figure. Use the calculator below with your own price and percentages.","預付保險、escrow 存款、驗樓與估價費，以及賣家或貸款機構抵扣，都會改變最終數字。用下方計算機代入您的價格與百分比。"]},
calc:"buyer",
steps:[[["Set the monthly budget","訂立每月預算"],["Include taxes, insurance, mortgage insurance, HOA and maintenance; protect an emergency cushion.","包括地稅、保險、按揭保險、HOA 與維修；保留應急儲備。"]],
[["Get pre-approved and compare lenders","取得 pre-approval 並比較貸款機構"],["Review Loan Estimates, assistance eligibility and cash-to-close estimates.","審閱 Loan Estimate、援助資格與成交現金估算。"]],
[["Tour and write the offer","睇樓並撰寫 offer"],["Sign the buyer agreement, verify schools and HOA documents, choose contingencies deliberately.","簽署買家協議，核實學區與 HOA 文件，審慎選擇 contingencies。"]],
[["Inspections, appraisal, underwriting","驗樓、估價、核保"],["Respond to lender conditions quickly; do not take on new debt.","迅速回應貸款機構條件；不要新增債務。"]],
[["Closing disclosure, signing, keys","Closing disclosure、簽署、交匙"],["Compare the Closing Disclosure with your Loan Estimate, do a final walkthrough, then record and collect keys.","把 Closing Disclosure 與 Loan Estimate 比較，做最後巡視，然後登記並取匙。"]]],
mistakes:[[["⚠ Shopping at the approval maximum","⚠ 按批准上限購物"],["The lender’s maximum is not your budget. Taxes, insurance and HOA dues decide the real monthly cost.","貸款機構上限不是您的預算。地稅、保險與 HOA 費決定真正月成本。"]],
[["⚠ Forgetting closing costs","⚠ 忘記成交費用"],["Budget 2–5% of the price on top of the down payment, plus prepaid items.","在首期以外預留樓價 2–5% 成交費用，另加預付項目。"]],
[["⚠ Waiving every contingency to win","⚠ 為贏而放棄所有 contingencies"],["An inspection or appraisal surprise becomes your cash problem. Waive only what you understand and can fund.","驗樓或估價意外會變成您的現金問題。只放棄您理解且有資金承擔的項目。"]],
[["⚠ Ignoring the HOA","⚠ 忽略 HOA"],["Reserves, assessments, litigation and insurance rules can change the true cost of a condo or townhouse.","儲備、徵費、訴訟與保險規則可改變公寓或聯排屋的真正成本。"]]],
faq:[[["Do I need 20% down?","需要 20% 首期嗎？"],["No. Eligible conventional loans can go to 3% and FHA to 3.5%, but smaller down payments mean a larger loan and usually mortgage insurance. Compare total cost, not just cash in.","不需要。合資格 conventional 貸款可低至 3%，FHA 3.5%，但首期較低意味貸款較大，通常要繳按揭保險。比較總成本，不只是投入現金。"]],
[["What credit score do I need?","需要甚麼信貸分數？"],["It depends on the loan program and lender. Have your file reviewed early so there is time to fix errors or pay down balances.","視乎貸款計劃與貸款機構。及早讓機構審閱檔案，才有時間修正錯誤或償還結餘。"]],
[["Can family help with the down payment?","家人可以幫忙首期嗎？"],["Often yes, with a gift letter and documented transfer. Ask your lender for the exact paper trail before money moves.","通常可以，須有贈與信與轉帳紀錄。資金轉移前先向貸款機構查詢確切文件要求。"]],
[["Condo or single-family home first?","先買公寓還是獨立屋？"],["Condos can lower the entry price but add HOA dues and rules; houses cost more upfront with more maintenance. Compare monthly totals and resale pool in your target area.","公寓入場價較低，但有 HOA 費與規則；獨立屋 upfront 較貴，維修較多。比較目標地區的每月總成本與轉售買家群。"]]],
checklist:[["Emergency cushion kept separate from purchase cash","應急儲備與買樓現金分開保留"],["Pre-approval letter and compared Loan Estimates","Pre-approval 信及已比較的 Loan Estimate"],["Assistance eligibility checked with an approved lender","經核准貸款機構查核援助資格"],["School assignment verified by exact address","按確切地址核實學區派位"],["HOA documents, tax levies and insurance checked before contingencies expire","Contingencies 到期前查核 HOA 文件、地稅徵費與保險"]],
sources:[["Consumer Financial Protection Bureau — Figure out how much you want to spend","https://www.consumerfinance.gov/owning-a-home/prepare/figure-out-how-much-you-want-to-spend/"],["CalHFA — Homebuyer loan programs","https://www.calhfa.ca.gov/homebuyer/programs/index.htm"]],
ask:["buying","Hi Vicki, I’m a first-time buyer. Can we talk through budget, pre-approval and where to search?","Vicki 您好，我是首次買家。可以談談預算、pre-approval 與搜尋地區嗎？"]},
{slug:"first-time-seller-guide",cat:["First-Time Seller","首次賣家"],read:["11 min read","閱讀約 11 分鐘"],
title:["First-Time Seller Guide for the Bay Area: Net Proceeds, Disclosures, Pricing and Tax","灣區首次賣樓指南：淨收益、披露、定價與稅務"],
deck:["Selling your first home goes best when the numbers come before the listing photos: what you will net, what tax relief applies, what California requires you to disclose, and how to choose between offers on more than price alone. This guide covers each decision in the order you will face it.","賣第一間屋，最好先算數字再拍上市相片：您淨得多少、有甚麼稅務寬減、加州要求披露甚麼，以及如何不只按價格挑選 offer。本指南按您面對決定的次序逐項講解。"],
facts:[["$250K / $500K",["Home-sale gain exclusion: single / joint, if tests met","自住屋收益豁免：單身／合併申報，須符合測試"]],["2 of 5 years",["Owned and lived in the home","擁有並居住的年期"]],["TDS",["California Transfer Disclosure Statement","加州 Transfer Disclosure Statement"]],["Net first",["Estimate proceeds before you list","上市前先估算淨收益"]]],
intro:[["Two different questions decide a sale: what the home will sell for, and what you keep. Mortgage payoff, selling costs, credits and taxes sit between the two. Work out your estimated net proceeds — and your tax position — before choosing a list price or a moving date.","兩個不同問題決定一宗出售：物業賣多少錢，以及您保留多少。按揭還款、出售成本、抵扣與稅款在兩者之間。在訂上市價或搬遷日期前，先算清預計淨收益與稅務狀況。"]],
sections:[
{h:["Tax first: the $250,000 / $500,000 exclusion","先看稅務：$250,000／$500,000 豁免"],
p:[["If you sell your main home at a gain, you may exclude up to $250,000 of gain, or $500,000 on a joint return with your spouse. In general you must pass both an ownership test and a use test: owned the home at least 24 months, and lived in it as your residence at least 24 months, within the five years ending on the sale date. The periods need not be consecutive or the same two years. On a joint return, either spouse can meet the ownership test, but both must meet the use test for the full $500,000. Generally you cannot use the exclusion if you excluded gain from another home sale in the two years before this sale.","如出售主要居所有收益，可豁免最多 $250,000 收益，與配偶合併申報可豁免 $500,000。一般須同時通過擁有測試與使用測試：在出售日前五年內，擁有物業至少 24 個月，並作為居所居住至少 24 個月。兩段期間無須連續，亦無須是同兩年。合併申報時，任一配偶符合擁有測試即可，但兩人均須符合使用測試才可獲全額 $500,000。一般而言，如您在本次出售前兩年內已就另一物業出售豁免收益，便不能再用。"],
["Gain is roughly sale price minus selling expenses minus your adjusted basis — what you paid, plus capital improvements, with other adjustments. Keep records of improvements; they raise basis and reduce taxable gain. Gain above the exclusion is generally taxable, California has its own return and rules, and escrow generally withholds 3⅓% of the price for the Franchise Tax Board unless an exemption applies. Partial exclusions can exist for work, health or unforeseen-circumstance moves. If you are 55 or older, also read the Prop 19 guide — that is property tax on the next home, separate from income tax on this sale. A 1031 exchange does not apply to a primary residence.","收益大致等於售價減出售費用減調整後成本基礎 — 即買入價加資本改良，及其他調整。保留改良紀錄；它們提高基礎、減少應稅收益。超出豁免的收益一般應稅，加州有其申報與規則，escrow 一般會為 Franchise Tax Board 預扣售價 3⅓%，除非符合豁免。因工作、健康或不可預見情況搬遷，可能有部分豁免。如您年滿 55 歲，亦請閱讀 Prop 19 指南 — 那是下一間屋的地稅，與本次出售的入息稅分開。1031 exchange 不適用於主要居所。"]],
ul:[]},
{h:["Pricing and preparation that pay","定價與值得做的準備"],
p:[["Price from recent comparable sales, adjusted for condition, location and timing — not from what you need to net or what a neighbour’s home listed for. Overpricing costs the first, most attentive weeks of buyer interest and often ends below the price a correct launch would have achieved. Pre-listing inspections, where customary, let you fix or disclose issues on your terms and reduce renegotiation after offers.","按近期可比成交定價，並按狀況、地點與時間調整 — 不要按您需要淨得多少，或鄰居物業的上市價。定價過高會浪費買家注意力最高的最初數週，最終往往低於正確上市本可取得的價格。在慣常地區，上市前驗樓可讓您按自己的條件維修或披露問題，減少 offer 後的再談判。"],
["Spend preparation money where buyers see and inspectors flag: safety items, leaks, deferred maintenance, cleaning, light, and staging that shows room purpose and scale. Large remodels right before selling rarely return their full cost; get advice before committing to one.","把準備資金用在買家看得見、驗樓師會指出的地方：安全項目、漏水、積壓維修、清潔、光線，以及能展示房間用途與尺度的佈置。出售前的大型裝修很少能全數回本；投入前先諮詢意見。"]],
ul:[]},
{h:["California disclosures: tell what you know","加州披露：如實告知所知"],
p:[["California puts a strong duty on sellers to disclose known material facts. For most one-to-four-unit residential sales that includes the Real Estate Transfer Disclosure Statement (TDS) covering known defects and conditions, a Natural Hazard Disclosure where the property lies in mapped hazard areas, lead-based paint disclosure for pre-1978 homes, and HOA documents for condos and townhouses, among others. Your agent also has a duty of visual inspection and disclosure.","加州對賣家施加嚴格責任，須披露已知重大事實。大多數一至四單位住宅出售包括 Real Estate Transfer Disclosure Statement（TDS，涵蓋已知缺陷與狀況）、物業位於已劃定災害區時的 Natural Hazard Disclosure、1978 年前物業的鉛漆披露，以及公寓與聯排屋的 HOA 文件等。您的經紀亦有目視檢查與披露責任。"],
["Disclose early and in writing. A defect disclosed before offers is a pricing conversation; the same defect discovered later becomes a credit demand, a cancelled escrow, or a dispute after closing. If you do not know, say you do not know — do not guess on disclosure forms.","及早以書面披露。Offer 前披露的缺陷是定價討論；之後才發現的同一缺陷會變成抵扣要求、取消 escrow，或成交後糾紛。如不知道，就寫不知道 — 不要在披露表格上猜測。"]],
ul:[]},
{h:["What selling costs","出售成本包括甚麼"],
p:[["Brokerage compensation is negotiable and agreed in your listing agreement; any compensation offered to a buyer’s agent is separately negotiable. Other costs can include escrow and title charges (who pays follows local custom and your contract), county and any city documentary transfer tax, recording fees, disclosure reports, repair credits you agree to, prorated property taxes, and your mortgage payoff including interest to the payoff date. Ask escrow for an estimated seller’s net sheet at a few price points before you list.","經紀報酬可以商議，並在上市協議中訂明；提供予買家經紀的任何報酬另行商議。其他成本可包括 escrow 與產權費用（由誰支付按本地慣例與合約）、縣及任何城市文件轉移稅、登記費、披露報告、您同意的維修抵扣、按比例地稅，以及按揭還款連同至還款日的利息。上市前請 escrow 按幾個價格點提供賣家淨收益估算表。"]],
ul:[]},
{h:["Choosing between offers","在 offers 之間作出選擇"],
p:[["The highest price is not always the highest net or the surest close. Compare proof of funds and pre-approval strength, earnest money, inspection, appraisal and loan contingencies and their timelines, appraisal-gap coverage, closing date, rent-back or possession terms, and what the buyer asks you to credit or repair. A slightly lower offer with verified funds and clean terms often beats a higher offer that renegotiates or falls through.","最高價格不一定是最高淨收益或最穩妥的成交。比較資金證明與 pre-approval 強度、誠意金、驗樓、估價與貸款 contingencies 及其期限、估價差額承擔、成交日期、rent-back 或交屋條款，以及買家要求您抵扣或維修甚麼。出價稍低但資金已核實、條款乾淨，往往勝過會再談判或告吹的較高出價。"]],
ul:[]}],
example:{title:["Worked example — estimated net proceeds","實例 — 預計淨收益"],
rows:[[["Sale price","售價"],"$1,500,000"],[["Mortgage payoff","按揭還款"],"$600,000"],[["Assumed selling costs at 6% (your quote may differ)","假設出售成本 6%（您的報價可能不同）"],"$90,000"]],
total:[["Estimated net before tax, prorations and credits","未計稅款、按比例項目與抵扣的預計淨收益"],"$810,000"],
note:["Brokerage compensation is negotiable, and transfer taxes, escrow/title split and credits vary by city and contract. Use the calculator below with your own payoff and cost assumption, then ask escrow for a formal net sheet.","經紀報酬可以商議，轉移稅、escrow／產權分攤與抵扣按城市與合約而異。用下方計算機代入您的還款額與成本假設，再請 escrow 提供正式淨收益表。"]},
calc:"seller",
steps:[[["Estimate net and tax position","估算淨收益與稅務狀況"],["Payoff quote, selling costs, basis records, and the 2-of-5-year tests — before listing.","還款報價、出售成本、基礎紀錄與 2／5 年測試 — 上市前完成。"]],
[["Prepare and price","準備與定價"],["Repairs, staging, photography, disclosures and comparable-sales pricing.","維修、佈置、攝影、披露與可比成交定價。"]],
[["Launch and review offers","上市並審閱 offers"],["Compare net, certainty, contingencies and timelines, not price alone.","比較淨收益、確定性、contingencies 與時間表，不只看價格。"]],
[["Escrow: inspections, appraisal, loan","Escrow：驗樓、估價、貸款"],["Respond to requests within contract deadlines; keep disclosure updates in writing.","在合約期限內回應要求；披露更新以書面進行。"]],
[["Sign, record, keep records","簽署、登記、保留紀錄"],["Closing statement and any Form 1099-S go to your tax file; update insurance and mailing address.","成交結算單與任何 1099-S 表格存入稅務檔案；更新保險與郵寄地址。"]]],
mistakes:[[["⚠ Pricing from what you need to net","⚠ 按需要淨得金額定價"],["Buyers pay market value, not your next down payment. Overpricing wastes the launch window.","買家支付市值，不是您的下一筆首期。定價過高浪費上市窗口。"]],
[["⚠ Hiding known defects","⚠ 隱瞞已知缺陷"],["Undisclosed problems surface in inspections or after closing, at higher cost than early disclosure.","未披露問題會在驗樓或成交後浮現，代價高於及早披露。"]],
[["⚠ Ignoring the tax calendar","⚠ 忽略稅務日曆"],["Selling just before meeting the 2-of-5-year tests, or within two years of a prior exclusion, can change the tax bill materially.","在符合 2／5 年測試前不久出售，或在上次豁免兩年內出售，可大幅改變稅單。"]],
[["⚠ Taking the highest price blindly","⚠ 盲目接受最高價格"],["Weak financing, long contingencies and large credit requests can erase a higher headline price.","融資薄弱、contingencies 長、抵扣要求大，可抵銷較高的表面價格。"]]],
faq:[[["Should I sell before buying my next home?","應先賣後買下一間屋嗎？"],["Selling first clarifies your budget and avoids carrying two homes, but may mean renting between moves. Buying first is convenient but riskier. Prop 19 timing also matters if you are 55+.","先賣可令預算清晰、避免同時持有兩間屋，但可能要租屋過渡。先買方便但風險較高。如年滿 55 歲，Prop 19 時間亦重要。"]],
[["What if I lived there less than two years?","如居住不足兩年怎麼辦？"],["You generally do not get the full exclusion, but partial exclusions can apply for work relocation, health or unforeseen circumstances. Get tax advice before listing.","一般不能獲全額豁免，但因工作調遷、健康或不可預見情況可能有部分豁免。上市前請諮詢稅務意見。"]],
[["Do I need to fix everything before listing?","上市前要修好所有問題嗎？"],["No. Fix safety and leak issues, disclose the rest, and price accordingly. Buyers discount uncertainty more than known defects.","不需要。修好安全與漏水問題，其餘披露並相應定價。買家對不確定性的折價大於已知缺陷。"]],
[["What records should I gather now?","現在應收集甚麼紀錄？"],["Purchase closing statement, improvement receipts, loan payoff information, HOA documents, permits, and prior disclosure or inspection reports.","買入成交結算單、改良收據、貸款還款資料、HOA 文件、許可，以及過往披露或驗樓報告。"]]],
checklist:[["Estimated net sheet at realistic price points","按現實價格點的淨收益估算表"],["Basis and improvement records for tax","稅務用的基礎與改良紀錄"],["TDS, natural hazard and HOA disclosures prepared","備妥 TDS、自然災害與 HOA 披露"],["Payoff quote and prepayment terms confirmed","確認還款報價與提前還款條款"],["Offer comparison on net, certainty and terms","按淨收益、確定性與條款比較 offers"]],
sources:[["IRS Topic No. 701 — Sale of your home","https://www.irs.gov/taxtopics/tc701?qls=QMM_12345678.0123456789"],["California Department of Real Estate — Disclosures in real property transactions (RE 6)","https://www.dre.ca.gov/files/pdf/re6.pdf"]],
ask:["selling","Hi Vicki, I’m thinking of selling my home for the first time. Can we estimate my net proceeds and talk through pricing and timing?","Vicki 您好，我考慮首次賣樓。可以估算我的淨收益，並談談定價與時間安排嗎？"]},
{slug:"divorce-family-home-california",cat:["Family · Divorce","家庭 · 離婚"],read:["12 min read","閱讀約 12 分鐘"],
title:["Divorce and the Family Home in California: Sell, Buy Out, or Defer?","加州離婚與家庭住宅：出售、買斷，還是延後出售？"],
deck:["For most divorcing couples the house is the largest asset and the hardest decision. California law starts from community property, restrains either spouse from selling alone once a case is filed, and then offers three real paths: sell and divide, one spouse buys the other out, or defer the sale under a written agreement. This guide explains each path, the buyout maths, and the tax traps.","對大多數離婚夫婦而言，房屋是最大資產，也是最難的決定。加州法律以共同財產為起點，案件提出後任何一方都不能單獨賣樓，其後有三條實際路徑：出售後分配、一方買斷另一方，或按書面協議延後出售。本指南講解每條路徑、買斷計算與稅務陷阱。"],
facts:[["50 / 50",["Community property is generally divided equally","共同財產一般平分"]],["ATROs",["No sale or refinance alone once filed","提出離婚後不能單獨出售或再融資"]],["§2640",["Separate contributions reimbursed, no interest","個人財產出資可獲償還，不計利息"]],["§1041",["Divorce transfer: no gain or loss, carryover basis","離婚轉讓：不確認收益或虧損，基礎延續"]]],
intro:[["This guide is about the house, not the whole divorce. Custody, support and every other asset interact with it, and a family-law attorney — not a real estate agent — advises on characterization and division. What an agent can do is value the home neutrally, run the sale or buyout numbers honestly for both sides, and keep the transaction clean while the legal process runs.","本指南只談房屋，不談整個離婚。子女撫養、贍養費與其他資產都與房屋相互影響，而財產性質與分配應由家庭法律師（不是地產經紀）提供意見。經紀能做的是中立估值、為雙方誠實計算出售或買斷數字，並在法律程序進行期間保持交易清晰。"]],
sections:[
{h:["First question: whose property is the home?","第一個問題：房屋屬於誰的財產？"],
p:[["California is a community-property state. Property acquired during marriage while living in California is presumed community property, owned equally, and a home titled in both spouses’ names is generally presumed community property at divorce regardless of whose earnings paid for it. Each spouse keeps their separate property — what they owned before marriage, acquired after the date of separation, or received alone by gift or inheritance — and the community estate is generally divided equally unless the spouses agree otherwise in writing.","加州是共同財產州。婚姻期間在加州居住時取得的財產，推定為共同財產，由雙方平等擁有；以雙方名義登記的房屋，在離婚時一般推定為共同財產，不論由誰的收入支付。各方保留自己的個人財產 — 婚前擁有的、分居日期後取得的，或單獨以贈與或繼承取得的 — 共同財產一般平分，除非雙方以書面同意其他分配。"],
["Two complications change the split. First, a traceable separate-property contribution to a community home — an inheritance used as the down payment, for example — is generally reimbursed dollar for dollar under Family Code §2640 before the remaining equity is divided, without interest and without a share of appreciation, unless reimbursement was waived in writing. Tracing is everything: bank statements and escrow records, not memory. Second, if one spouse owned the home before marriage and community earnings paid down the mortgage principal during the marriage, the community can acquire a proportional interest under the Moore-Marsden formula. A written transmutation can also change property character, but it must meet strict writing requirements — casual promises and deed changes alone are disputed territory.","兩個複雜情況會改變分配。第一，可追蹤的個人財產出資（例如用繼承款項作首期）一般按《家庭法》第 2640 條在分配餘下權益前逐元償還，不計利息、亦不分享增值，除非已書面放棄償還。追蹤證據至關重要：銀行結單與 escrow 紀錄，而不是記憶。第二，如一方婚前已擁有房屋，而婚姻期間以共同收入償還按揭本金，共同財產可按 Moore-Marsden 公式取得相應比例權益。書面 transmutation（財產性質變更）亦可改變性質，但須符合嚴格書面要求 — 口頭承諾與單純更改契據都容易引起爭議。"]],
ul:[["Community property: generally divided equally; separate property: generally kept by its owner.","共同財產：一般平分；個人財產：一般由擁有人保留。"]]},
{h:["Once a case is filed, neither spouse can sell alone","案件提出後，任何一方都不能單獨出售"],
p:[["Every California divorce summons carries automatic temporary restraining orders — the ATROs, under Family Code §2040. They bind the filing spouse when the case is filed and the other spouse when served. Among other things, neither spouse may transfer, encumber, conceal or dispose of any property, community or separate, without the other’s written consent or a court order, outside the usual course of business and the necessities of life. In practice that means no unilateral listing, sale, cash-out refinance or new home-equity line while the case is pending.","每一份加州離婚傳票都附有自動臨時限制令（ATROs，《家庭法》第 2040 條）。提出離婚的一方在提交時受約束，另一方在收到送達時受約束。其中，任何一方不得在未經對方書面同意或法院命令下，轉讓、抵押、隱藏或處置任何財產（不論共同或個人），日常業務與生活必需除外。實際上，案件進行期間不能單方面上市、出售、套現再融資或新增房屋淨值信貸。"],
["That does not freeze the house. Couples sell mid-divorce routinely: both spouses consent in writing, usually through their attorneys, a neutral agent both sides accept lists the home, both sign the disclosures and the sale documents, and the net proceeds are commonly held in escrow, a trust account or a blocked account until the judgment or agreement says how to divide them. Spouses also owe each other fiduciary duties over community property, so selling or draining assets just before filing to defeat the other spouse’s share creates its own liability.","這並不代表房屋被凍結。夫婦在離婚期間賣樓很常見：雙方以書面同意（通常經律師），由雙方接受的中立經紀上市，雙方簽署披露與出售文件，淨收益通常存放在 escrow、信託帳戶或受限制帳戶，直至判令或協議訂明分配方式。配偶之間對共同財產亦負有受信責任，所以在提出離婚前出售或耗盡資產以損害對方份額，會帶來自身責任。"]],
ul:[]},
{h:["The three paths: sell, buy out, or defer","三條路徑：出售、買斷或延後"],
p:[["Selling and dividing the net proceeds is the cleanest break and the only path that needs no one to qualify for a loan. A buyout keeps one spouse — often the one staying with children in the same school area — in the home: agree a value (a joint appraisal, or two appraisals averaged, beats arguing over online estimates), subtract the mortgage and liens, apply any §2640 reimbursement, and the departing spouse’s share is paid in cash, offset against other assets such as retirement accounts, or both. The keeper must usually refinance into their sole name to fund the payment and release the other spouse from the loan.","出售後分配淨收益是最乾淨的了斷，也是唯一無須任何一方符合貸款資格的路徑。買斷讓一方（往往是與子女留在同一學區的一方）繼續居住：協議一個價值（共同估價，或兩份估價取平均，勝過爭論網上估算），減去按揭與留置權，處理任何第 2640 條償還，離開一方的份額以現金支付、以其他資產（如退休帳戶）抵銷，或兩者並用。保留房屋的一方通常須以個人名義再融資，以支付款項並解除對方的貸款責任。"],
["Deferring — co-owning past judgment for a defined period, sometimes by court order for a custodial parent — only works with a detailed written agreement: who lives there, who pays mortgage, tax, insurance and repairs, what triggers the eventual sale or buyout, how the price will be set then, and what happens if payments are missed. Without that detail, deferred sale simply postpones the dispute. Post-separation mortgage payments and exclusive use of the home can also be accounted for between spouses, which is another reason to record who paid what from the date of separation.","延後出售 — 判令後繼續共同擁有一段訂明期間，有時由法院為撫養子女的一方下令 — 只有在詳細書面協議下才可行：誰居住、誰付按揭、地稅、保險與維修、甚麼觸發最終出售或買斷、屆時如何定價、欠款時如何處理。沒有這些細節，延後只是推遲爭議。分居後的按揭付款與獨佔使用房屋亦可在配偶之間結算，所以應由分居日期起記錄誰支付了甚麼。"]],
ul:[["Title is not the loan: a deed removing a spouse does not remove them from the mortgage. Only a refinance, a lender-approved assumption, or payoff releases the departing borrower.","業權不等於貸款：契據移除一方名字，不會解除其按揭責任。只有再融資、貸款機構核准的 assumption（承擔貸款）或還清貸款，才解除離開一方的借款人責任。"],
["A buyout must work twice: the equity maths, and the keeper qualifying for the new loan on one income.","買斷要同時成立兩件事：權益計算，以及保留一方以單一收入符合新貸款資格。"],
["Agree the valuation method and date in writing before numbers harden into positions.","在數字變成立場前，以書面協議估值方法與日期。"]]},
{h:["Tax and property tax: the transfer is not the sale","稅務與地稅：轉讓不等於出售"],
p:[["Transferring the home between spouses, or to a former spouse incident to the divorce, generally recognises no gain or loss under Internal Revenue Code §1041. The receiving spouse takes the transferor’s adjusted basis — the old purchase price plus improvements, not the value at divorce — so the built-in gain travels with the house and is taxed when it is eventually sold. Paying cash for the other half in a buyout does not step the basis up to market value. Keep the original closing statement and improvement records with whoever keeps the home.","在配偶之間轉讓房屋，或因離婚轉讓予前配偶，一般按《國內稅收法》第 1041 條不確認收益或虧損。接收一方承接轉讓方的調整後成本基礎 — 即原買入價加改良成本，而不是離婚時的價值 — 所以未實現收益隨房屋轉移，日後出售時才徵稅。買斷時以現金買入另一半，不會把基礎提升至市值。保留房屋的一方應保存原成交結算單與改良紀錄。"],
["When the home is sold to a third party, the $250,000 per person / $500,000 joint home-sale exclusion may apply if the ownership and use tests are met. Divorce has special counting rules: a spouse who received the home can count the other’s ownership period, and a spouse who moved out can be treated as using the home while the former spouse lives there under the divorce instrument. Whether you sell before or after the divorce is final, and your filing status on December 31, can change how much exclusion is available — model it with a CPA before choosing the path. For property tax, a transfer between spouses or former spouses in connection with a divorce settlement is excluded from reassessment, so the keeper generally retains the existing Prop 13 base; a sale to an outside buyer reassesses as usual.","向第三方出售時，如符合擁有與使用測試，可適用每人 $250,000／合併申報 $500,000 的自住屋出售豁免。離婚有特別計算規則：接收房屋的一方可計入對方的擁有期；搬出的一方在前配偶按離婚文件居住期間，可被視為仍在使用房屋。在離婚最終確定前還是後出售，以及 12 月 31 日的報稅身份，都可改變可用豁免額 — 選擇路徑前請會計師計算。地稅方面，與離婚協議相關的配偶或前配偶之間轉讓，豁免重新評稅，所以保留一方一般保留原有 Prop 13 稅基；售予外來買家則照常重新評稅。"]],
ul:[]},
{h:["Running the sale without making it worse","如何出售而不令情況惡化"],
p:[["Agree the mechanics in writing before listing: one neutral agent or each spouse’s own, who approves price changes and offers, how showings and access work if one spouse still lives there, who pays for preparation and repairs, and where proceeds go at closing. Both spouses must complete seller disclosures honestly — a divorce does not reduce disclosure duties, and a defect hidden by one spouse becomes both spouses’ problem.","上市前以書面協議操作細節：一名中立經紀還是各用一名、誰批准改價與 offer、如一方仍居住如何安排睇樓與進出、誰支付準備與維修費用、成交款項去向。雙方都必須如實完成賣家披露 — 離婚不減輕披露責任，一方隱瞞的缺陷會變成雙方的問題。"],
["If communication is unsafe or impossible, say so early: attorneys, a mediator or a court-appointed referee can structure decisions so the spouses do not have to negotiate directly. And keep the house decision connected to the whole settlement — trading home equity against retirement assets, support or debts can be sensible, but only if each asset is valued after its own tax treatment, not at face value.","如溝通不安全或不可能，應及早提出：律師、調解員或法院委任的 referee 可安排決策程序，令雙方無須直接談判。房屋決定亦應與整體協議連繫 — 以房屋權益交換退休資產、贍養費或債務可以合理，但前提是每項資產按其稅務處理後估值，而不是按表面金額。"]],
ul:[]}],
example:{title:["Worked example — buyout with a separate-property contribution","實例 — 附個人財產出資的買斷"],
rows:[[["Agreed home value","協議房屋價值"],"$1,600,000"],[["Mortgage to pay off","須償還按揭"],"$700,000"],[["Equity before selling costs","未計出售成本的權益"],"$900,000"],[["Spouse A’s traceable §2640 reimbursement (inheritance down payment)","配偶 A 可追蹤的第 2640 條償還（繼承款首期）"],"$200,000"],[["Remaining community equity to split","餘下共同權益平分"],"$700,000"]],
total:[["Buyout payment to departing spouse B","付予離開一方配偶 B 的買斷金額"],"$350,000"],
note:["Spouse A keeps the home, refinances roughly $700,000 + $350,000 = $1,050,000 before loan costs, and B is released from the mortgage. If instead the home sold at 6% costs, net proceeds would be $804,000: A receives $200,000 + $302,000 = $502,000 and B receives $302,000. Agreements sometimes deduct hypothetical sale costs or taxes from a buyout — that is negotiated, not automatic.","配偶 A 保留房屋，再融資約 $700,000 + $350,000 = $1,050,000（未計貸款費用），B 解除按揭責任。如改為出售並付 6% 成本，淨收益為 $804,000：A 得 $200,000 + $302,000 = $502,000，B 得 $302,000。協議有時會在買斷中扣除假設出售成本或稅款 — 那是談判結果，不是自動規則。"]},
calc:"divorce",
steps:[[["Characterize and value","確定性質與估值"],["Title, purchase and contribution records first; then a neutral appraisal or agreed value.","先看業權、買入與出資紀錄；再作中立估價或協議價值。"]],
[["Choose the path in writing","以書面選擇路徑"],["Sell, buy out or defer — with consent or court order satisfying the ATROs.","出售、買斷或延後 — 以同意或法院命令符合 ATROs。"]],
[["Test the buyout loan early","及早測試買斷貸款"],["The keeper gets pre-approved on one income before the settlement depends on it.","協議依賴買斷前，保留一方先以單一收入取得 pre-approval。"]],
[["Model tax before signing","簽署前計算稅務"],["Basis, exclusion timing and filing status with a CPA; Prop 13 base with the assessor if unsure.","與會計師計算基礎、豁免時間與報稅身份；如不確定，向 Assessor 查 Prop 13 稅基。"]],
[["Close the loop","完成所有手續"],["Deed recorded, mortgage refinanced or paid off, proceeds divided as ordered, records handed over.","登記契據、再融資或還清按揭、按命令分配款項、交接紀錄。"]]],
mistakes:[[["⚠ Listing or refinancing alone","⚠ 單獨上市或再融資"],["Once the case is filed and served, the ATROs require written consent or a court order. Acting alone invites contempt and fiduciary-duty claims.","案件提出並送達後，ATROs 要求書面同意或法院命令。單獨行動可能招致藐視法庭與違反受信責任的指控。"]],
[["⚠ Deeding the house and assuming the loan followed","⚠ 轉契後以為貸款一併解除"],["Removing a name from title does not remove it from the mortgage. The departing spouse’s credit stays exposed until refinance, assumption or payoff.","從業權移除名字，不會解除按揭。離開一方的信貸在再融資、assumption 或還清前仍受影響。"]],
[["⚠ Splitting equity before reimbursement claims","⚠ 未處理償還索償先分權益"],["A traceable separate contribution is generally reimbursed first under §2640. Splitting 50/50 off the top can overpay one spouse by six figures.","可追蹤的個人出資一般按第 2640 條先償還。直接平分可令一方多付六位數字。"]],
[["⚠ Ignoring carryover basis in a buyout","⚠ 買斷時忽略延續基礎"],["The keeper inherits the old basis, not market value. A house with large built-in gain is worth less after tax than the same equity in cash.","保留一方承接舊基礎，不是市值。未實現收益大的房屋，稅後價值低於同額現金權益。"]]],
faq:[[["Do we have to sell the house in a divorce?","離婚一定要賣樓嗎？"],["No. Sell, buy out, or defer under a written agreement or court order are all recognised paths. The court generally divides community property equally in value, not necessarily by selling every asset.","不需要。出售、買斷，或按書面協議／法院命令延後，都是認可路徑。法院一般按價值平分共同財產，不一定要出售每項資產。"]],
[["Can we sell before the divorce is final?","離婚最終確定前可以出售嗎？"],["Yes, with both spouses’ written consent or a court order. Proceeds are commonly held until division is agreed or ordered.","可以，須雙方書面同意或法院命令。款項通常保留至分配協議或命令確定。"]],
[["My spouse put in the down payment. Do they get it back?","配偶付了首期，會拿回嗎？"],["If it came from a separate source and can be traced, generally yes under §2640 — dollar for dollar, no interest, no appreciation share, capped at the equity available.","如來自個人財產來源且可追蹤，一般按第 2640 條可以 — 逐元償還，不計利息、不分享增值，並以可用權益為上限。"]],
[["Who pays the mortgage while we decide?","決定期間誰付按揭？"],["Whoever the temporary agreement or court order says — and keep records. Post-separation payments and exclusive use can be accounted for in the final division.","按臨時協議或法院命令 — 並保留紀錄。分居後付款與獨佔使用可在最終分配時結算。"]]],
checklist:[["Title report, purchase records and contribution tracing gathered","收集業權報告、買入紀錄與出資追蹤文件"],["Neutral valuation method and date agreed in writing","以書面協議中立估值方法與日期"],["ATRO compliance: written consent or court order before listing or refinancing","符合 ATROs：上市或再融資前取得書面同意或法院命令"],["Keeper pre-approved for a buyout refinance, if that is the path","如選擇買斷，保留一方已取得再融資 pre-approval"],["Basis records, exclusion timing and Prop 13 treatment checked","查核基礎紀錄、豁免時間與 Prop 13 處理"]],
sources:[["California Courts Self-Help — Property and debts in a divorce","https://selfhelp.courts.ca.gov/divorce/property-debts?rdeLocaleAttr=es"],["IRS Publication 504 — Divorced or Separated Individuals","https://www.irs.gov/pub/irs-pdf/p504.pdf"]],
ask:["selling","Hi Vicki, we’re divorcing and need a neutral valuation and options for the family home — sell, buy out, or defer. Can we talk confidentially?","Vicki 您好，我們正辦理離婚，需要中立估值並了解家庭住宅的選項 — 出售、買斷或延後。可以保密地談談嗎？"]},
{slug:"inheritance-rights-living-trust-california",cat:["Inheritance · Trust","繼承 · 信託"],read:["13 min read","閱讀約 13 分鐘"],
title:["Inheritance Rights and Living Trusts in California: Who Gets the House?","加州繼承權與生前信託：房屋由誰繼承？"],
deck:["Who inherits a California home depends first on how title is held, then on whether there is a will or a funded trust, and only then on the intestacy rules. This guide explains what a spouse and children inherit with no plan, when probate is required, how a revocable living trust actually avoids it, and the two tax systems — income-tax basis and Prop 19 property tax — that decide what inheritance costs.","誰繼承加州房屋，首先取決於業權持有方式，其次是有否遺囑或已注入資產的信託，最後才是無遺囑繼承規則。本指南講解沒有規劃時配偶與子女各繼承多少、何時需要 probate、可撤銷生前信託如何真正避免 probate，以及決定繼承成本的兩套稅制 — 入息稅基礎與 Prop 19 地稅。"],
facts:[["$208,850",["Small-estate affidavit limit, deaths on/after Apr 1, 2025","小額遺產宣誓書上限（2025 年 4 月 1 日或之後身故）"]],["$750,000",["Primary-residence succession petition limit","主要居所繼承呈請上限"]],["$1,044,586",["Prop 19 parent-child allowance to Feb 15, 2027","Prop 19 父母子女豁免額（至 2027 年 2 月 15 日）"]],["No CA tax",["California has no estate or inheritance tax","加州沒有遺產稅或繼承稅"]]],
intro:[["Three documents are constantly confused. A will says who should receive your probate assets and names guardians, but it does not avoid probate. A revocable living trust holds title during your life so funded assets pass without probate and can be managed if you become incapacitated. Beneficiary designations, joint title and transfer-on-death deeds pass specific assets directly — and override a will that says something different. An estate plan works when all three point the same way.","三份文件經常被混淆。遺囑訂明誰應接收您的 probate 資產並委任監護人，但不能避免 probate。可撤銷生前信託在您在生時持有業權，令已注入資產無須 probate 傳承，並在您失去行為能力時有人管理。受益人指定、聯權業權與 transfer-on-death deed 直接傳承特定資產 — 並凌駕內容不同的遺囑。當三者指向同一方向，遺產規劃才有效。"]],
sections:[
{h:["No will, no trust: California intestacy decides","沒有遺囑、沒有信託：由加州無遺囑繼承法決定"],
p:[["If a married Californian dies without a will, the surviving spouse already owns half of the community property and also inherits the decedent’s half, ending with all of it. Separate property — owned before marriage or received alone by gift or inheritance — is split by formula: the spouse takes all of it if no children, parents or siblings (or their descendants) survive; one-half if there is one child, or no children but a parent or sibling line survives; and one-third if there are two or more children. The rest passes to children and their descendants, then parents, then siblings and more distant relatives. A registered domestic partner has the same inheritance rights as a spouse.","如已婚加州居民無遺囑身故，生存配偶本已擁有一半共同財產，並繼承逝者的一半，最終擁有全部。個人財產 — 婚前擁有或單獨以贈與／繼承取得 — 按公式分配：如沒有子女、父母或兄弟姊妹（或其後代）在生，配偶得全部；如有一名子女，或沒有子女但有父母或兄弟姊妹一系在生，配偶得一半；如有兩名或以上子女，配偶得三分之一。餘下傳予子女及其後代，其次父母，其次兄弟姊妹與更遠親屬。註冊同居伴侶的繼承權與配偶相同。"],
["Intestacy rarely matches what families expect. Stepchildren generally do not inherit from a stepparent who never adopted them. A spouse can end up co-owning the family home with adult children from an earlier relationship, none of whom can sell without the others or a court partition action. And assets with their own beneficiary or survivorship title never enter this formula at all — they pass by their own paperwork, whatever the family assumed.","無遺囑繼承很少符合家庭期望。繼子女一般不能繼承未曾收養他們的繼父母。配偶可能與前段關係的成年子女共同擁有家庭住宅，任何一方都不能在未經其他人同意或法院分割訴訟下出售。而附有受益人或生存者業權的資產根本不進入這公式 — 按其文件傳承，不論家人以為如何。"]],
ul:[["Community property, no will: surviving spouse ends with 100%.","共同財產、無遺囑：生存配偶最終得 100%。"],
["Separate property, spouse + one child: spouse one-half, child one-half.","個人財產、配偶加一名子女：配偶一半，子女一半。"],
["Separate property, spouse + two or more children: spouse one-third, children share two-thirds.","個人財產、配偶加兩名或以上子女：配偶三分之一，子女分享三分之二。"]]},
{h:["Probate: a will does not avoid it, thresholds might","Probate：遺囑不能避免，門檻或可"],
p:[["Probate is the court-supervised process that validates a will, appoints a personal representative, pays debts and taxes, and transfers title. It is public, it takes months even when uncontested, and statutory compensation for the personal representative and the estate attorney is calculated on the gross value of the estate — the home’s full value, not the equity after the mortgage. A Bay Area home held in one person’s name alone will usually exceed every simplified threshold.","Probate 是法院監督的程序：確認遺囑、委任遺產管理人、支付債務與稅款、轉移業權。它是公開的，即使無爭議也要數月，而管理人與遺產律師的法定報酬按遺產總值計算 — 房屋全價值，不是扣除按揭後的權益。以個人名義持有的灣區房屋，通常超過所有簡化門檻。"],
["For deaths on or after April 1, 2025, California allows a small-estate affidavit for personal property up to $208,850, and a simplified petition to determine succession to a primary residence worth up to $750,000, each generally after a 40-day wait. A spousal property petition can confirm or transfer property to a surviving spouse. Above those limits, the reliable probate-avoidance tools are survivorship title, beneficiary designations, a transfer-on-death deed, or a funded living trust.","2025 年 4 月 1 日或之後身故，加州容許以小額遺產宣誓書處理最高 $208,850 的個人財產，並以簡化呈請處理價值最高 $750,000 的主要居所繼承，一般均須等待 40 天。配偶財產呈請可確認或轉移財產予生存配偶。超過這些上限，可靠的避免 probate 工具是生存者業權、受益人指定、transfer-on-death deed，或已注入資產的生前信託。"]],
ul:[]},
{h:["The revocable living trust: funding is the whole game","可撤銷生前信託：注入資產才是關鍵"],
p:[["In a typical revocable living trust you are grantor, trustee and beneficiary during your life: you keep full control, can amend or revoke, use your own Social Security number, and nothing changes day to day. A successor trustee you name steps in if you become incapacitated or die, manages or distributes the trust assets under your written instructions, and can stagger distributions to young beneficiaries or hold funds for a beneficiary with special needs under separate advice. A pour-over will catches anything left outside and sends it into the trust — through probate if it is large enough to require it.","在典型的可撤銷生前信託中，您在生時同時是設立人、受託人與受益人：保留完全控制，可修改或撤銷，使用自己的社會安全號碼，日常毫無改變。您委任的繼任受託人在您失去行為能力或身故時接手，按書面指示管理或分配信託資產，並可分階段分配予年幼受益人，或在另行諮詢下為有特殊需要的受益人持有資金。Pour-over will 收集信託以外的遺漏資產並送入信託 — 如金額大到需要 probate，則經 probate 進行。"],
["A trust only avoids probate for assets actually titled in it. The house must be deeded into the trust and the deed recorded; bank and brokerage accounts retitled or given trust beneficiaries as your attorney directs. An unfunded trust in a binder avoids nothing — it is the single most common failure in California estate plans. Transferring your home into your own revocable trust generally does not trigger property-tax reassessment while you remain the present beneficiary, and does not change your mortgage terms, but tell your insurer and keep the certification of trust available for banks and escrow. A revocable trust does not by itself protect assets from your own creditors or save estate tax; its jobs are probate avoidance, incapacity management and controlled distribution.","信託只對實際以信託名義登記的資產避免 probate。房屋必須以契據轉入信託並登記；銀行與證券帳戶按律師指示更改名義或指定信託受益人。未注入資產、放在文件夾的信託甚麼都避免不了 — 這是加州遺產規劃最常見的失敗。把房屋轉入自己的可撤銷信託，在您仍是現時受益人時一般不觸發地稅重新評稅，亦不改變按揭條款，但應通知保險公司，並備妥信託證明供銀行與 escrow 使用。可撤銷信託本身不保護資產免受您自己的債權人追討，亦不節省遺產稅；它的功能是避免 probate、處理失去行為能力與受控分配。"]],
ul:[]},
{h:["Title shortcuts and their traps","業權捷徑與陷阱"],
p:[["Joint tenancy passes the home automatically to the surviving joint tenant, but adding an adult child as joint tenant during your life gives them a present ownership interest exposed to their creditors, divorce and tax liens, and you cannot sell or refinance the whole property without them. It can also waste basis step-up, as the next section shows. Community property with right of survivorship combines survivorship with community-property tax treatment for married couples and is often the better spousal title — confirm which form your deed actually says, because couples routinely discover they hold title differently than they assumed.","Joint tenancy（聯權共有）令房屋自動傳予生存聯權共有人，但在生時加入成年子女為聯權共有人，會給予他們現時擁有權益，暴露於其債權人、離婚與稅務留置權之下，而您不能在未經他們同意下出售或再融資整項物業。它亦可能浪費稅基調整，見下一節。附生存者權利的共同財產（community property with right of survivorship）為夫婦結合生存傳承與共同財產稅務處理，往往是較好的配偶業權方式 — 請確認契據實際寫法，因為夫婦經常發現持有方式與以為的不同。"],
["California’s revocable transfer-on-death deed lets an owner name a beneficiary for a one-to-four-unit home or condo without probate, while keeping full control during life. The formalities are strict: signed and dated, two witnesses present together, notarized, and recorded within 60 days of notarization, or it is ineffective. It does not manage the home during incapacity, the beneficiary takes subject to liens and the mortgage, and after death the beneficiary must give notice to heirs, who have a window to challenge. For a single home and a simple family it can work; for blended families, minors, or anyone needing incapacity planning, a trust is usually the sturdier tool.","加州可撤銷 transfer-on-death deed 容許業主為一至四單位住宅或公寓指定受益人，無須 probate 傳承，在生時保留完全控制。形式要求嚴格：簽署並註明日期、兩名證人同時在場、經公證，並在公證後 60 天內登記，否則無效。它不能在失去行為能力期間管理房屋，受益人接收時須承受留置權與按揭，身故後受益人須通知繼承人，而繼承人有提出挑戰的期限。對單一房屋與簡單家庭它可以奏效；對重組家庭、未成年受益人，或需要失去行為能力規劃的人，信託通常是更穩固的工具。"]],
ul:[]},
{h:["Tax after inheritance: basis step-up vs Prop 19","繼承後稅務：稅基調整與 Prop 19"],
p:[["California has no estate or inheritance tax, and an inheritance is not income to the recipient. Federal estate tax applies only to very large estates — the 2026 exclusion is $15 million per person — but income tax on a later sale is where most families feel tax. Inherited property generally receives a basis equal to fair market value at the date of death, so appreciation during the decedent’s life escapes income tax if the heir sells near that value. The title form matters: community property generally steps up both halves when one spouse dies, while joint tenancy between spouses generally steps up only the decedent’s half. Get a date-of-death appraisal and keep it with the tax records, even if no sale is planned.","加州沒有遺產稅或繼承稅，繼承本身不是接收者的收入。聯邦遺產稅只適用於非常龐大的遺產 — 2026 年豁免額為每人 $15,000,000 — 但大多數家庭感受到的稅，是日後出售的入息稅。繼承財產一般取得等於身故時公平市值的成本基礎，所以如繼承人按接近該價值出售，逝者在生時的增值免繳入息稅。業權方式至關重要：共同財產在一名配偶身故時一般兩半都調整基礎，而配偶聯權共有一般只調整逝者的一半。即使不打算出售，也應取得身故日期估價並與稅務紀錄保存。"],
["Property tax is a separate system. Under Prop 19, a parent-child transfer of a family home avoids reassessment only if the child makes it their primary residence within one year and files for the homeowners’ exemption, and only up to a value limit: the parent’s factored base plus an allowance of $1,044,586 for transfers from February 16, 2025 through February 15, 2027. Market value above that limit is added to the base. A rental or second home inherited from a parent is generally reassessed to market value. The income-tax basis and the property-tax base after the same inheritance are therefore often two very different numbers — do not let anyone quote you one as the other.","地稅是另一套制度。按 Prop 19，父母子女轉讓家庭住宅，只有在子女於一年內以該屋為主要居所並申請 homeowners’ exemption 時才避免重新評稅，而且有價值上限：父母的稅基加豁免額（2025 年 2 月 16 日至 2027 年 2 月 15 日的轉讓為 $1,044,586）。市值超出上限的部分加到稅基上。由父母繼承的出租屋或第二居所一般按市值重新評稅。因此同一宗繼承後的入息稅基礎與地稅基數，往往是兩個截然不同的數字 — 不要讓任何人把一者當作另一者報給您。"]],
ul:[]}],
example:{title:["Worked example — inheriting the family home under Prop 19","實例 — 按 Prop 19 繼承家庭住宅"],
rows:[[["Parent’s factored base year value","父母的稅基"],"$300,000"],[["Fair market value at death","身故時公平市值"],"$1,600,000"],[["Prop 19 allowance (Feb 2025–Feb 2027)","Prop 19 豁免額（2025 年 2 月至 2027 年 2 月）"],"$1,044,586"],[["Excluded amount: $300,000 + $1,044,586","豁免總額：$300,000 + $1,044,586"],"$1,344,586"],[["Excess over the limit","超出上限部分"],"$255,414"]],
total:[["Child’s new property-tax base (if they move in and qualify)","子女的新地稅基數（如遷入並符合資格）"],"$555,414"],
note:["If the child does not make the home their primary residence, the base generally resets to the $1,600,000 market value instead. Either way, the child’s income-tax basis is generally the $1,600,000 date-of-death value — a different number for a different tax. File the BOE-19-P claim and homeowners’ exemption on time.","如子女不以該屋為主要居所，稅基一般重置為 $1,600,000 市值。無論如何，子女的入息稅基礎一般是 $1,600,000 身故時價值 — 不同稅種的不同數字。請準時提交 BOE-19-P 索償與 homeowners’ exemption。"]},
calc:"inheritance",
steps:[[["Check title before documents","先查業權，後看文件"],["Pull the current deed: joint tenancy, community property, trust, TOD deed or sole name decides the first move.","取出現行契據：聯權共有、共同財產、信託、TOD deed 還是個人名義，決定第一步。"]],
[["Align will, trust and beneficiaries","統一遺囑、信託與受益人"],["Retirement accounts, life insurance and TOD designations must match the plan, not contradict it.","退休帳戶、人壽保險與 TOD 指定必須與規劃一致，不可矛盾。"]],
[["Fund the trust","注入信託資產"],["Record the deed into the trust; retitle accounts as directed; keep a funding checklist.","登記轉入信託的契據；按指示更改帳戶名義；保留注入清單。"]],
[["Name successors and guardians","委任繼任人與監護人"],["Successor trustee, executor, agents for health and finances, guardians for minor children.","繼任受託人、遺囑執行人、醫療與財務代理人、未成年子女監護人。"]],
[["After a death: appraise and file","身故後：估價與申報"],["Date-of-death appraisal, change-in-ownership filings, BOE-19-P and homeowners’ exemption if Prop 19 applies.","身故日期估價、業權變更申報，如適用 Prop 19 則提交 BOE-19-P 與 homeowners’ exemption。"]]],
mistakes:[[["⚠ Signing a trust but never funding it","⚠ 簽了信託卻從未注入資產"],["A house still in your personal name goes through probate or a simplified procedure, trust or no trust. The recorded deed is what counts.","仍以個人名義持有的房屋，無論有否信託，都要經 probate 或簡化程序。已登記的契據才是關鍵。"]],
[["⚠ Adding a child to title to avoid probate","⚠ 為避免 probate 加入子女名義"],["You give away a present interest, expose the home to the child’s creditors and divorce, and may lose half the basis step-up.","您送出現時權益，令房屋暴露於子女的債權人與離婚風險，並可能失去一半稅基調整。"]],
[["⚠ Assuming a will avoids probate","⚠ 以為遺囑可避免 probate"],["A will directs probate; it does not replace it. Assets need survivorship title, beneficiaries, a TOD deed or a funded trust to pass outside court.","遺囑是 probate 的指示，不是替代品。資產需要生存者業權、受益人、TOD deed 或已注入的信託，才能在法院外傳承。"]],
[["⚠ Confusing basis with the Prop 19 base","⚠ 混淆入息稅基礎與 Prop 19 稅基"],["After one inheritance they are often $1,600,000 and $555,414 in the example above. Each tax uses its own number.","在上述實例的同一宗繼承後，兩者分別是 $1,600,000 與 $555,414。每種稅用自己的數字。"]]],
faq:[[["Who inherits if there is no will and no spouse?","沒有遺囑、沒有配偶，誰繼承？"],["Children and their descendants first, then parents, then siblings and their descendants, then more distant relatives under Probate Code §§6401–6402.","先子女及其後代，其次父母，其次兄弟姊妹及其後代，再其次更遠親屬（《遺囑認證法》第 6401–6402 條）。"]],
[["Does a living trust avoid all tax?","生前信託可避免所有稅嗎？"],["No. It avoids probate for funded assets and manages incapacity. Income tax, property tax reassessment rules and federal estate tax still apply on their own terms.","不能。它對已注入資產避免 probate 並處理失去行為能力。入息稅、地稅重新評稅規則與聯邦遺產稅仍按各自條款適用。"]],
[["Can I leave the house to one child and cash to another?","可以把房屋留給一名子女、現金給另一名嗎？"],["Yes, through a trust or will — but value the house after its Prop 19 and basis consequences, and consider a buyout or sale mechanism so co-ownership does not deadlock.","可以，透過信託或遺囑 — 但應按 Prop 19 與基礎後果估值房屋，並考慮買斷或出售機制，以免共同擁有陷入僵局。"]],
[["Is a TOD deed enough instead of a trust?","用 TOD deed 代替信託足夠嗎？"],["Sometimes, for one home and a simple family. It does not help during incapacity, has strict recording formalities, and can be challenged after death. Compare both with an estate attorney.","有時足夠，適用於單一房屋與簡單家庭。它不能協助處理失去行為能力，登記形式嚴格，身故後可被挑戰。請與遺產律師比較兩者。"]]],
checklist:[["Current deed pulled and title form confirmed","取出行契據並確認業權方式"],["Will, trust, beneficiaries and TOD designations aligned","遺囑、信託、受益人與 TOD 指定一致"],["Trust funded: deed recorded, accounts retitled","信託已注入：契據已登記、帳戶已更改名義"],["Successor trustee and incapacity agents named and informed","已委任並通知繼任受託人與失去行為能力代理人"],["Date-of-death appraisal and Prop 19 filings diarised for heirs","為繼承人記錄身故日期估價與 Prop 19 申報期限"]],
sources:[["California Courts Self-Help — Guide to property after someone dies","https://selfhelp.courts.ca.gov/probate"],["California Probate Code §§6401–6402 — Intestate succession","https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?lawCode=PROB&division=6.&title=&part=2.&chapter=1.&article="],["California Board of Equalization — Proposition 19 fact sheet","https://www.boe.ca.gov/pdf/pub801.pdf?authuser=1"]],
ask:["consultation","Hi Vicki, I’m reviewing inheritance and trust planning for our home, or have inherited a property. Can we talk through value, title and next steps?","Vicki 您好，我正檢視房屋的繼承與信託規劃，或已繼承一項物業。可以談談價值、業權與下一步嗎？"]},
{slug:"mortgage-buydown-explained",cat:["First-Time Buyer · Loans","首次買家 · 貸款"],read:["11 min read","閱讀約 11 分鐘"],
title:["What Is a Mortgage Buydown? Temporary 2-1 vs Permanent Points","甚麼是 Mortgage Buydown？臨時 2-1 與永久 Discount Points 分別"],
deck:["A buydown is money paid at closing to lower your mortgage payment — but the word covers two opposite structures. A temporary buydown subsidises the first one to three years and leaves the loan’s note rate untouched. A permanent buydown pays discount points to lower the note rate itself for the life of the loan. This guide prices both, shows where break-even falls, and compares them with simply cutting the price.","Buydown 是成交時支付一筆錢以降低按揭月供 — 但這詞涵蓋兩種相反結構。臨時 buydown 補貼頭一至三年，貸款的 note rate（合約利率）不變。永久 buydown 支付 discount points，把 note rate 本身降低至貸款完結。本指南為兩者計價、顯示回本點，並與直接減價比較。"],
facts:[["2-1",["Year 1: rate −2 points; year 2: −1 point","第一年利率低 2 個百分點；第二年低 1 個"]],["1 point",["Costs 1% of the loan amount","成本為貸款額的 1%"]],["Note rate",["Temporary buydown: you qualify at the full rate","臨時 buydown：按全利率審批資格"]],["Break-even",["Points cost ÷ monthly saving","Points 成本 ÷ 每月節省"]]],
intro:[["Builders and sellers advertise buydowns because a lower payment in year one is more eye-catching than the same dollars off the price. That does not make a buydown a trick — for a buyer whose income will rise, or who is certain to refinance or move within a few years, it can be the best use of a seller concession. It does mean you should price it like any other purchase: what does it cost, what does it save, and what happens if your plans change?","建築商與賣家宣傳 buydown，因為第一年較低月供比同額減價更吸引眼球。這不代表 buydown 是陷阱 — 對收入將上升，或肯定在數年內再融資或搬遷的買家，它可能是賣家讓步的最佳用途。但您應像任何購買一樣為它計價：成本多少、節省多少、計劃改變時如何？"]],
sections:[
{h:["Temporary buydown: a subsidy account, not a lower loan rate","臨時 buydown：補貼帳戶，不是較低貸款利率"],
p:[["In a 2-1 buydown, money is deposited at closing into a custodial buydown account. In year one you make the payment calculated as if the rate were 2 percentage points below the note rate, and the account pays the lender the difference; in year two the reduction is 1 point; from year three you pay the full note-rate payment. A 1-0 buydown subsidises one year, a 3-2-1 three years. The note rate, loan amount and amortisation never change — the lender receives the full payment every month, part from you and part from the account.","在 2-1 buydown 中，成交時一筆錢存入託管 buydown 帳戶。第一年您按利率低於 note rate 2 個百分點計算月供，帳戶向貸款機構支付差額；第二年減幅為 1 個百分點；第三年起您支付 note rate 全額月供。1-0 buydown 補貼一年，3-2-1 補貼三年。Note rate、貸款額與攤還從不改變 — 貸款機構每月收取全額，一部分來自您，一部分來自帳戶。"],
["The cost is simply the sum of the monthly subsidies, which the calculator below works out. Temporary buydowns are usually funded by the seller or builder as a negotiated concession, sometimes by the lender; borrower-funded temporary buydowns are restricted under many loan programs. If you sell or refinance before the subsidy runs out, what happens to the remaining balance is governed by the buydown agreement — commonly it is credited toward the loan payoff rather than refunded in cash, so read that clause before signing.","成本就是每月補貼的總和，下方計算機可算出。臨時 buydown 通常由賣家或建築商作為談判讓步出資，有時由貸款機構出資；許多貸款計劃限制借款人自資臨時 buydown。如在補貼用完前出售或再融資，餘額如何處理由 buydown 協議規定 — 通常抵扣貸款還款額，而不是現金退回，所以簽署前請細閱該條款。"]],
ul:[["Qualifying: on Fannie Mae loans the lender must qualify you at the full note rate, without the bought-down rate. A temporary buydown eases cash flow; it does not help you borrow more.","資格審批：Fannie Mae 貸款須按 note rate 全額審批，不計買低後利率。臨時 buydown 緩解現金流；不能幫您借更多。"],
["Budget for the step-up: the year-three payment is the real payment. If it only works at the year-one figure, the loan does not work.","預算月供上升：第三年月供才是真正月供。如只在第一年數字下成立，貸款並不成立。"]]},
{h:["Permanent buydown: discount points for the life of the loan","永久 buydown：Discount points 降低整個貸款期利率"],
p:[["Paying discount points lowers the note rate itself. One point costs 1% of the loan amount — $9,600 on a $960,000 loan — and points can be fractional. There is no fixed exchange rate: the Consumer Financial Protection Bureau stresses that the reduction depends on the lender, loan type and market, although roughly a quarter of a percentage point per point is a common rule of thumb. Points connected to a lower rate appear in Section A of your Loan Estimate and Closing Disclosure, so compare lenders on rate plus points together, never on rate alone.","支付 discount points 降低 note rate 本身。一點（one point）成本為貸款額的 1% — $960,000 貸款即 $9,600 — points 亦可為分數。沒有固定兌換率：消費者金融保護局強調，減幅取決於貸款機構、貸款類型與市場，雖然每點約減四分之一個百分點是常見經驗法則。與較低利率相關的 points 列於 Loan Estimate 與 Closing Disclosure 的 A 部分，所以比較貸款機構時要同時看利率加 points，絕不能只看利率。"],
["The decision is break-even: divide the points cost by the monthly payment saving. If one point on the example loan buys the rate from 6.50% to 6.25%, the payment falls by about $157 a month and break-even is roughly 61 months — just over five years. Keep the loan longer and points win; sell or refinance sooner and the unrecovered points are gone. Lender credits are the mirror image: a higher rate in exchange for cash toward closing costs, sensible if you expect to refinance or move soon.","決定關鍵是回本期：points 成本除以每月月供節省。如實例貸款一點把利率由 6.50% 降至 6.25%，月供減少約 $157，回本期約 61 個月 — 略多於五年。持有貸款更久，points 勝出；更早出售或再融資，未收回的 points 便消失。Lender credits 是鏡像：以較高利率換取成交費用現金，如預期很快再融資或搬遷，則合理。"]],
ul:[]},
{h:["Buydown vs price cut vs seller credit","Buydown 與減價、賣家抵扣比較"],
p:[["The same seller dollars do different work. A price cut reduces the loan amount, the down payment at a given percentage, and the property-tax base, but lowers the monthly payment only modestly. A temporary buydown concentrates the money into the first years, producing a much larger early payment reduction per dollar. Permanent points spread the benefit over every month you keep the loan. Which is best depends on how long you will keep this loan — not just this house — and whether early cash flow or long-run cost matters more.","同額賣家資金作用不同。減價降低貸款額、按百分比計算的首期與地稅基數，但月供只溫和下降。臨時 buydown 把資金集中在頭幾年，每元帶來大得多的早期月供減幅。永久 points 把好處分散到持有貸款的每個月。哪種最佳，取決於您持有這筆貸款（不只是這間屋）多久，以及早期現金流還是長期成本更重要。"],
["Concession limits can decide for you. Seller- or builder-funded buydowns and points generally count toward interested-party contribution caps — on conventional loans commonly 3%, 6% or 9% of price depending on loan-to-value, and 6% on FHA loans — together with any other closing costs the seller covers. The home must also appraise at the contract price; inflating the price to fund a buydown that the appraisal does not support collapses the structure. Get the buydown, points and no-buydown quotes from the same lender on the same day, in writing.","讓步上限可能替您決定。賣家或建築商出資的 buydown 與 points，一般計入 interested-party contribution 上限 — conventional 貸款通常按貸款價值比率為樓價 3%、6% 或 9%，FHA 貸款為 6% — 連同賣家承擔的其他成交費用。房屋亦須估價達到合約價；抬高價格以資助 buydown 而估價不支持，結構便會崩塌。請同一貸款機構在同一天以書面提供 buydown、points 與無 buydown 三種報價。"]],
ul:[]},
{h:["Tax treatment: points are prepaid interest","稅務處理：Points 是預付利息"],
p:[["Discount points are a form of prepaid mortgage interest. On a loan to buy, build or substantially improve your principal residence, points may be deductible in the year paid if you itemise and meet the IRS tests; points on a refinance or second home are generally deducted ratably over the loan term. Seller-paid points are treated as paid by you for this purpose, provided you reduce your basis in the home by that amount, and the seller treats them as a selling expense. Mortgage-interest deduction limits also apply, so confirm your position with a CPA rather than assuming a deduction.","Discount points 是預付按揭利息的一種。用於買入、興建或大幅改良主要居所的貸款，如您逐項扣除並符合 IRS 測試，points 可在支付年度扣除；再融資或第二居所的 points 一般在貸款期內平均扣除。賣家支付的 points 在此視為由您支付，前提是您把房屋基礎減去該金額，而賣家則視之為出售費用。按揭利息扣除上限亦適用，所以請向會計師確認，不要假設可扣除。"],
["Do not assume the same treatment for a temporary-buydown subsidy funded by a seller or builder — ask how it is reported on the Closing Disclosure and Form 1098, and keep both with your tax records. The buydown decision should stand on payment maths first; any tax benefit is a secondary adjustment, not the reason to buy points.","不要假設賣家或建築商出資的臨時 buydown 補貼有相同處理 — 詢問它在 Closing Disclosure 與 1098 表格上如何申報，並把兩者與稅務紀錄保存。Buydown 決定應先以月供計算為準；任何稅務好處是次要調整，不是買 points 的理由。"]],
ul:[]},
{h:["Choosing well: five questions before you sign","明智選擇：簽署前五個問題"],
p:[["How long will I keep this loan, realistically — including a refinance if rates fall? What is the full note-rate payment, and does my budget carry it without the subsidy? What do the same dollars buy as a price cut, permanent points and a seller credit? What happens to unused temporary-buydown funds if I sell or refinance early? And are the rate, points and buydown cost locked and written into the Loan Estimate, or still estimates that can move?","我實際會持有這筆貸款多久 — 包括利率下跌時再融資？Note rate 全額月供是多少，我的預算在無補貼下能否承擔？同額資金作減價、永久 points 與賣家抵扣各買到甚麼？如提早出售或再融資，未用臨時 buydown 資金如何處理？利率、points 與 buydown 成本是否已鎖定並寫入 Loan Estimate，還是仍可變動的估算？"],
["A buydown is neither free money nor a trap. It is a way of moving dollars between closing day and the monthly payment. Price that movement honestly, keep enough cash reserve after closing, and the structure can serve the purchase instead of selling it to you.","Buydown 既不是免費金錢，也不是陷阱。它是把資金在成交日與每月月供之間移動的方法。誠實為這移動計價，成交後保留足夠現金儲備，這結構便能服務購房，而不是向您推銷購房。"]],
ul:[]}],
example:{title:["Worked example — 2-1 buydown on a $960,000 loan at 6.50%","實例 — $960,000 貸款、6.50% 的 2-1 buydown"],
rows:[[["Year 1 payment at 4.50% (principal & interest)","第一年月供（4.50%，本金與利息）"],"$4,864"],[["Year 2 payment at 5.50%","第二年月供（5.50%）"],"$5,451"],[["Year 3 onward at the 6.50% note rate","第三年起按 6.50% note rate"],"$6,068"],[["Subsidy: ($6,068 − $4,864) × 12 + ($6,068 − $5,451) × 12","補貼：($6,068 − $4,864) × 12 + ($6,068 − $5,451) × 12"],"$21,849"]],
total:[["Deposited at closing to fund the 2-1 buydown","成交時存入以資助 2-1 buydown"],"$21,849"],
note:["Taxes, insurance and HOA dues are on top of every figure. For comparison, one permanent point on the same loan costs $9,600; if the lender quotes 6.25% for it, the payment falls about $157 a month, for a break-even near 61 months. Try your own loan amount and note rate in the calculator below.","地稅、保險與 HOA 費在每個數字以外另計。作比較，同一貸款一個永久 point 成本 $9,600；如貸款機構報價降至 6.25%，月供減少約 $157，回本期約 61 個月。用下方計算機代入您的貸款額與 note rate。"]},
calc:"buydown",
steps:[[["Get three same-day quotes","取得同日三種報價"],["No buydown, temporary buydown, and permanent points — rate, cost and payment for each.","無 buydown、臨時 buydown 與永久 points — 各自的利率、成本與月供。"]],
[["Check qualifying and caps","查核資格與上限"],["Confirm you qualify at the note rate and the concession fits contribution limits.","確認您按 note rate 符合資格，及讓步符合出資上限。"]],
[["Run break-even on your horizon","按您的時間 horizon 計回本"],["Points cost ÷ monthly saving, against how long you will keep the loan.","Points 成本 ÷ 每月節省，對照您持有貸款的時間。"]],
[["Read the buydown agreement","細閱 buydown 協議"],["Unused funds on sale or refinance, who funds it, and the exact payment schedule.","出售或再融資時未用資金、出資方與確切月供表。"]],
[["Lock and verify disclosures","鎖定並核實披露"],["Rate, points and subsidy on the Loan Estimate, then again on the Closing Disclosure.","Loan Estimate 上的利率、points 與補貼，其後在 Closing Disclosure 再核實。"]]],
mistakes:[[["⚠ Budgeting on the year-one payment","⚠ 按第一年月供做預算"],["The subsidy ends. Qualify and budget at the full note-rate payment from day one.","補貼會結束。由第一天起按 note rate 全額月供審批與預算。"]],
[["⚠ Assuming one point always buys 0.25%","⚠ 以為一點永遠買到 0.25%"],["The reduction varies by lender and market. Compare the actual rate quoted for the points charged.","減幅按貸款機構與市場而異。比較所收 points 對應的實際報價利率。"]],
[["⚠ Buying points, then refinancing in two years","⚠ 買 points 後兩年再融資"],["Unrecovered points are sunk. If a refinance or move is likely before break-even, keep the cash or take lender credits.","未收回的 points 是沉沒成本。如可能在回本前再融資或搬遷，保留現金或取 lender credits。"]],
[["⚠ Inflating price to fund the buydown","⚠ 抬高價格資助 buydown"],["The appraisal and concession caps still apply. A buydown the value does not support falls apart in escrow.","估價與讓步上限仍適用。價值不支持的 buydown 會在 escrow 中崩塌。"]]],
faq:[[["What does 2-1 mean?","2-1 是甚麼意思？"],["Your payment is calculated 2 percentage points below the note rate in year one and 1 point below in year two, funded by money deposited at closing. From year three you pay the full note-rate payment.","第一年月供按低於 note rate 2 個百分點計算，第二年低 1 個百分點，由成交時存入的資金支付。第三年起支付 note rate 全額月供。"]],
[["Who pays for a buydown?","Buydown 由誰支付？"],["Temporary buydowns are usually funded by the seller or builder as a concession, sometimes the lender. Permanent points are usually paid by the borrower, but a seller can pay them within concession limits.","臨時 buydown 通常由賣家或建築商作為讓步出資，有時由貸款機構出資。永久 points 通常由借款人支付，但賣家可在讓步上限內支付。"]],
[["Does a buydown help me qualify for a bigger loan?","Buydown 幫我符合更大貸款資格嗎？"],["A temporary buydown generally does not — you qualify at the note rate. Permanent points lower the note rate itself, so they can affect qualifying, at an upfront cost.","臨時 buydown 一般不能 — 您按 note rate 審批。永久 points 降低 note rate 本身，所以可影響資格，但有 upfront 成本。"]],
[["Buydown or price cut — which is better?","Buydown 還是減價 — 哪樣較好？"],["A buydown gives larger early payment relief per seller dollar; a price cut lowers the loan, down payment and tax base permanently. It depends on how long you keep the loan and whether early cash flow or long-run cost matters more.","Buydown 每元賣家資金帶來較大早期月供寬減；減價永久降低貸款、首期與稅基。取決於您持有貸款多久，以及早期現金流還是長期成本更重要。"]]],
checklist:[["Three same-day quotes compared: none, temporary, permanent","比較同日三種報價：無、臨時、永久"],["Full note-rate payment fits the budget without subsidy","Note rate 全額月供在無補貼下符合預算"],["Break-even months inside your realistic loan horizon","回本月數在您現實貸款 horizon 之內"],["Unused-funds clause and concession caps confirmed","確認未用資金條款與讓步上限"],["Cash reserves remain after closing costs and points","成交費用與 points 後仍有現金儲備"]],
sources:[["Consumer Financial Protection Bureau — How should I use lender credits and points?","https://www.consumerfinance.gov/ask-cfpb/how-should-i-use-lender-credits-and-points-also-called-discount-points-en-136/"],["Fannie Mae Selling Guide — Origination Through Closing (incl. B2-1.4-04 Temporary Interest Rate Buydowns)","https://selling-guide.fanniemae.com/sel/b/origination-through-closing"],["IRS Topic No. 504 — Home mortgage points","https://www.irs.gov/taxtopics/tc504?qls=QNS_20180523.0123456789"]],
ask:["buying","Hi Vicki, a seller or builder is offering a mortgage buydown. Can we compare it with a price cut and permanent points before I decide?","Vicki 您好，賣家或建築商提出 mortgage buydown。決定前可以比較它與減價及永久 points 嗎？"]},
{slug:"california-wildfire-home-insurance",cat:["Home Insurance · Wildfire","家居保險 · 山火"],read:["11 min read","閱讀約 11 分鐘"],
title:["California Wildfire Home Insurance: FAIR Plan, DIC and Getting Covered Before You Close","加州山火家居保險：FAIR Plan、DIC 與成交前點樣買到保障"],
deck:["In much of the Bay Area hills, home insurance is no longer a closing-week errand — it can decide whether a purchase closes at all. This guide explains what a standard policy covers, how the California FAIR Plan and a DIC wrap policy fit together, how Safer from Wildfires mitigation discounts and risk scores work, and what to check before you remove contingencies.","在灣區不少山區，家居保險已不再是成交前一週才處理的小事 — 它可以決定一宗買賣能否成交。本指南講解標準保單保障甚麼、California FAIR Plan 與 DIC wrap 保單如何配合、Safer from Wildfires 減災折扣與風險分數如何運作，以及解除 contingency 前要查甚麼。"],
facts:[["$3M",["FAIR Plan residential limit per location","FAIR Plan 每個地點的住宅保障上限"]],["75 days",["Minimum written notice before a non-renewal","不續保前最少書面通知期"]],["1 year",["Non-renewal moratorium in listed ZIP codes after a declared wildfire emergency","宣佈山火緊急狀態後，指定郵遞區號的不續保凍結期"]],["5 ft",["Ember-resistant zone next to the home under Safer from Wildfires","Safer from Wildfires 下房屋旁的防餘燼區"]]],
intro:[["Sellers’ policies do not transfer to buyers, and a lender will not fund a loan without hazard insurance in place. If insurers see wildfire risk at the address, quotes can be expensive, conditional on mitigation work, or unavailable from the regular market altogether — and the premium feeds straight into your monthly escrow payment and debt-to-income ratio. Treat insurability as a due-diligence item alongside the inspection and appraisal, not as paperwork for the final week.","賣家的保單不會轉移給買家，貸款機構亦不會在沒有火災／財產保險下放款。如保險公司認為該地址有山火風險，報價可以很貴、附帶減災工程條件，或在一般市場根本買不到 — 而保費會直接計入每月 escrow 供款與債務收入比率。把「能否投保」當作與驗樓、估價同等的盡職審查項目，而不是最後一週才處理的文件。"]],
sections:[
{h:["Why insurance now decides deals in fire areas","為何保險現在能決定火災地區的交易"],
p:[["Three things changed. Insurers have non-renewed or stopped writing new policies in many higher-risk areas; premiums where coverage is offered have risen sharply; and lenders still require continuous hazard coverage, with the premium escrowed monthly. A home that looks affordable at one insurance quote can break a debt-to-income limit at another, so the quote belongs in your offer maths from day one.","三件事改變了。保險公司在許多較高風險地區不續保或停止承保新保單；有保障的地方保費大幅上升；貸款機構仍要求持續的財產保險，保費每月經 escrow 支付。一間屋在某個保險報價下看似負擔得起，在另一個報價下可能超出債務收入比率上限，所以報價由第一天起就應計入出價計算。"],
["Ask for quotes during the contingency period — ideally before you offer on a hillside home — and confirm in writing that the insurer will bind coverage for your closing date, at what dwelling limit, deductible and premium. Roof age and material, claims history at the property, distance to brush and fire services, and defensible space all affect the answer. If no regular insurer will write it, you need time to arrange the FAIR Plan plus a DIC policy instead.","在 contingency 期間索取報價 — 買山區屋最好在出價前 — 並以書面確認保險公司會在成交日承保、住宅保障額、自付額與保費是多少。屋頂年齡與物料、該物業的索償紀錄、與灌木及消防服務的距離、防禦空間，都影響答案。如沒有一般保險公司承保，您需要時間安排 FAIR Plan 加 DIC 保單。"]],
ul:[]},
{h:["What a standard policy covers — and the rebuild-cost trap","標準保單保障甚麼 — 與重建成本陷阱"],
p:[["A standard homeowners policy bundles dwelling coverage, other structures, personal property, loss of use (additional living expenses), personal liability and medical payments, across a broad set of perils. The dwelling limit should reflect what it costs to rebuild the structure — labour, materials, permits and code upgrades — not the purchase price and not the land value, which insurance does not cover. In the Bay Area, land is often most of the price, so insuring to the price can still leave the rebuild underinsured if construction costs run higher.","標準家居保單把住宅保障、其他建築、個人財物、無法居住損失（額外生活費）、個人責任與醫療費用，涵蓋在廣泛的受保風險內。住宅保障額應反映重建建築的成本 — 人工、材料、許可證與法規升級 — 而不是買入價，也不是土地價值（保險不保障土地）。在灣區，土地往往佔價格大部分，所以按買入價投保，如建築成本更高，重建仍可能保障不足。"],
["Read the deductible (a percentage deductible on a high dwelling limit is real money), any extended-replacement-cost percentage, roof settlement terms, and exclusions. Earthquake and flood are separate policies in California — a standard policy and the FAIR Plan do not cover them. Keep a home inventory with photos and receipts stored away from the home; after a fire, documentation is what turns a limit into a payment.","細閱自付額（高保障額下的百分比自付額是真金白銀）、任何 extended replacement cost 百分比、屋頂賠償條款與除外責任。地震與水災在加州是分開的保單 — 標準保單與 FAIR Plan 都不保障。保存家居財物清單、相片與收據在屋外地方；火災後，文件是把保障額變成賠償的關鍵。"]],
ul:[]},
{h:["The FAIR Plan plus DIC: two policies that act as one","FAIR Plan 加 DIC：兩份保單，合起來用"],
p:[["The California FAIR Plan is the insurer of last resort for homeowners who cannot get coverage in the regular market. It is a private association of insurers overseen by the Department of Insurance, not a state agency. Its dwelling policy is a named-peril fire policy: fire and lightning, internal explosion and smoke, with options such as vandalism at extra cost. It does not include water damage, theft or personal liability, and the residential limit is $3 million per location across coverages combined. You apply through a licensed broker registered with the FAIR Plan.","California FAIR Plan 是無法在一般市場買到保障的業主的最後選擇。它是由保險公司組成的私人協會，受保險局監管，不是政府部門。其住宅保單是指定風險火災保單：火災與閃電、內部爆炸與煙霧，另可付費加選破壞行為等保障。它不包括水浸損壞、盜竊或個人責任，住宅上限為每個地點合共 $3 million。您經已向 FAIR Plan 登記的持牌經紀申請。"],
["A Difference in Conditions (DIC) policy from a regular insurer wraps around the FAIR Plan, adding the perils it lacks — water damage, theft, liability and loss of use — so the pair resembles a traditional homeowners policy. That means two premiums, two deductibles and two sets of terms to read, and the combined cost is what belongs in your monthly budget. The Department of Insurance keeps a list of insurers selling DIC policies designed to pair with the FAIR Plan. Treat the FAIR Plan as a bridge: keep shopping the regular market at each renewal, especially after mitigation work.","Difference in Conditions（DIC）保單由一般保險公司提供，包圍 FAIR Plan，補上它欠缺的保障 — 水浸損壞、盜竊、責任與無法居住損失 — 使兩者合起來像傳統家居保單。這意味兩份保費、兩個自付額、兩套條款要讀，合共成本才是計入每月預算的數字。保險局備有銷售與 FAIR Plan 配合的 DIC 保單的保險公司名單。把 FAIR Plan 當作橋樑：每次續保時繼續在一般市場格價，尤其完成減災工程後。"]],
ul:[["Confirm with your lender that the FAIR Plan plus DIC combination satisfies its insurance requirements before contingencies expire.","在 contingency 到期前，向貸款機構確認 FAIR Plan 加 DIC 組合符合其保險要求。"],
["Check the dwelling limit against rebuild cost — the $3 million cap can bind on larger Bay Area homes.","按重建成本核對住宅保障額 — $3 million 上限對較大的灣區房屋可能構成限制。"]]},
{h:["Safer from Wildfires: mitigation, discounts and your risk score","Safer from Wildfires：減災、折扣與您的風險分數"],
p:[["California’s Safer from Wildfires regulation requires insurers to give discounts for recognised mitigation and to tell you your property’s wildfire risk score when you apply, before a renewal or non-renewal, and after you complete mitigation and ask for it — with an explanation of the score, how to lower it, and a right to appeal it. Discount amounts vary by insurer and by the combination of measures, and the FAIR Plan offers mitigation discounts too. Tell your insurer when work is done, keep photos and invoices, and expect savings from the next policy period.","加州 Safer from Wildfires 法規要求保險公司為認可的減災措施提供折扣，並在您申請時、續保或不續保前、以及完成減災後要求時，告知您物業的山火風險分數 — 附分數解釋、如何降低，以及上訴權。折扣金額按保險公司與措施組合而異，FAIR Plan 亦提供減災折扣。工程完成後通知保險公司，保存相片與發票，節省一般由下一個保單期開始。"],
["Recognised measures include a Class A fire-rated roof, a 5-foot ember-resistant zone around the home, noncombustible material at the bottom of exterior walls, ember-resistant vents, enclosed eaves, double-pane windows, clearing vegetation and debris under decks, moving sheds and outbuildings at least 30 feet away, defensible-space clearing, and community measures such as Firewise USA. Separately, state law requires up to 100 feet of defensible space around structures in state and designated local responsibility areas, and local fire ordinances can require more — check the rules for the exact address.","認可措施包括 Class A 防火屋頂、房屋周圍 5 呎防餘燼區、外牆底部不燃物料、防餘燼通風口、封閉屋簷、雙層玻璃窗、清理露台下的植物與雜物、把棚屋與附屬建築移至至少 30 呎外、防禦空間清理，以及 Firewise USA 等社區措施。另外，州法要求在州及指定地方責任區的建築周圍保持最多 100 呎防禦空間，地方消防條例可要求更多 — 查核確切地址的規則。"]],
ul:[]},
{h:["Non-renewal, moratoriums and shopping for coverage","不續保、凍結令與尋找保障"],
p:[["An insurer that will not renew a residential policy must give at least 75 days’ written notice with the reason. Ask what specific actions could keep or restore coverage, request your wildfire risk score, and start shopping immediately — other admitted insurers, a broker who places hard-to-insure homes, the Department of Insurance Home Insurance Finder and hotline (1-800-927-4357), and only then the FAIR Plan plus DIC. Never let coverage lapse while you shop; a lapse can breach your loan terms and make new coverage harder to get.","不續保住宅保單的保險公司必須最少提前 75 天書面通知並說明理由。詢問哪些具體行動可保留或恢復保障，要求您的山火風險分數，並立即開始格價 — 其他 admitted 保險公司、專門處理難投保房屋的經紀、保險局 Home Insurance Finder 與熱線（1-800-927-4357），最後才是 FAIR Plan 加 DIC。格價期間切勿讓保障中斷；中斷可違反貸款條款，亦令新保障更難取得。"],
["After the Governor declares a wildfire emergency, a one-year moratorium bars insurers from cancelling or non-renewing residential policies in the fire perimeter and adjoining ZIP codes listed by the Department, based solely on wildfire risk. It is breathing room, not a permanent guarantee: it does not freeze approved rate increases, stop cancellation for non-payment, or promise renewal after the year ends. Use that year for mitigation and shopping, not waiting.","州長宣佈山火緊急狀態後，一年凍結令禁止保險公司在保險局列出的火場範圍與鄰近郵遞區號內，僅因山火風險取消或不續保住宅保單。這是喘息空間，不是永久保證：它不凍結已批准的加費、不阻止因欠費取消，也不承諾一年後續保。用那一年做減災與格價，而不是等待。"]],
ul:[]}],
example:{title:["Worked example — FAIR Plan plus DIC vs an admitted quote","實例 — FAIR Plan 加 DIC 與一般保險報價比較"],
rows:[[[ "FAIR Plan dwelling-fire premium (per year)","FAIR Plan 住宅火災保費（每年）"],"$6,800"],[["DIC wrap premium — water, theft, liability, loss of use (per year)","DIC wrap 保費 — 水浸、盜竊、責任、無法居住損失（每年）"],"$1,900"],[["Combined FAIR Plan + DIC (per year)","FAIR Plan + DIC 合共（每年）"],"$8,700"],[["Combined cost per month, escrowed with the mortgage","每月合共成本，隨按揭 escrow 支付"],"$725"]],
total:[["Extra per year vs a $4,200 admitted-market quote, if one were available","與 $4,200 一般市場報價（如有）相比的每年額外成本"],"$4,500"],
note:["Illustrative premiums only — actual quotes depend on the address, rebuild cost, roof, claims history and mitigation. The point is the method: always budget the FAIR Plan and DIC together, monthly, inside the payment your lender qualifies you on. Try your own quotes in the calculator below.","保費只作示範 — 實際報價取決於地址、重建成本、屋頂、索償紀錄與減災。重點是方法：永遠把 FAIR Plan 與 DIC 合起來、按月，計入貸款機構審批您的供款。用下方計算機代入您的報價。"]},
calc:"wildfire",
steps:[[[ "Quote insurance before you commit","承諾前先取得保險報價"],["During contingencies at the latest — earlier for hillside homes — with the dwelling limit, deductible and premium in writing.","最遲在 contingency 期間 — 山區屋更早 — 書面列明住宅保障額、自付額與保費。"]],
[["Compare coverage, not just premium","比較保障，不只比較保費"],["Rebuild-cost limit, deductible, loss of use, liability, roof terms and exclusions, policy by policy.","逐份保單比較重建成本保障額、自付額、無法居住損失、責任、屋頂條款與除外責任。"]],
[["Ask for the risk score and mitigation path","要求風險分數與減災路徑"],["What score, which factors drive it, what work earns which discount, and how to appeal.","分數多少、哪些因素影響、甚麼工程換取甚麼折扣、如何上訴。"]],
[["If declined, arrange FAIR Plan + DIC","如被拒保，安排 FAIR Plan + DIC"],["Through a registered broker, and confirm the pair satisfies your lender before contingencies expire.","經登記經紀辦理，並在 contingency 到期前確認組合符合貸款機構要求。"]],
[["Bind coverage and calendar the renewal","落實承保並記下續保日期"],["Binder to lender and escrow before closing; diary the renewal and re-shop the regular market each year.","成交前把 binder 交貸款機構與 escrow；記下續保日，每年在一般市場重新格價。"]]],
mistakes:[[[ "⚠ Assuming the seller’s insurance means you can get insured","⚠ 以為賣家有保險即您也能投保"],["Policies do not transfer, and the seller’s insurer may not write a new policy at that address. Get your own quote.","保單不會轉移，賣家的保險公司亦未必在該地址承保新保單。取得您自己的報價。"]],
[["⚠ Treating the FAIR Plan alone as full coverage","⚠ 把 FAIR Plan 本身當作全面保障"],["No liability, theft or water damage. Pair it with a DIC policy or accept those gaps knowingly.","沒有責任、盜竊或水浸損壞保障。配上 DIC 保單，或明知地接受這些缺口。"]],
[["⚠ Insuring the purchase price instead of rebuild cost","⚠ 按買入價而非重建成本投保"],["Land is not insured and construction costs move. An underinsured dwelling limit leaves you funding the gap after a fire.","土地不受保，建築成本會變動。住宅保障額不足，火災後缺口由您承擔。"]],
[["⚠ Leaving insurance to the final week","⚠ 把保險留到最後一週"],["Mitigation conditions, FAIR Plan placement and lender review take time. Late discovery can kill the loan or the deal.","減災條件、FAIR Plan 安排與貸款機構審核都需要時間。遲發現可令貸款或交易告吹。"]]],
faq:[[[ "Will a lender accept the FAIR Plan?","貸款機構接受 FAIR Plan 嗎？"],["The FAIR Plan provides the basic fire coverage lenders require, but each lender sets its own insurance requirements — confirm the FAIR Plan plus DIC combination, limits and deductible with your lender in writing before contingencies expire.","FAIR Plan 提供貸款機構要求的基本火災保障，但每間貸款機構有自己的保險要求 — 在 contingency 到期前，以書面向貸款機構確認 FAIR Plan 加 DIC 組合、保障額與自付額。"]],
[["Does a moratorium guarantee I keep my insurance?","凍結令保證我保留保險嗎？"],["For one year in listed ZIP codes, insurers cannot cancel or non-renew based solely on wildfire risk after a declared emergency. It does not freeze rates or guarantee renewal after the year.","在列出的郵遞區號內一年，宣佈緊急狀態後保險公司不能僅因山火風險取消或不續保。它不凍結保費，也不保證一年後續保。"]],
[["Will mitigation work guarantee a discount or renewal?","減災工程保證折扣或續保嗎？"],["Insurers must offer Safer from Wildfires discounts, but amounts vary and no measure guarantees renewal. Document the work, request your updated risk score, and compare insurers.","保險公司必須提供 Safer from Wildfires 折扣，但金額不一，沒有措施保證續保。記錄工程、要求更新風險分數，並比較保險公司。"]],
[["Are earthquake and flood covered?","地震與水災有保障嗎？"],["No — not under a standard homeowners policy or the FAIR Plan. Earthquake and flood are separate policies; price them separately if the location calls for them.","沒有 — 標準家居保單與 FAIR Plan 都不保障。地震與水災是分開的保單；如地點需要，另行計價。"]]],
checklist:[["Written insurance quote during contingencies, premium inside the payment maths","Contingency 期間取得書面保險報價，保費計入供款計算"],["Dwelling limit checked against rebuild cost, deductible understood","按重建成本核對住宅保障額，理解自付額"],["FAIR Plan paired with DIC if the regular market declines","如一般市場拒保，FAIR Plan 配上 DIC"],["Wildfire risk score requested; mitigation discounts documented","要求山火風險分數；記錄減災折扣"],["Binder delivered to lender/escrow; renewal date diarised","Binder 交貸款機構／escrow；記下續保日期"]],
sources:[["California Department of Insurance — Insurers that sell DIC policies","https://www.insurance.ca.gov/01-consumers/105-type/5-residential/carriersDICpolicies.cfm"],["California Department of Insurance — Safer from Wildfires FAQ","https://www.insurance.ca.gov/01-consumers/105-type/95-guides/03-res/upload/faq-safer-from-wildfire-regulation.pdf"],["California Department of Insurance — One-year non-renewal moratorium after a wildfire emergency","https://www.insurance.ca.gov/0400-news/0100-press-releases/2026/release044-2026.cfm"],["California Public Resources Code §4291 — Defensible space","https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?article=&chapter=3.&division=4.&lawCode=PRC&part=2.&title="]],
ask:["buying","Hi Vicki, I am looking at a home in a fire-risk area. Can we check insurance quotes, FAIR Plan plus DIC, and mitigation before I offer?","Vicki 您好，我正在看火災風險地區的房屋。出價前可以先查保險報價、FAIR Plan 加 DIC 與減災嗎？"]},
{slug:"what-lenders-check-mortgage-underwriting",cat:["Mortgage Underwriting","貸款審批"],read:["12 min read","閱讀約 12 分鐘"],
title:["What Lenders Check When You Buy: Credit, DTI, Reserves, Appraisal and Pre-Approval","買屋時貸款機構會查甚麼：信用、DTI、儲備、估價與預批"],
deck:["A mortgage approval is an evidence exercise: the lender must verify that you can repay, that the money for the purchase is really yours, and that the home is worth the loan. This guide walks through each check — credit score, income and debt-to-income ratio, assets and reserves, appraisal and property conditions — and how a pre-approval differs from a guarantee.","按揭批核是一場證據審查：貸款機構必須核實您能還款、買樓資金確實屬於您、以及房屋價值足以支持貸款。本指南逐項講解 — 信用分數、收入與債務收入比率、資產與儲備、估價與物業條件 — 以及預批與保證的分別。"],
facts:[["620",["Manual-underwriting floor for many conventional loans; automated systems weigh the whole file","許多 conventional 貸款人工審批的下限；自動系統衡量整份檔案"]],["50%",["Maximum total DTI in Fannie Mae Desktop Underwriter","Fannie Mae Desktop Underwriter 的最高總 DTI"]],["30–60 days",["Typical pre-approval letter validity","預批信一般有效期"]],["0–6 mo",["Reserve requirements, from none for many one-unit primary homes to six months for investment property","儲備要求，由許多單戶自住屋無要求，至投資物業六個月"]]],
intro:[["Underwriters group the checks into the four Cs: capacity (income and debts), capital (down payment and reserves), collateral (the home’s value and condition) and credit (score and payment history). Federal ability-to-repay rules require the lender to consider and document these, which is why the document requests feel repetitive — each one evidences a number in the file. Understanding the checks lets you fix weak points before a seller’s deadline forces the issue.","審批人員把檢查歸納為四個 C：capacity（收入與債務）、capital（首期與儲備）、collateral（房屋價值與狀況）、credit（分數與還款紀錄）。聯邦還款能力規則要求貸款機構考慮並記錄這些，所以文件要求看似重複 — 每份文件都證明檔案中的一個數字。理解這些檢查，讓您在賣家期限迫使問題爆發前先修正弱點。"]],
sections:[
{h:["Credit score and history: the price of the loan","信用分數與紀錄：貸款的價格"],
p:[["Lenders pull credit from the three bureaus and generally use the middle score. For manually underwritten conventional loans, Fannie Mae’s floor is 620 for fixed-rate loans (640 for adjustable-rate); its automated Desktop Underwriter weighs the whole file without a single hard minimum, but most lenders set their own floor around 620 — an overlay on top of program rules. FHA allows 3.5% down at a score of 580 or higher and 10% down from 500 to 579, again subject to lender overlays. VA sets no federal minimum score, though lenders do.","貸款機構查閱三間信用機構紀錄，一般使用中間分數。人工審批的 conventional 貸款，Fannie Mae 下限為定息貸款 620（浮息 640）；其自動 Desktop Underwriter 衡量整份檔案，沒有單一硬性下限，但多數貸款機構自設約 620 的下限 — 這是計劃規則之上的 overlay。FHA 容許分數 580 或以上付 3.5% 首期，500 至 579 付 10% 首期，同樣受貸款機構 overlay 影響。VA 沒有聯邦最低分數，但貸款機構有。"],
["The score sets pricing as much as approval: higher scores earn lower rates and cheaper mortgage insurance, so the gap between 620 and 740 costs real money every month. History matters beyond the number — recent late payments, collections, a bankruptcy or foreclosure waiting period, and high credit-card utilisation all draw conditions or denials. Check your reports months before buying, dispute errors, pay cards down before statement dates, and avoid opening new credit while house-hunting.","分數既決定價格，也決定批核：分數越高，利率越低、按揭保險越便宜，所以 620 與 740 之間的差距每月都是真金白銀。紀錄比數字更重要 — 近期遲繳、催收、破產或止贖等待期、信用卡使用率過高，都會引致條件或拒批。買樓前數月查閱報告、爭議錯誤、在結單日前還清信用卡、找屋期間避免開新信用。"]],
ul:[]},
{h:["Income, employment and the debt-to-income ratio","收入、就業與債務收入比率"],
p:[["Income must be stable, documented and likely to continue. Salaried buyers show pay stubs, W-2s and employment verification; bonus, commission, overtime and self-employment income usually need a two-year history and are averaged, so a single strong year rarely counts at face value. Job changes are not automatically fatal, but a move to self-employment or commission-only pay right before buying can remove income from the calculation entirely — talk to the lender before you resign.","收入必須穩定、有文件證明、並預期持續。受薪買家提供糧單、W-2 與就業核實；花紅、佣金、加班與自僱收入通常需要兩年紀錄並取平均，所以單一強勁年份很少按面值計算。轉工不自動致命，但在買樓前轉為自僱或純佣金收入，可令收入完全不計入計算 — 辭職前先與貸款機構談。"],
["The debt-to-income ratio (DTI) is all monthly debt payments, including the new housing payment, divided by gross monthly income. The housing payment means principal, interest, property taxes, insurance, mortgage insurance and HOA dues — the full escrowed figure, not principal and interest alone. In Fannie Mae’s Desktop Underwriter the maximum total DTI is 50%; manually underwritten loans cap at 36%, or 45% with the required credit score and reserves. Car loans, student loans, card minimums, co-signed debts and support obligations all count, which is why paying off a small loan can sometimes unlock more buying power than a larger down payment.","債務收入比率（DTI）是所有每月債務供款（包括新房屋供款）除以每月稅前總收入。房屋供款指本金、利息、地稅、保險、按揭保險與 HOA 費 — 完整的 escrow 數字，不只是本金與利息。在 Fannie Mae Desktop Underwriter，最高總 DTI 為 50%；人工審批上限為 36%，或在符合信用分數與儲備要求下 45%。車貸、學生貸款、信用卡最低還款、聯署債務與贍養義務全部計入，所以還清一筆小貸款，有時比加大首期更能釋放購買力。"]],
ul:[["Qualify on the payment you will actually escrow — taxes, insurance and HOA included — not the advertised principal-and-interest figure.","按您實際 escrow 的供款審批 — 包括地稅、保險與 HOA — 而不是廣告的本金利息數字。"],
["A pre-approval at the maximum DTI is a ceiling, not a budget. Leave room for the expenses underwriting never sees.","按最高 DTI 的預批是上限，不是預算。為審批看不到的開支留空間。"]]},
{h:["Assets, down payment, reserves and sourcing the money","資產、首期、儲備與資金來源"],
p:[["Expect two months of bank and investment statements for every account used. The lender is proving two things: the down payment and closing costs exist, and the money is yours rather than a disguised loan. Large deposits — on Fannie Mae loans, a single deposit over 50% of your total monthly qualifying income — must be sourced with a paper trail. Gift funds are allowed on many programs with a signed gift letter stating no repayment is expected, plus evidence of transfer. Moving money between accounts without records creates conditions; keep the trail boring and complete.","預期提供每個使用帳戶兩個月的銀行與投資結單。貸款機構證明兩件事：首期與成交費用存在，以及資金屬於您而不是偽裝的貸款。大額存款 — 在 Fannie Mae 貸款，單筆存款超過您每月合資格總收入的 50% — 必須以文件證明來源。許多計劃容許贈與資金，附簽署的贈與信聲明不需償還，及轉帳證據。無紀錄地在帳戶間調動資金會引致條件；保持資金軌跡平凡而完整。"],
["Reserves are liquid funds left after closing, measured in months of the housing payment. A one-unit primary residence often has no Fannie Mae minimum, though the automated findings or the lender can still require some; second homes generally need two months and investment or two-to-four-unit properties six months, with more if you own other financed properties. Even where reserves are not required, they are a compensating factor that can offset a higher DTI or lower score — and they are your own protection after closing.","儲備是成交後剩餘的流動資金，以房屋供款月數計算。單戶自住屋通常沒有 Fannie Mae 最低要求，但自動審批結果或貸款機構仍可要求一些；第二居所一般需兩個月，投資或二至四戶物業需六個月，如擁有其他有貸款物業則更多。即使不要求儲備，它們是可抵銷較高 DTI 或較低分數的補償因素 — 亦是您成交後的自身保障。"]],
ul:[]},
{h:["The property: appraisal, title, insurance and HOA","物業：估價、業權、保險與 HOA"],
p:[["The loan is secured by the home, so the home is underwritten too. Loan-to-value uses the lesser of the purchase price or appraised value: if the appraisal comes in low, the loan shrinks and the buyer covers the gap, renegotiates, or walks away under an appraisal contingency. Appraisers also flag health-and-safety and condition items — roof, heating, peeling paint on older homes for FHA and VA — that may need repair before funding. Condominiums add a project review: owner-occupancy, litigation, insurance and reserves of the HOA itself.","貸款以房屋作抵押，所以房屋亦被審批。貸款價值比率使用買入價或估價的較低者：如估價偏低，貸款縮小，買家補差額、重新談判，或按估價 contingency 退出。估價師亦會標示健康安全與狀況項目 — 屋頂、暖氣、FHA 與 VA 對舊屋的剝落油漆 — 可能需在放款前維修。公寓另加項目審查：業主自住比率、訴訟、HOA 本身的保險與儲備。"],
["Title must be clear enough to insure, flood-zone homes need flood insurance, and every loan needs a hazard-insurance binder — in fire areas, the insurance quote itself can change the DTI or stall the file, as the wildfire-insurance guide explains. HOA dues count in DTI in full, and special assessments can be treated as debt. None of these are visible in a pre-approval letter, which is why it is not a guarantee.","業權必須清晰至可投保，水浸區房屋需要水災保險，每筆貸款都需要火災保險 binder — 在火災地區，保險報價本身可改變 DTI 或令檔案停滯，正如山火保險指南所述。HOA 費全數計入 DTI，特別評估費可被視為債務。這些在預批信中都看不到，所以預批不是保證。"]],
ul:[]},
{h:["Pre-approval to clear-to-close: conditions and re-verification","預批到 clear-to-close：條件與再核實"],
p:[["Lenders use pre-qualification and pre-approval inconsistently, so judge the letter by what was verified: credit pulled, income and asset documents reviewed, amount, loan type, assumptions and an expiry date — typically 30 to 60 days. The Consumer Financial Protection Bureau is blunt that neither letter is a guaranteed loan offer. A rate lock is a separate decision with its own expiry; an unlocked pre-approval floats with the market, and a higher rate can shrink the amount you qualify for.","貸款機構對 pre-qualification 與 pre-approval 用法不一致，所以按已核實甚麼判斷信件：已查信用、已審閱收入與資產文件、金額、貸款類型、假設與到期日 — 一般 30 至 60 天。消費者金融保護局直言，兩種信都不是保證貸款要約。鎖定利率是分開的決定，有自己的到期日；未鎖定的預批隨市場浮動，利率上升可縮小您合資格的金額。"],
["After acceptance, underwriting issues conditions, orders appraisal and title, and re-verifies employment, assets and credit shortly before closing. New debt, a job change, large unexplained deposits or missed payments between pre-approval and funding can reprice or kill the loan — the classic example is financing a car or furniture before the keys arrive. Answer condition requests quickly, keep every document, and change nothing financial without asking the lender first.","接受 offer 後，審批發出條件、安排估價與業權，並在成交前不久再核實就業、資產與信用。預批與放款之間的新債務、轉工、大額不明存款或遲繳，可令貸款重新定價或告吹 — 經典例子是在取得鑰匙前融資買車或傢俬。迅速回應條件要求，保存每份文件，未先問貸款機構不要改變任何財務狀況。"]],
ul:[]}],
example:{title:["Worked example — DTI on $15,000 gross monthly income","實例 — 每月稅前收入 $15,000 的 DTI"],
rows:[[[ "New housing payment: principal, interest, taxes, insurance, HOA","新房屋供款：本金、利息、地稅、保險、HOA"],"$6,200"],[["Other monthly debts: car loan and card minimums","其他每月債務：車貸與信用卡最低還款"],"$800"],[["Total monthly debts","每月債務總額"],"$7,000"],[["Total DTI: $7,000 ÷ $15,000","總 DTI：$7,000 ÷ $15,000"],"46.7%"]],
total:[["Headroom at a 50% DTI cap ($7,500 maximum debts)","50% DTI 上限下的餘額（最高債務 $7,500）"],"$500/mo"],
note:["At a 45% cap the same file is $250 a month over the limit — paying off the car loan, a larger down payment, or a lower insurance quote could each close that gap. Housing ratio alone here is $6,200 ÷ $15,000 = 41.3%. Run your own figures in the calculator below.","在 45% 上限下，同一檔案每月超限 $250 — 還清車貸、加大首期、或較低保險報價，各可填補差距。此處房屋比率為 $6,200 ÷ $15,000 = 41.3%。用下方計算機代入您的數字。"]},
calc:"dti",
steps:[[[ "Check credit and gather documents","查信用與收集文件"],["Reports, pay stubs, W-2s or tax returns, two months of statements, ID — before you shop.","報告、糧單、W-2 或報稅表、兩個月結單、身份證明 — 找屋前準備。"]],
[["Get pre-approved and compare lenders","取得預批並比較貸款機構"],["Ask what was verified, the amount, loan type, expiry and assumptions; compare rate plus fees.","詢問已核實甚麼、金額、貸款類型、到期日與假設；比較利率加費用。"]],
[["Offer with eyes open on conditions","清楚條件下出價"],["Appraisal, insurance and financing contingencies matched to the property’s risks.","估價、保險與融資 contingency 與物業風險配合。"]],
[["Clear underwriting conditions fast","迅速清除審批條件"],["Appraisal, title, insurance binder, HOA documents and every document request answered promptly.","估價、業權、保險 binder、HOA 文件與每個文件要求迅速回應。"]],
[["Change nothing until funding","放款前甚麼都不改變"],["No new debt, job change or large deposits without asking the lender; final re-verification is coming.","未問貸款機構不要新增債務、轉工或大額存款；最後再核實將至。"]]],
mistakes:[[[ "⚠ Treating the maximum pre-approval as your budget","⚠ 把最高預批當作您的預算"],["Underwriting ignores childcare, savings goals and life. Qualify at the lender’s ceiling; shop at your own.","審批忽略托兒、儲蓄目標與生活。按貸款機構上限合資格；按您自己的預算找屋。"]],
[["⚠ Financing a car or furniture before closing","⚠ 成交前融資買車或傢俬"],["New monthly debt raises DTI and can fail final re-verification. Wait until after funding.","新每月債務提高 DTI，可令最後再核實失敗。等到放款後。"]],
[["⚠ Unexplained large deposits","⚠ 不明大額存款"],["Deposits over the sourcing threshold need a paper trail. Gift funds need a gift letter and transfer evidence.","超過來源門檻的存款需要文件軌跡。贈與資金需要贈與信與轉帳證據。"]],
[["⚠ Forgetting taxes, insurance and HOA in the payment","⚠ 忘記供款中的地稅、保險與 HOA"],["DTI uses the full escrowed housing payment. In fire areas the insurance quote alone can move the ratio.","DTI 使用完整 escrow 房屋供款。在火災地區，保險報價本身可改變比率。"]]],
faq:[[[ "Pre-qualification or pre-approval — which is stronger?","Pre-qualification 還是 pre-approval — 哪樣較強？"],["Labels vary by lender. Ask what was actually verified — credit, income and asset documents — and judge the letter on that, plus amount, loan type and expiry. Neither is a guaranteed loan offer.","標籤按貸款機構而異。詢問實際核實了甚麼 — 信用、收入與資產文件 — 按此判斷信件，加上金額、貸款類型與到期日。兩者都不是保證貸款要約。"]],
[["What credit score do I need?","我需要甚麼信用分數？"],["Many conventional loans work from about 620, FHA from 580 for 3.5% down (500–579 with 10% down), and VA has no federal minimum — but lender overlays apply, and higher scores buy lower rates and cheaper mortgage insurance.","許多 conventional 貸款約 620 起，FHA 580 起可付 3.5% 首期（500–579 付 10%），VA 沒有聯邦下限 — 但貸款機構 overlay 適用，分數越高利率越低、按揭保險越便宜。"]],
[["Do I need reserves for a home I will live in?","自住屋需要儲備嗎？"],["Often no formal minimum for a one-unit primary residence on Fannie Mae loans, but automated findings or the lender can require some, and reserves strengthen the file. Second homes and investment property generally require two to six months.","Fannie Mae 單戶自住屋貸款通常沒有正式最低要求，但自動審批結果或貸款機構可要求一些，儲備亦加強檔案。第二居所與投資物業一般要求二至六個月。"]],
[["What if the appraisal comes in low?","估價偏低怎麼辦？"],["Loan-to-value uses the lower of price or appraised value, so the loan shrinks. Options are covering the gap in cash, renegotiating price, challenging the appraisal with comparable sales, or exiting under an appraisal contingency.","貸款價值比率使用價格或估價的較低者，所以貸款縮小。選擇包括以現金補差額、重新談判價格、以可比成交挑戰估價，或按估價 contingency 退出。"]]],
checklist:[["Credit reports checked and errors disputed months ahead","提前數月查信用報告並爭議錯誤"],["Income, asset and ID documents gathered for pre-approval","收集收入、資產與身份文件作預批"],["DTI calculated on the full escrowed payment, with headroom","按完整 escrow 供款計算 DTI，並留餘額"],["Down-payment funds sourced; gift letter ready if applicable","首期資金來源證明；如適用準備贈與信"],["No new debt, job change or large deposits before funding","放款前無新債務、轉工或大額存款"]],
sources:[["Consumer Financial Protection Bureau — Get a preapproval letter","https://www.consumerfinance.gov/owning-a-home/explore/get-a-preapproval-letter/"],["Consumer Financial Protection Bureau — What is a debt-to-income ratio?","https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/"],["Fannie Mae Selling Guide — Liability Assessment (incl. B3-6-02 Debt-to-Income Ratios)","https://selling-guide.fanniemae.com/sel/b3-6/liability-assessment"],["Fannie Mae Selling Guide — Origination Through Closing","https://selling-guide.fanniemae.com/sel/b/origination-through-closing"]],
ask:["buying","Hi Vicki, I want to understand what a lender will check — credit, DTI, reserves and appraisal — before I get pre-approved. Can we go through my numbers?","Vicki 您好，我想在取得預批前了解貸款機構會查甚麼 — 信用、DTI、儲備與估價。可以一起看我的數字嗎？"]}
,
{slug:"east-bay-multi-unit-section-8-guide",cat:["Investment · Multi-Unit","投資 · Multi-Unit"],read:["13 min read","閱讀約 13 分鐘"],
title:["Work in the South Bay, Buy a Multi-Unit in the East Bay — and the Section 8 Rules to Know","南灣工作、東灣買 Multi-Unit 投資物業 — 與要知的 Section 8 規則"],
deck:["For a South Bay worker priced out of a single-family home near the office, an East Bay duplex, triplex or fourplex can offer a lower entry price per door, several rents instead of one, and BART or bridge commutes back to Silicon Valley. It can also mean older buildings, local rent rules and tenants using Housing Choice Vouchers (Section 8) — which California law protects. This guide weighs the opportunity honestly, including the voucher rules every owner must follow.","對被辦公室附近獨立屋價格拒諸門外的南灣工作者，東灣 duplex、triplex 或 fourplex 可提供較低的每戶入場價、多份租金而非一份，以及 BART 或大橋通勤回矽谷。它亦可能意味較舊建築、地方租金規則，以及使用 Housing Choice Voucher（Section 8）的租客 — 而加州法律保障他們。本指南誠實衡量機會，包括每位業主必須遵守的房屋券規則。"],
facts:[["2–4 units",["Still residential financing; owner-occupants can use homebuyer loans","仍屬住宅融資；自住買家可用置業貸款"]],["≈30%",["Share of adjusted income a voucher family generally pays toward rent and utilities","房屋券家庭一般支付調整後收入約三成作租金與水電"]],["90–110%",["PHA payment standard as a share of HUD Fair Market Rent","PHA 付款標準佔 HUD 公平市場租金的比例"]],["1 Feb 2027",["NSPIRE-V inspection compliance date for voucher programs","房屋券計劃 NSPIRE-V 檢查合規日期"]]],
intro:[["The logic is arbitrage, not magic. South Bay prices capitalise proximity to tech campuses; parts of the East Bay — Oakland, Hayward, San Leandro, Richmond, El Cerrito and their neighbours — often offer multi-unit buildings at a lower price per door with rents supported by BART, hospitals, universities and the same regional job market. You are trading a longer commute and active landlording for diversification across units and a tenant base that is not tied to one employer. Whether that trade pays depends entirely on the numbers, the building and the local rules — including how Section 8 actually works.","邏輯是套利，不是魔法。南灣價格反映鄰近科技園區的價值；東灣部分地區 — Oakland、Hayward、San Leandro、Richmond、El Cerrito 及鄰近城市 — 的 multi-unit 建築每戶價格往往較低，租金受 BART、醫院、大學與同一區域就業市場支持。您以較長通勤與主動管理物業，換取多單位分散風險與不依賴單一僱主的租客基礎。這交易是否划算，完全取決於數字、建築與地方規則 — 包括 Section 8 實際如何運作。"]],
sections:[
{h:["Why the East Bay multi-unit can be the smarter first investment","為何東灣 multi-unit 可以是更明智的第一項投資"],
p:[["Entry price and rent per dollar are the headline. A duplex or fourplex spreads the land cost across several rents, so gross rent relative to price is often stronger than a South Bay single-family rental, and one vacancy does not zero the income. Owner-occupying one unit of a two-to-four-unit property can also unlock residential loan terms — lower down payment than a pure investment purchase — while the other units help carry the mortgage, subject to lender rules on rental income and reserves.","入場價與每元租金是重點。Duplex 或 fourplex 把土地成本分散到多份租金，所以租金相對價格往往比南灣獨立屋出租更強，一個空置亦不會令收入歸零。自住二至四戶物業其中一戶，亦可取得住宅貸款條款 — 首期低於純投資購買 — 其他單位幫助承擔按揭，但受貸款機構對租金收入與儲備的規則限制。"],
["Commute and demand complete the case. BART lines, I-880 and the Dumbarton and San Mateo bridges connect much of the East Bay to Peninsula and South Bay jobs, and tenants rent near transit, hospitals, colleges and downtowns for their own reasons — your tenant pool is not only tech workers. Appreciation is possible where transit and job access improve, but it is never owed to you: underwrite the purchase on rent and expenses that work today, and treat appreciation as a bonus.","通勤與需求完成論據。BART 線、I-880 與 Dumbarton、San Mateo 大橋連接東灣多處至半島與南灣職位，租客因自己的理由在交通、醫院、學院與市中心附近租屋 — 您的租客群不只是科技工作者。交通與就業通達改善的地方可能增值，但增值從不是欠您的：按今天成立的租金與開支審核購買，把增值當作額外獎賞。"]],
ul:[]},
{h:["The numbers that decide it: cap rate, cash flow and local rent rules","決定成敗的數字：資本化率、現金流與地方租金規則"],
p:[["Work from net operating income: effective rent after vacancy, minus property tax, insurance, maintenance, management, utilities you pay and reserves for big items. Divide by price for the cap rate, then subtract debt service for cash flow. Older East Bay buildings can carry deferred maintenance — roofs, sewer laterals, electrical panels, seismic retrofit — and insurance quotes in fire areas can move the result, so inspections and an insurance quote belong in due diligence, not after closing.","由淨營運收入出發：扣除空置後的有效租金，減地稅、保險、維修、管理、您支付的水電與大項目儲備。除以價格得資本化率，再減債務償還得現金流。較舊的東灣建築可帶延遲維修 — 屋頂、排污管、電箱、抗震加固 — 火災地區保險報價亦可改變結果，所以驗樓與保險報價屬盡職審查，不是成交後的事。"],
["Check the rent rules for the exact city and building before you model increases. Several East Bay cities have local rent control and just-cause eviction ordinances, state law caps increases and requires just cause for many rentals, and existing tenants may be well below market rent with strong protections. A below-market unit is not a quick mark-to-market opportunity; it is a long-term tenancy you are buying. Verify registered rents, exemptions and owner-move-in rules with the city and your attorney.","在模擬加租前，查核確切城市與建築的租金規則。東灣數個城市有地方租金管制與正當理由遷出條例，州法限制加幅並要求許多出租有正當理由，現有租客租金可能遠低於市場並受強力保障。低於市場的單位不是快速追市的機會；您買入的是一段長期租約。向市政府與您的律師核實登記租金、豁免與業主自住規則。"]],
ul:[["Financing differs by occupancy: investment purchases need larger down payments and reserves than owner-occupied two-to-four-unit loans. Confirm both with the lender before offering.","融資按自住與否不同：投資購買需要比自住二至四戶貸款更大的首期與儲備。出價前向貸款機構確認兩者。"],
["Budget management honestly — your time commuting from the South Bay, or a property manager’s fee, is a real expense either way.","誠實預算管理成本 — 您由南灣通勤的時間，或物業管理費，都是真實開支。"]]},
{h:["Section 8 (Housing Choice Vouchers): how it actually works","Section 8（Housing Choice Vouchers）：實際如何運作"],
p:[["The Housing Choice Voucher program is federal money administered locally by a public housing agency (PHA) — the city or county housing authority you will actually deal with. The family finds a unit on the private market; you screen the applicant with the same lawful standards you apply to everyone; the PHA then approves the tenancy only if the unit passes inspection, the rent is reasonable compared with similar unassisted units, and the lease includes HUD’s tenancy addendum. You sign a lease with the tenant and a separate Housing Assistance Payments (HAP) contract with the PHA.","Housing Choice Voucher 計劃是聯邦資金，由地方公共房屋機構（PHA）管理 — 即您實際打交道的市或縣房屋局。家庭在私人市場找單位；您以適用於所有人的相同合法標準篩選申請人；PHA 只在單位通過檢查、租金與類似無補助單位相比合理、租約包括 HUD 租約附錄時，才批准租約。您與租客簽租約，並與 PHA 簽分開的 Housing Assistance Payments（HAP）合約。"],
["Payment is split. The family generally pays about 30% of its adjusted income toward rent and utilities, and the PHA pays the rest directly to you, up to its payment standard — set by the PHA generally between 90% and 110% of HUD’s Fair Market Rent for the unit size and area. Rent above the payment standard means the family pays more, and at initial lease-up the family share generally cannot exceed 40% of adjusted income. Rent increases need PHA approval and must stay reasonable against comparable units; you cannot charge the family side payments beyond the approved rent.","付款是分開的。家庭一般支付調整後收入約 30% 作租金與水電，PHA 直接向您支付餘額，上限為其付款標準 — 由 PHA 設定，一般為 HUD 就單位大小與地區公布的公平市場租金的 90% 至 110%。租金高於付款標準意味家庭支付更多，首次入住時家庭份額一般不能超過調整後收入的 40%。加租需要 PHA 批准，並須與可比單位相比保持合理；您不能向家庭收取批准租金以外的額外款項。"]],
ul:[]},
{h:["Benefits and risks for the owner, stated plainly","對業主的好處與風險，直截了當"],
p:[["The benefits are real. The PHA portion arrives directly and reliably, voucher demand widens your applicant pool in a soft market, and families who have waited for a voucher often value stability — longer tenancies mean fewer turnovers, though no tenancy length is guaranteed. Regular inspections, handled well, also force the maintenance discipline that protects an older building’s value.","好處是真實的。PHA 部分直接可靠地到帳，房屋券需求在疲弱市場擴大您的申請人群，等待房屋券的家庭往往重視穩定 — 較長租期意味較少周轉，雖然沒有租期保證。定期檢查處理得好，亦迫使維修紀律，保護較舊建築價值。"],
["The risks are equally real. Lease-up takes longer: request for tenancy approval, inspection scheduling, repairs and re-inspection all happen before HAP payments start, and that vacancy is yours. If the unit later fails inspection and defects are not corrected, the PHA can abate — withhold — its payments. The tenant’s share carries ordinary collection risk, damage beyond the security deposit is recovered the ordinary way, and California deposit limits restrict how much cushion you can collect upfront. Paperwork, rent-reasonableness caps and approval for increases reduce your flexibility compared with a market tenancy. Price those frictions into the deal instead of discovering them.","風險同樣真實。入住需時更長：租約批准申請、檢查安排、維修與再檢查都在 HAP 付款開始前發生，該空置期由您承擔。如單位其後檢查不合格而缺陷未修正，PHA 可暫停其付款。租客份額帶一般收款風險，超出按金的損壞以一般方式追討，加州按金上限限制您可預先收取的緩衝。文件、租金合理性上限與加租批准，令您的靈活性低於市場租約。把這些摩擦計入交易價格，而不是事後才發現。"]],
ul:[]},
{h:["Inspections and programme rules you must meet","您必須符合的檢查與計劃規則"],
p:[["No inspection pass, no payments. Voucher units are inspected before assistance begins and periodically after, against federal housing-quality standards — currently Housing Quality Standards, with HUD’s NSPIRE-V standards required for voucher programs by 1 February 2027, and smoke and carbon-monoxide alarm requirements already in force. Expect scrutiny of heating, plumbing, electrical safety, windows, lead-based paint in pre-1978 homes with young children, and basic habitability. Correct defects promptly: abatement and eventual HAP contract termination are the sanctions, and the family may have to move.","檢查不合格，沒有付款。房屋券單位在補助開始前及之後定期檢查，按聯邦房屋質素標準 — 目前為 Housing Quality Standards，HUD 的 NSPIRE-V 標準須於 2027 年 2 月 1 日前在房屋券計劃實施，煙霧與一氧化碳警報要求已經生效。預期審查暖氣、水管、電氣安全、窗戶、1978 年前房屋有幼兒時的含鉛油漆，以及基本宜居性。迅速修正缺陷：制裁是暫停付款與最終終止 HAP 合約，家庭可能要搬遷。"],
["Your lease must include the HUD tenancy addendum, which prevails over conflicting lease terms, and eviction must follow California and local just-cause law with required notices to the tenant and the PHA. You may not evict or refuse renewal because the family uses a voucher. Keep the unit, the paperwork and the communication in good order and the programme is manageable; treat inspections as optional and it is not.","您的租約必須包括 HUD 租約附錄，它凌駕衝突的租約條款，遷出必須遵守加州與地方正當理由法律，並向租客與 PHA 發出所需通知。您不能因家庭使用房屋券而遷出或拒絕續約。保持單位、文件與溝通井然有序，計劃是可管理的；把檢查當作可選則不然。"]],
ul:[]},
{h:["California and local source-of-income law: refusal is not an option","加州與地方收入來源法律：拒絕不是選項"],
p:[["Since SB 329 took effect on 1 January 2020, California’s Fair Employment and Housing Act expressly protects source of income, including federal Housing Choice Vouchers and other housing subsidies paid to the landlord on the tenant’s behalf. Refusing to rent, advertising ‘no Section 8’, imposing different terms, or refusing to cooperate with programme requirements because of a voucher is unlawful discrimination — and several Bay Area cities and counties have their own source-of-income ordinances that can add remedies and requirements.","自 SB 329 於 2020 年 1 月 1 日生效，加州《公平就業與房屋法》明確保障收入來源，包括聯邦 Housing Choice Vouchers 及其他代租客支付給業主的房屋補助。因房屋券拒絕出租、廣告寫「不接受 Section 8」、施加不同條款，或拒絕配合計劃要求，都是違法歧視 — 灣區數個城市與縣亦有自己的收入來源條例，可增加救濟與要求。"],
["You may still screen — lawfully and uniformly. Apply the same credit, rental-history and other criteria to every applicant, and where you use an income standard, California law requires it to be based on the portion of rent the tenant pays, not the full contract rent: a ‘three times the rent’ rule applied to the whole rent against a voucher holder is the classic violation. Document criteria in advance, apply them consistently, and get local legal advice before your first listing — fair-housing mistakes are expensive and entirely avoidable.","您仍可篩選 — 合法而一致地。對每位申請人適用相同的信用、租屋紀錄與其他標準，如使用收入標準，加州法律要求按租客支付的租金部分計算，而不是全額合約租金：對房屋券持有人以全額租金套用「租金三倍」規則，是經典違規。預先記錄標準、一致適用，並在首次放盤前取得地方法律意見 — 公平房屋錯誤代價高昂且完全可避免。"]],
ul:[]}],
example:{title:["Worked example — illustrative East Bay duplex at $1,150,000","實例 — 示範東灣 duplex，售價 $1,150,000"],
rows:[[[ "Rent: two units at $2,600 and $2,400 a month","租金：兩個單位每月 $2,600 與 $2,400"],"$5,000/mo"],[["Gross scheduled rent per year","每年預定租金總額"],"$60,000"],[["Less 5% vacancy and collection loss","減 5% 空置與收款損失"],"−$3,000"],[["Less operating expenses: tax, insurance, maintenance, management, owner utilities","減營運開支：地稅、保險、維修、管理、業主水電"],"−$18,000"]],
total:[["Net operating income — a 3.4% cap rate on price, before mortgage payments","淨營運收入 — 按售價計資本化率 3.4%，未計按揭供款"],"$39,000/yr"],
note:["Illustrative figures only, not a quote for any property. Whether cash flow follows depends on down payment, rate and reserves, and whether the rents survive local rent rules and, for a voucher tenancy, PHA rent-reasonableness. Run your own price, rent and expenses in the calculator below.","數字只作示範，不是任何物業的報價。是否有現金流取決於首期、利率與儲備，以及租金能否通過地方租金規則與（如屬房屋券租約）PHA 租金合理性審查。用下方計算機代入您的價格、租金與開支。"]},
calc:"multiunit",
steps:[[[ "Underwrite the building, not the story","審核建築，不是故事"],["Rent roll, leases, registered rents, expenses, insurance quote, inspection and seismic/maintenance items.","租金表、租約、登記租金、開支、保險報價、驗樓與抗震／維修項目。"]],
[["Confirm financing and reserves","確認融資與儲備"],["Owner-occupied vs investment terms, rental-income treatment, down payment and reserve months.","自住與投資條款、租金收入處理、首期與儲備月數。"]],
[["Check city rent and eviction rules","查核城市租金與遷出規則"],["Local rent control, just cause, registration, exemptions and source-of-income ordinance for the exact address.","確切地址的地方租金管制、正當理由、登記、豁免與收入來源條例。"]],
[["Set lawful screening criteria in writing","以書面訂立合法篩選標準"],["Same criteria for all applicants; income standard based on the tenant’s portion where a subsidy applies.","所有申請人同一標準；有補助時收入標準按租客部分計算。"]],
[["Prepare for voucher lease-up","準備房屋券入住程序"],["PHA contact, payment standards, inspection readiness, HAP contract and tenancy addendum in the lease.","PHA 聯絡、付款標準、檢查準備、HAP 合約與租約附錄。"]]],
mistakes:[[[ "⚠ Advertising or screening out voucher holders","⚠ 廣告或篩選排除房屋券持有人"],["‘No Section 8’ and voucher-based refusals violate California source-of-income law. Screen uniformly on lawful criteria instead.","「不接受 Section 8」與基於房屋券的拒絕違反加州收入來源法律。改以合法標準一致篩選。"]],
[["⚠ Applying ‘3× rent’ to the full contract rent","⚠ 以全額合約租金套用「租金 3 倍」"],["Where a subsidy applies, the income standard must be based on the tenant’s portion of the rent.","有補助時，收入標準必須按租客支付的租金部分計算。"]],
[["⚠ Assuming below-market rents can be raised to market","⚠ 以為低於市場租金可加至市場水平"],["Local rent control, just-cause rules and PHA rent-reasonableness can all cap increases. Verify before you buy.","地方租金管制、正當理由規則與 PHA 租金合理性都可限制加幅。買入前核實。"]],
[["⚠ Ignoring inspection timing and abatement risk","⚠ 忽略檢查時間與暫停付款風險"],["No pass, no HAP payments; uncorrected defects can abate payments. Keep the unit inspection-ready year-round.","不合格，沒有 HAP 付款；未修正缺陷可暫停付款。全年保持單位可通過檢查。"]]],
faq:[[[ "Can I refuse Section 8 tenants in California?","在加州我可以拒絕 Section 8 租客嗎？"],["No. Source of income, including Housing Choice Vouchers, is protected under the Fair Employment and Housing Act since SB 329 in 2020, and local ordinances may add protection. You may screen on lawful, uniform criteria.","不可以。收入來源（包括 Housing Choice Vouchers）自 2020 年 SB 329 起受《公平就業與房屋法》保障，地方條例可增加保障。您可按合法、一致的標準篩選。"]],
[["Who pays the rent, and how much?","誰付租金，付多少？"],["The family generally pays about 30% of adjusted income toward rent and utilities; the PHA pays the rest directly to you under the HAP contract, up to its payment standard, and the rent must be reasonable against comparable units.","家庭一般支付調整後收入約 30% 作租金與水電；PHA 按 HAP 合約直接向您支付餘額，上限為其付款標準，租金須與可比單位相比合理。"]],
[["What happens if the unit fails inspection?","單位檢查不合格怎麼辦？"],["You correct the defects and the PHA re-inspects. Assistance does not start until the unit passes, and uncorrected defects during a tenancy can lead to abated HAP payments and eventual contract termination.","您修正缺陷，PHA 再檢查。單位合格前補助不開始，租期內未修正缺陷可導致 HAP 付款暫停與最終終止合約。"]],
[["Is an East Bay multi-unit always better than a South Bay rental?","東灣 multi-unit 永遠比南灣出租物業好嗎？"],["No. It often offers a lower price per door and stronger rent relative to price, but older buildings, local rent rules, insurance, management distance and financing terms can erase the advantage. Underwrite the specific building.","不是。它往往每戶價格較低、租金相對價格較強，但較舊建築、地方租金規則、保險、管理距離與融資條款可抵銷優勢。審核具體建築。"]]],
checklist:[["Rent roll, leases and registered rents verified with the city","向市政府核實租金表、租約與登記租金"],["Insurance quote, inspection and deferred-maintenance budget in hand","取得保險報價、驗樓與延遲維修預算"],["Financing terms and reserves confirmed for occupancy type","按自住類型確認融資條款與儲備"],["Lawful, uniform screening criteria written before listing","放盤前以書面訂立合法、一致的篩選標準"],["PHA payment standards, inspection readiness and HAP process understood","理解 PHA 付款標準、檢查準備與 HAP 程序"]],
sources:[["HUD — Housing Choice Voucher programme resources","https://www.hud.gov/helping-americans/public-indian-housing-sac/library"],["HUD Notice PIH 2026-18 — NSPIRE implementation for voucher programs","https://www.hud.gov/sites/dfiles/PIH/documents/PIH-2026-18.pdf"],["California Civil Rights Department — Fair Housing and Source of Income FAQ","https://calcivilrights.ca.gov/wp-content/uploads/sites/32/2020/02/SourceofIncomeFAQ_ENG.pdf"],["California SB 329 — Source of income discrimination in housing","https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=201920200SB329&eType=EmailBlastContent&eId=81572a67-51e0-44f1-9171-0dc5937dd8fc"]],
ask:["investment","Hi Vicki, I work in the South Bay and am considering an East Bay multi-unit investment. Can we underwrite a property and go through the Section 8 and local rent rules?","Vicki 您好，我在南灣工作，考慮東灣 multi-unit 投資。可以一起審核一間物業，並講解 Section 8 與地方租金規則嗎？"]},
{slug:"mortgage-rates-rise-and-fall-buy-now-or-wait",cat:["Mortgage Rates · Buyers & Sellers","按揭利率 · 買家與賣家"],read:["12 min read","閱讀約 12 分鐘"],
title:["When Mortgage Rates Rise or Fall: What It Means for Buying and Selling — and Why Some Buyers Still Buy When Rates Are High","加息與減息對買賣房屋的影響 — 為何高息時仍有買家入場"],
deck:["Higher rates shrink what buyers can borrow, cool bidding and lock many sellers into their cheap old loans. Lower rates restore buying power — and often bring the competition and higher prices back with it. So why do some buyers deliberately buy while rates are high? Cash buyers who do not borrow at all, buyers who would rather negotiate price and terms today than compete tomorrow, and California buyers locking in a lower property-tax base under Proposition 13 — planning to refinance if rates fall. This guide explains each mechanism, with the numbers and the risks stated plainly.","利率上升，買家可借金額縮小、競價降溫，許多賣家被舊有低息貸款「鎖住」不願搬。利率下跌，購買力恢復 — 競爭與較高樓價往往亦隨之回來。那麼為何有些買家偏偏在高息時入場？因為有些是全現金買家，根本不借錢；有些寧願今天談價格與條款，也不願明天與人競價；亦有加州買家看準 Proposition 13 下較低的地稅基數 — 計劃日後利率下跌時再融資（refinance）。本指南逐一講解這些機制，數字與風險都直截了當。"],
facts:[["Fed rate ≠ mortgage rate",["The Fed sets an overnight bank rate; mortgage rates follow long-term bond markets","聯儲局定的是銀行隔夜利率；按揭利率跟隨長期債券市場"]],["≈ $789/mo",["Payment saving per 1-point rate drop on a $1.2M loan (7% → 6%)","$1.2M 貸款利率每跌 1 個百分點的月供節省（7% → 6%）"]],["2% a year",["Proposition 13 cap on assessed-value growth after you buy","買入後 Proposition 13 對應課稅值增幅的上限"]],["Cash",["All-cash buyers are not directly affected by mortgage rates","全現金買家不受按揭利率直接影響"]]],
intro:[["Interest rates move home prices mainly through one channel: the monthly payment. Most buyers shop by payment, not by price, so when rates rise the same income supports a smaller loan, and when rates fall it supports a larger one. Everything else — bidding wars, seller concessions, how long homes sit, whether owners dare to move — follows from that. But the payment is not the whole cost of owning: in California the purchase price also sets your property-tax base, potentially for decades, and a mortgage rate, unlike a price, can be changed later by refinancing. That asymmetry is why high-rate markets still have willing buyers.","利率主要透過一個渠道影響樓價：每月供款。大多數買家按月供而非樓價購物，所以利率上升時，同一收入可支持的貸款變小；利率下跌時，可支持的貸款變大。其他一切 — 競價戰、賣家讓步、房屋滯銷時間、業主敢不敢搬 — 都由此而來。但月供不是持有房屋的全部成本：在加州，買入價同時定下您的地稅基數，可能維持數十年；而按揭利率不像樓價，日後可透過再融資改變。正是這種不對稱，令高息市場仍有願意入場的買家。"]],
sections:[
{h:["First, which rate? The Fed does not set your mortgage rate","先分清：聯儲局並不定您的按揭利率"],
p:[["When headlines say the Federal Reserve raised or cut rates, they mean its target for the federal funds rate — an overnight rate banks charge each other. The Fed uses it to influence inflation and employment, and changes ripple through the economy, but no lender quotes your 30-year mortgage off it directly. Fixed mortgage rates follow long-term bond markets, especially the 10-year Treasury yield and mortgage-backed securities, plus a spread for credit, servicing and lender margin.","新聞說聯儲局加息或減息，指的是聯邦基金利率目標 — 銀行之間隔夜借貸的利率。聯儲局用它影響通脹與就業，變動會波及整個經濟，但沒有貸款機構直接按它報出您的 30 年按揭利率。定息按揭利率跟隨長期債券市場，尤其 10 年期美國國債孳息與按揭抵押證券，再加上信貸、服務與貸款機構利潤的息差。"],
["Two practical consequences. Bond markets trade on expectations, so mortgage rates often move before a Fed decision and may barely react if the decision was expected — a Fed cut does not guarantee mortgage rates fall that week, and mortgage rates can rise after a cut if investors fear inflation. And your personal rate also depends on credit score, down payment, loan type, property type and discount points, which is why comparing lenders on the same day matters as much as timing the Fed.","兩個實際後果。債券市場按預期交易，所以按揭利率往往在聯儲局決定前已變動，如決定符合預期，之後可能幾乎無反應 — 聯儲局減息不保證按揭利率該週下跌，如投資者擔心通脹，按揭利率甚至可在減息後上升。而您的個人利率亦取決於信用分數、首期、貸款類型、物業類型與 discount points，所以同日比較多間貸款機構，與揣測聯儲局時機同樣重要。"]],
ul:[]},
{h:["When rates rise: smaller loans, cooler bidding, locked-in sellers","加息時：貸款變小、競價降溫、賣家被鎖住"],
p:[["The arithmetic is unforgiving. On a $1,200,000 loan, principal and interest at 7% is about $7,984 a month; at 5.5% it is about $6,813. Turned around, a buyer who can carry $7,984 a month can borrow roughly $1,410,000 at 5.5% but only $1,200,000 at 7% — about $210,000 of buying power gone, before property tax, insurance and HOA dues are even added. Debt-to-income limits bite at the same time, so some buyers are not just discouraged, they no longer qualify for the home they wanted.","計算毫不留情。$1,200,000 貸款，本金與利息在 7% 時每月約 $7,984；在 5.5% 時約 $6,813。反過來說，能承擔每月 $7,984 的買家，在 5.5% 可借約 $1,410,000，在 7% 只能借 $1,200,000 — 購買力少了約 $210,000，這還未計地稅、保險與 HOA 費。債務收入比率上限同時收緊，所以有些買家不只是卻步，而是根本不再符合心儀房屋的貸款資格。"],
["Demand cools, homes take longer to sell, bidding wars thin out, and contingencies, repairs and seller concessions — including buydowns — come back to the negotiating table. But prices do not automatically collapse, especially where supply is short: owners holding 3% mortgages face a painful jump in payment if they move, so many simply stay put. This lock-in effect shrinks inventory at the same time as demand falls, which props up prices even as sales volume drops. Sellers who must move — job, divorce, death, relocation — meet a smaller, pickier buyer pool and should price for the payment buyers can carry today, not the price a neighbour got at 3% rates.","需求降溫、成交需時更長、競價戰減少，contingency、維修與賣家讓步（包括 buydown）重返談判桌。但樓價不會自動崩跌，尤其供應短缺的地方：持有 3% 按揭的業主如搬屋，月供會痛苦地跳升，所以許多人乾脆不動。這種「鎖定效應」在需求下跌的同時縮小庫存，即使成交量下跌亦支撐樓價。必須搬的賣家 — 工作、離婚、身故、遷居 — 面對較小、較挑剔的買家群，應按買家今天能承擔的月供定價，而不是鄰居在 3% 利率時代取得的價格。"]],
ul:[["Buyers gain time and terms: inspections, appraisal contingencies and concessions are easier to keep when there are fewer competing offers.","買家贏得時間與條款：競爭出價較少時，驗樓、估價 contingency 與讓步較易保留。"],
["Cash and large-down-payment buyers gain relative strength, because the rate rise does not shrink their budget.","現金與大首期買家相對變強，因為加息不縮小他們的預算。"]]},
{h:["When rates fall: buying power returns — and so does competition","減息時：購買力回來 — 競爭亦回來"],
p:[["A rate fall works in reverse. Each point lower cuts the payment on that $1,200,000 loan by roughly $750–$800 a month, or lets the same payment support a materially larger loan. Buyers who were priced out re-enter, owners who were locked in can finally move, refinancing surges, and sales volume usually recovers before prices do.","減息的作用相反。利率每跌一個百分點，該 $1,200,000 貸款月供減少約 $750–$800，或同一月供可支持大得多的貸款。被價格拒諸門外的買家重返市場，被鎖住的業主終於可以搬，再融資激增，成交量通常比樓價先恢復。"],
["The catch for waiting buyers: the benefit of lower rates is partly capitalised into higher prices. If every buyer’s payment budget suddenly stretches further and the number of homes for sale has not grown, sellers capture much of the rate saving through higher prices and renewed bidding — and the buyer then pays a higher price, a larger down payment and a higher property-tax base, in exchange for the lower rate. Waiting for lower rates is therefore not a one-way win; it trades today’s negotiable market for tomorrow’s competitive one, at an unknown price.","等候買家的陷阱：減息的好處會部分資本化為更高樓價。如每位買家的月供預算突然伸展得更遠，而待售房屋數量沒有增加，賣家會透過更高價格與重燃的競價，取得大部分利率節省 — 買家則以更高價格、更大首期與更高地稅基數，換取較低利率。所以等減息不是單向勝利；它是以今天可談判的市場，換明天競爭激烈的市場，而價格未知。"]],
ul:[]},
{h:["Why buyers still buy when rates are high","為何高息時仍有買家入場"],
p:[["Some purchases cannot wait for the bond market: a job move, a growing family, a divorce, a lease ending, a school deadline. For these buyers the question is not whether rates are high but whether the payment fits the budget with reserves to spare, and whether they will stay long enough for the purchase to make sense. High-rate markets often reward them with choice, time to inspect, and sellers willing to negotiate price, repairs or a buydown — things a frenzied low-rate market does not offer.","有些購買不能等債券市場：工作調動、家庭添丁、離婚、租約到期、入學期限。對這些買家，問題不是利率高不高，而是月供是否符合預算並留有儲備，以及他們會否住得夠久令購買合理。高息市場往往回報他們選擇、驗樓時間，以及願意談價格、維修或 buydown 的賣家 — 這些是瘋狂的低息市場不提供的。"],
["All-cash buyers are the clearest case. Downsizers selling a long-held home, equity-rich relocators, families pooling resources and investors often buy without a mortgage at all, so the rate cycle does not set their payment — there is none. Cash also buys certainty for the seller: no lender appraisal, no financing contingency, faster closing, which can win a home or a price concession against financed offers. Cash is not free, though: the honest comparison is the return that money could earn elsewhere and the liquidity given up, and some cash buyers later take a loan or home-equity line once rates suit them.","全現金買家是最清楚的例子。出售長持房屋的縮小居所者、權益豐厚的遷居者、合資的家庭與投資者，往往完全不用按揭買樓，所以利率周期不定他們的月供 — 根本沒有月供。現金亦為賣家帶來確定性：無貸款機構估價、無融資 contingency、成交更快，可在與融資出價競爭時贏得房屋或價格讓步。不過現金不是免費的：誠實的比較是那筆錢在別處可賺的回報與放棄的流動性，有些現金買家日後待利率合適時才貸款或開 home-equity 信貸額。"],
["Others buy the price, not the rate. The saying is that you marry the house and date the rate: the price, the down payment and the tax base are set on the day you buy, while the rate can be renegotiated later through refinancing if rates fall. A buyer who negotiates a softer price today, carries the higher payment comfortably for a year or two, and refinances when rates drop can end up ahead of the buyer who waited, then competed for the same home at a higher price. The strategy is legitimate — provided it is underwritten on today’s payment, not on the hoped-for one, as the last section explains.","另一些人買的是價格，不是利率。俗語說「與房屋結婚、與利率拍拖」：價格、首期與地稅基數在買入當天定下，利率則可在日後下跌時透過再融資重新談判。今天談得較軟價格、舒適承擔較高月供一兩年、利率下跌時再融資的買家，最終可勝過等候後以更高價格競爭同一房屋的買家。這策略合理 — 前提是按今天的月供審核，而不是按希望中的月供，正如最後一節所述。"]],
ul:[]},
{h:["The California property-tax argument: a lower price locks a lower base","加州地稅論據：較低價格鎖定較低稅基"],
p:[["Under Proposition 13, California property tax is acquisition-based. When you buy, the assessor generally sets the base year value at the purchase price; after that the factored base year value can rise by no more than 2% a year until you sell or build new construction, however fast market prices climb. The tax itself is 1% of assessed value plus voter-approved bonds and local levies, so the effective rate in much of the Bay Area is roughly 1.1%–1.3% of the assessed value.","在 Proposition 13 下，加州地稅以取得價值為基礎。買入時，Assessor 一般按買入價定下 base year value（基年價值）；之後 factored base year value（調整後基年價值）每年最多上升 2%，直至您出售或新建工程，無論市價升得多快。稅款本身是應課稅值的 1% 加選民批准的債券與地方徵費，所以灣區多處實際稅率約為應課稅值的 1.1%–1.3%。"],
["That makes the purchase price a decades-long tax decision. Buy at $1,500,000 and, at an illustrative 1.25% effective rate, first-year tax is about $18,750. Wait, and if the same home later costs 10% more — $1,650,000 — first-year tax is about $20,625, roughly $1,875 a year more, and because both bases then grow at up to 2% a year, that gap persists and widens for as long as you own: about $20,500 extra over ten years in this illustration, on top of the larger down payment and loan. This is the sense in which buying at a softer price now can mean materially lower property tax for years, even while the mortgage rate is temporarily high.","這令買入價成為數十年的稅務決定。以 $1,500,000 買入，按示範實際稅率 1.25%，第一年地稅約 $18,750。等候後，如同一房屋日後貴 10% — $1,650,000 — 第一年地稅約 $20,625，每年多約 $1,875，而由於兩個稅基之後每年最多升 2%，這差距在您持有期間持續並擴大：在此示範中十年多付約 $20,500，還未計更大首期與貸款。這就是「現在以較軟價格買入，即使按揭利率暫時高企，地稅多年來可低得多」的含意。"],
["Keep the argument honest. The saving exists only if the price you pay now really is lower than the price you would pay later — nobody knows that in advance, and overpaying today to save 1.25% of the difference each year is poor maths. Expect a supplemental tax bill after purchase as the assessment resets to your price, remember new construction is reassessed, and if market value later falls below your factored base, Proposition 8 allows a temporary decline-in-value reduction — ask the county assessor.","保持論據誠實。節省只在您現在付的價格確實低於日後會付的價格時才存在 — 無人能預先知道，而今天多付錢去每年節省差額的 1.25%，是差勁的計算。預期買入後應課稅值重置為您的價格時會收到 supplemental（補充）稅單，記住新建工程會重新估稅，如市價日後跌至調整後基年價值以下，Proposition 8 容許暫時下調應課稅值 — 向縣 Assessor 查詢。"]],
ul:[]},
{h:["“Endure high rates for a year or two, then refinance” — done safely","「捱一兩年高息，之後再融資」— 安全地做"],
p:[["Refinancing replaces your mortgage with a new one, ideally at a lower rate. It is an option, not a promise: rates may not fall on your timetable, and you must qualify again on income, credit, debts and the home’s appraised value at that future date. A job loss, a credit slip or a price fall can close the refinance window exactly when you wanted it. So the purchase must work at today’s rate, with the full payment — tax, insurance, HOA included — fitting the budget and cash reserves left after closing. If it only works assuming a refinance in year two, it does not work.","再融資以新按揭取代舊按揭，理想是利率較低。它是一個選擇，不是承諾：利率未必按您的時間表下跌，而您須在未來該日期按收入、信用、債務與房屋估價重新符合資格。失業、信用下滑或樓價下跌，可在您最想要時關閉再融資窗口。所以購買必須在今天的利率下成立，完整月供 — 包括地稅、保險、HOA — 符合預算，成交後仍有現金儲備。如只在假設第二年再融資下成立，它並不成立。"],
["When rates do fall, price the refinance like any purchase. It carries closing costs — lender fees, appraisal, title and recording — so break-even is costs divided by monthly saving: saving $1,170 a month repays $11,700 of costs in ten months, but only if you keep the new loan that long. Watch the term reset too: refinancing into a fresh 30-year loan lowers the payment partly by stretching the debt, which can raise total interest even at a lower rate; a 20- or 15-year term may fit the original payoff date better. Lender credits can cover costs in exchange for a slightly higher rate, sensible if you may refinance or move again. Meanwhile, protect the option: keep credit clean, avoid new debts, keep reserves, and ask lenders about buydowns or an adjustable-rate loan only with eyes open about the payment when the fixed period ends.","利率確實下跌時，像任何購買一樣為再融資計價。它有成交費用 — 貸款機構費、估價、業權與登記 — 所以回本期是費用除以每月節省：每月節省 $1,170，十個月償還 $11,700 費用，但前提是您持有新貸款那麼久。亦留意年期重置：再融資至全新 30 年貸款，月供下降部分源於拉長債務，即使利率較低，總利息亦可上升；20 或 15 年期可能更配合原有還清日期。Lender credits 可覆蓋費用，換取略高利率，如您可能再次再融資或搬遷則合理。同時保護這選擇：保持信用良好、避免新債務、保留儲備，向貸款機構查詢 buydown 或浮息貸款時，清楚知道定息期結束後的月供。"]],
ul:[["Buy-now test: payment affordable today, reserves intact, stay of several years likely, price negotiated — refinance is upside, not rescue.","現在買的測試：今天月供負擔得起、儲備完整、預計住數年、價格已談判 — 再融資是額外好處，不是救援。"],
["Wait test: payment only works if rates fall, reserves would be emptied, or a move within a few years is likely — waiting or renting is the safer course.","等候的測試：月供只在利率下跌時成立、儲備會被掏空，或數年內可能搬遷 — 等候或租屋是較安全的路。"]]}],
example:{title:["Worked example — $1,500,000 purchase, 20% down, buy now vs wait","實例 — $1,500,000 買入、20% 首期，現在買與等候比較"],
rows:[[["Loan amount after 20% down ($300,000)","20% 首期（$300,000）後的貸款額"],"$1,200,000"],[["Principal & interest at 7% (30-year fixed)","7% 本金與利息（30 年定息）"],"$7,984/mo"],[["Principal & interest if refinanced later at 5.5%","日後以 5.5% 再融資的本金與利息"],"$6,813/mo"],[["First-year property tax at an illustrative 1.25% of $1,500,000","按 $1,500,000 的示範 1.25% 計第一年地稅"],"$18,750/yr"],[["First-year tax if bought later at $1,650,000 (10% higher)","如日後以 $1,650,000（高 10%）買入的第一年地稅"],"$20,625/yr"]],
total:[["Illustrative monthly saving after refinancing 7% → 5.5%","7% → 5.5% 再融資後的示範每月節省"],"$1,170/mo"],
note:["Illustration only, not a forecast: rates may not fall to 5.5%, prices may not rise 10%, and refinancing costs, qualification and appraisal at that time all matter. Property tax excludes the exact bonds and levies for an address, and taxes, insurance and HOA dues sit on top of principal and interest. Try your own price and rates in the calculator below.","只作示範，不是預測：利率未必跌至 5.5%，樓價未必升 10%，再融資費用、當時資格與估價都重要。地稅未計某地址確切的債券與徵費，地稅、保險與 HOA 費在本金與利息以外另計。用下方計算機代入您的價格與利率。"]},
calc:"rates",
steps:[[["Budget on today’s full payment","按今天的完整月供做預算"],["Principal, interest, tax, insurance and HOA — affordable without assuming any refinance.","本金、利息、地稅、保險與 HOA — 不假設任何再融資亦負擔得起。"]],
[["Negotiate price and terms while competition is thin","競爭少時談價格與條款"],["Price, repairs, credits or a buydown; keep inspection and appraisal protections.","價格、維修、抵扣或 buydown；保留驗樓與估價保障。"]],
[["Keep reserves and credit intact after closing","成交後保持儲備與信用完整"],["They are what keep a future refinance available to you.","它們是令未來再融資對您保持開放的關鍵。"]],
[["Monitor rates against a break-even target","按回本目標監察利率"],["Decide in advance what saving, after refinance costs, would justify acting.","預先決定扣除再融資費用後，多少節省才值得行動。"]],
[["Refinance on numbers, not headlines","按數字再融資，不是按新聞標題"],["Compare Loan Estimates, total cost over your horizon, and term — not rate alone.","比較 Loan Estimate、您的時間 horizon 內總成本與年期 — 不只看利率。"]]],
mistakes:[[["⚠ Assuming a Fed cut means mortgage rates fall","⚠ 以為聯儲局減息即按揭利率下跌"],["Mortgage rates follow long-term bond markets and expectations. Watch actual lender quotes, not the Fed headline.","按揭利率跟隨長期債券市場與預期。留意貸款機構實際報價，不是聯儲局標題。"]],
[["⚠ Buying a payment you can only afford after refinancing","⚠ 買入只在再融資後才負擔得起的月供"],["Rates, income, credit and value can all move against you. The loan must work at today’s rate.","利率、收入、信用與價值都可對您不利。貸款必須在今天的利率下成立。"]],
[["⚠ Waiting for low rates and ignoring the price","⚠ 等低利率而忽略價格"],["Lower rates can be capitalised into higher prices, a bigger down payment and a higher tax base.","較低利率可資本化為更高價格、更大首期與更高地稅基數。"]],
[["⚠ Overpaying today to “save” property tax","⚠ 今天多付錢去「節省」地稅"],["The tax saving is roughly 1.25% of the price difference a year. It never justifies overpaying for the home itself.","地稅節省約為價格差額每年 1.25%。它永遠不合理化為房屋本身多付錢。"]]],
faq:[[["If rates are high, why is anyone buying?","利率高，為何仍有人買？"],["Life timing, less competition and negotiable terms, all-cash purchases that ignore mortgage rates, and California buyers locking a lower Proposition 13 tax base at a softer price while planning to refinance if rates fall.","人生時機、競爭較少與可談判條款、忽略按揭利率的全現金購買，以及加州買家在較軟價格鎖定較低 Proposition 13 稅基，計劃利率下跌時再融資。"]],
[["Does buying now really lower my property tax?","現在買真的降低我的地稅嗎？"],["Only if the price you pay now is lower than what you would pay later. Your base year value is generally your purchase price and then rises at most 2% a year, so a lower purchase price means lower tax for as long as you own — but that future price is unknown.","只在您現在付的價格低於日後會付的價格時。您的 base year value 一般是買入價，之後每年最多升 2%，所以較低買入價意味持有期間地稅較低 — 但未來價格未知。"]],
[["Can I count on refinancing in one or two years?","我可以指望一兩年後再融資嗎？"],["No. Rates may not fall, and you must re-qualify on income, credit, debts and appraised value, and pay refinance closing costs. Treat refinancing as possible upside; buy only if today’s payment already fits.","不可以。利率未必下跌，您須按收入、信用、債務與估價重新符合資格，並支付再融資成交費用。把再融資當作可能的好處；只在今天月供已符合預算時買。"]],
[["As a seller, should I wait for rates to fall?","作為賣家，我應等利率下跌嗎？"],["Lower rates may bring more buyers and stronger prices, but also more competing listings from other locked-in owners, and the timing is uncertain. If you must move, price for today’s payment; if you can wait comfortably, weigh carrying costs and your own next purchase.","較低利率可帶來更多買家與更強價格，但亦帶來其他被鎖住業主的更多競爭放盤，時機亦不確定。如必須搬，按今天月供定價；如可舒適等候，衡量持有成本與您自己的下一宗購買。"]]],
checklist:[["Full payment affordable at today’s rate, reserves left after closing","今天利率下完整月供負擔得起，成交後留有儲備"],["Price and terms negotiated; inspection/appraisal protections kept","價格與條款已談判；保留驗樓／估價保障"],["Property-tax base understood, including supplemental bill","理解地稅基數，包括 supplemental 稅單"],["Refinance break-even target set; credit and income protected","訂立再融資回本目標；保護信用與收入"],["Stay of several years likely, whether or not rates fall","無論利率下跌與否，預計住數年"]],
sources:[["Federal Reserve — The Fed Explained: Monetary Policy","https://www.federalreserve.gov/aboutthefed/fedexplained/monetary-policy.htm"],["Consumer Financial Protection Bureau — Should I refinance?","https://files.consumerfinance.gov/f/documents/cfpb_should_i_refinance_handout.pdf"],["California Board of Equalization — California Property Tax: An Overview (Publication 29)","https://www.boe.ca.gov/proptaxes/pdf/pub29.pdf?mod=article_inline"]],
ask:["buying","Hi Vicki, I am deciding whether to buy now while rates are high or wait. Can we run the payment, property-tax base and refinance numbers for my situation?","Vicki 您好，我正決定在高息時現在買還是等候。可以按我的情況計算月供、地稅基數與再融資數字嗎？"]}
];
var currentBlog=null;
var currentBlogIndex=false;
var blogView=document.getElementById("blogView");
var blogIndex=document.getElementById("blog");
function blogBySlug(slug){ for(var i=0;i<BLOG_POSTS.length;i++){ if(BLOG_POSTS[i].slug===slug) return BLOG_POSTS[i]; } return null; }
function money(n){ return "$"+Math.round(n).toLocaleString("en-US"); }
function calcHtml(post){
  var L={
   prop19:{title:["Prop 19 calculator","Prop 19 計算機"],hint:["Enter your old base, sale price and replacement price. The result is the new assessed base, before the new address’s tax rate and levies.","輸入舊稅基、售價與替代屋價格。結果為新應課稅基，未計新地址稅率與徵費。"],
     fields:[["calc-a",["Old factored base year value ($)","舊稅基（$）"],"number",300000],["calc-b",["Old home sale price ($)","舊屋售價（$）"],"number",2000000],["calc-c",["Replacement home price ($)","替代屋價格（$）"],"number",2200000]]},
   exchange1031:{title:["1031 deadline calculator","1031 期限計算機"],hint:["Enter the closing date of the property you sold. Deadlines are calendar days; the exchange must also finish by your tax-return due date including extensions, if that is earlier.","輸入已售物業成交日期。期限按曆日計；如報稅期限（包括延期）較早，交換亦須在該期限前完成。"],
     fields:[["calc-a",["Sale closing date","出售成交日期"],"date",""]]},
   buyer:{title:["Cash-to-close calculator","成交現金計算機"],hint:["Estimate down payment plus closing costs. Prepaid insurance, escrow deposits and credits will move the final figure.","估算首期加成交費用。預付保險、escrow 存款與抵扣會改變最終數字。"],
     fields:[["calc-a",["Purchase price ($)","買入價（$）"],"number",1200000],["calc-b",["Down payment (%)","首期（%）"],"number",10],["calc-c",["Closing costs (%)","成交費用（%）"],"number",2.5]]},
   seller:{title:["Net-proceeds calculator","淨收益計算機"],hint:["Estimate what you keep before tax, prorations and credits. Brokerage compensation is negotiable — enter your own cost assumption.","估算未計稅款、按比例項目與抵扣前保留的金額。經紀報酬可以商議 — 輸入您自己的成本假設。"],
     fields:[["calc-a",["Expected sale price ($)","預計售價（$）"],"number",1500000],["calc-b",["Mortgage payoff ($)","按揭還款（$）"],"number",600000],["calc-c",["Assumed selling costs (%)","假設出售成本（%）"],"number",6]]},
   divorce:{title:["Equity and buyout calculator","權益與買斷計算機"],hint:["Illustrative equal division after any separate-property reimbursement claim (Family Code §2640). Your agreement or judgment may treat sale costs, taxes and credits differently.","示範：先償還任何個人財產出資索償（《家庭法》第 2640 條），餘額平分。您的協議或判令對出售成本、稅款與抵扣的處理可能不同。"],
     fields:[["calc-a",["Agreed or appraised home value ($)","協議或估價的房屋價值（$）"],"number",1600000],["calc-b",["Mortgage and liens to pay off ($)","須償還的按揭與留置權（$）"],"number",700000],["calc-c",["Assumed selling costs if sold (%)","如出售的假設成本（%）"],"number",6],["calc-d",["Separate-property reimbursement claim ($)","個人財產出資償還索償（$）"],"number",200000]]},
   inheritance:{title:["Basis step-up calculator","稅基調整計算機"],hint:["Estimate the income-tax basis after a death. This is separate from the Prop 19 property-tax base. An appraisal at the date of death documents the value.","估算身故後的入息稅成本基礎。這與 Prop 19 地稅基數是兩回事。身故日期的估價可證明價值。"],
     fields:[["calc-a",["Original adjusted basis ($)","原有調整後成本基礎（$）"],"number",400000],["calc-b",["Fair market value at death ($)","身故時公平市值（$）"],"number",1600000]]},
   buydown:{title:["Temporary buydown calculator","臨時 buydown 計算機"],hint:["Principal and interest only — taxes, insurance and HOA dues are on top. The subsidy total is the amount deposited at closing to fund the reduced payments.","只計本金與利息 — 地稅、保險與 HOA 費另計。補貼總額是成交時存入以支付減額月供的金額。"],
     fields:[["calc-a",["Loan amount ($)","貸款額（$）"],"number",960000],["calc-b",["Note rate — the full contract rate (%)","Note rate — 合約全利率（%）"],"number",6.5],["calc-c",["Loan term (years)","貸款年期（年）"],"number",30]]},
   wildfire:{title:["FAIR Plan + DIC cost calculator","FAIR Plan + DIC 成本計算機"],hint:["Enter annual premium quotes. The combined FAIR Plan and DIC cost is what belongs in your monthly escrow payment; enter an admitted-market quote only if you actually have one.","輸入每年保費報價。FAIR Plan 與 DIC 合共成本才是計入每月 escrow 供款的數字；一般市場報價只在確實取得時輸入。"],
     fields:[["calc-a",["FAIR Plan premium ($/year)","FAIR Plan 保費（$/年）"],"number",6800],["calc-b",["DIC wrap premium ($/year)","DIC wrap 保費（$/年）"],"number",1900],["calc-c",["Admitted-market quote if available ($/year, 0 if none)","一般市場報價（如有，$/年；沒有填 0）"],"number",4200]]},
   dti:{title:["Debt-to-income (DTI) calculator","債務收入比率（DTI）計算機"],hint:["Use gross monthly income and the full housing payment — principal, interest, taxes, insurance, mortgage insurance and HOA dues — plus all other monthly debt payments.","使用每月稅前總收入與完整房屋供款 — 本金、利息、地稅、保險、按揭保險與 HOA 費 — 加所有其他每月債務供款。"],
     fields:[["calc-a",["Gross monthly income ($)","每月稅前總收入（$）"],"number",15000],["calc-b",["Full monthly housing payment ($)","每月完整房屋供款（$）"],"number",6200],["calc-c",["Other monthly debt payments ($)","其他每月債務供款（$）"],"number",800]]},
   multiunit:{title:["Multi-unit NOI and cap-rate calculator","Multi-unit 淨營運收入與資本化率計算機"],hint:["Operating expenses exclude mortgage payments. Include tax, insurance, maintenance, management, owner-paid utilities and reserves; vacancy covers empty units and collection loss.","營運開支不包括按揭供款。包括地稅、保險、維修、管理、業主支付的水電與儲備；空置涵蓋空單位與收款損失。"],
     fields:[["calc-a",["Purchase price ($)","買入價（$）"],"number",1150000],["calc-b",["Total monthly rent, all units ($)","所有單位每月租金總額（$）"],"number",5000],["calc-c",["Monthly operating expenses ($)","每月營運開支（$）"],"number",1500],["calc-d",["Vacancy and collection loss (%)","空置與收款損失（%）"],"number",5]]},
   rates:{title:["Rate, refinance and property-tax calculator","利率、再融資與地稅計算機"],hint:["Principal and interest on a 30-year fixed loan, plus first-year property tax at an illustrative 1.25% effective rate. Refinancing costs and qualification are not included — divide refinance costs by the monthly saving for break-even.","30 年定息貸款的本金與利息，加按示範實際稅率 1.25% 計的第一年地稅。未包括再融資費用與資格 — 再融資費用除以每月節省即回本期。"],
     fields:[["calc-a",["Purchase price ($)","買入價（$）"],"number",1500000],["calc-b",["Down payment (%)","首期（%）"],"number",20],["calc-c",["Mortgage rate today (%)","今天按揭利率（%）"],"number",7],["calc-d",["Possible refinance rate later (%)","日後可能再融資利率（%）"],"number",5.5]]}
  }[post.calc];
  var fields=L.fields.map(function(f){
    return '<div class="field"><label for="'+f[0]+'">'+esc(t(f[1]))+'</label>'
      +'<input id="'+f[0]+'" type="'+f[2]+'"'+(f[2]==="number"?' inputmode="decimal" min="0" step="any"':'')+' value="'+f[3]+'"></div>';
  }).join("");
  if(post.calc==="prop19"){
    fields+='<div class="field"><label for="calc-d">'+esc(t(["When do you buy the replacement?","何時買入替代屋？"]))+'</label>'
      +'<select id="calc-d"><option value="1">'+esc(t(["Before selling — 100% threshold","賣屋前 — 100% 門檻"]))+'</option>'
      +'<option value="1.05">'+esc(t(["Within year 1 after sale — 105%","賣後第一年內 — 105%"]))+'</option>'
      +'<option value="1.1" selected>'+esc(t(["Within year 2 after sale — 110%","賣後第二年內 — 110%"]))+'</option></select></div>';
  }
  if(post.calc==="inheritance"){
    fields+='<div class="field"><label for="calc-c">'+esc(t(["How was the home held?","房屋以甚麼方式持有？"]))+'</label>'
      +'<select id="calc-c"><option value="full">'+esc(t(["Inherited outright (e.g. from a parent)","直接繼承（例如由父母繼承）"]))+'</option>'
      +'<option value="community">'+esc(t(["Community property — one spouse dies","共同財產 — 一方配偶身故"]))+'</option>'
      +'<option value="joint">'+esc(t(["Joint tenancy between spouses — one dies","配偶聯權共有（joint tenancy）— 一方身故"]))+'</option></select></div>';
  }
  if(post.calc==="buydown"){
    fields+='<div class="field"><label for="calc-d">'+esc(t(["Buydown structure","Buydown 結構"]))+'</label>'
      +'<select id="calc-d"><option value="2-1" selected>'+esc(t(["2-1 — 2 percentage points lower in year 1, 1 point in year 2","2-1 — 第一年低 2 個百分點，第二年低 1 個百分點"]))+'</option>'
      +'<option value="1-0">'+esc(t(["1-0 — 1 percentage point lower in year 1 only","1-0 — 只在第一年低 1 個百分點"]))+'</option>'
      +'<option value="3-2-1">'+esc(t(["3-2-1 — 3, then 2, then 1 percentage point lower","3-2-1 — 依次低 3、2、1 個百分點"]))+'</option></select></div>';
  }
  return '<div class="calc"><h3>'+esc(t(L.title))+'</h3><p class="hint">'+esc(t(L.hint))+'</p>'
    +'<div class="calc-grid">'+fields+'</div><div class="calc-out" id="calcOut" aria-live="polite"></div></div>';
}
function calcRow(label,value){ return '<div class="row"><span>'+esc(label)+'</span><b>'+esc(value)+'</b></div>'; }
function runCalc(post){
  var out=document.getElementById("calcOut"); if(!out) return;
  function val(id){ var el=document.getElementById(id); return el?parseFloat(el.value):NaN; }
  var bad=t(["⚠ Please enter valid numbers to see the estimate.","⚠ 請輸入有效數字以查看估算。"]);
  if(post.calc==="prop19"){
    var base=val("calc-a"),sale=val("calc-b"),repl=val("calc-c"),factor=val("calc-d");
    if(!(base>=0&&sale>0&&repl>0&&factor>0)){ out.textContent=bad; return; }
    var threshold=sale*factor, added=Math.max(0,repl-threshold);
    out.innerHTML=calcRow(t(["Threshold","門檻"]),money(threshold))
      +calcRow(t(["Amount added above threshold","超出門檻加額"]),money(added))
      +calcRow(t(["New assessed base","新應課稅基"]),money(base+added))
      +'<div class="note2">'+esc(t(["Estimate only — the assessor determines full cash values and eligibility.","只供估算 — 市值與資格由 Assessor 決定。"]))+'</div>';
  }else if(post.calc==="exchange1031"){
    var el=document.getElementById("calc-a");
    if(!el||!el.value){ out.textContent=t(["⚠ Please choose the sale closing date.","⚠ 請選擇出售成交日期。"]); return; }
    var p=el.value.split("-"), start=new Date(+p[0],+p[1]-1,+p[2]);
    function plus(days){ var d=new Date(start); d.setDate(d.getDate()+days);
      return d.toLocaleDateString(lang==="en"?"en-US":"zh-Hant",{weekday:"long",year:"numeric",month:"long",day:"numeric"}); }
    out.innerHTML=calcRow(t(["Day 45 — identification deadline","第 45 天 — 識別期限"]),plus(45))
      +calcRow(t(["Day 180 — exchange deadline","第 180 天 — 交換期限"]),plus(180))
      +'<div class="note2">'+esc(t(["Calendar days, including weekends and holidays. If your tax-return due date (with extensions) is earlier than day 180, that earlier date controls.","按曆日計，包括週末與假期。如報稅期限（包括延期）早於第 180 天，以較早日期為準。"]))+'</div>';
  }else if(post.calc==="buyer"){
    var price=val("calc-a"),downPct=val("calc-b"),closePct=val("calc-c");
    if(!(price>0&&downPct>=0&&downPct<=100&&closePct>=0)){ out.textContent=bad; return; }
    var down=price*downPct/100, closing=price*closePct/100;
    out.innerHTML=calcRow(t(["Down payment","首期"]),money(down))
      +calcRow(t(["Closing costs","成交費用"]),money(closing))
      +calcRow(t(["Cash to close (before prepaid items and credits)","成交現金（未計預付項目與抵扣）"]),money(down+closing))
      +calcRow(t(["Loan amount","貸款額"]),money(price-down))
      +(downPct<20?'<div class="note2">'+esc(t(["Down payment under 20% usually means mortgage insurance — include it in the monthly budget.","首期低於 20% 通常要繳按揭保險 — 請計入每月預算。"]))+'</div>':"");
  }else if(post.calc==="seller"){
    var sp=val("calc-a"),payoff=val("calc-b"),costPct=val("calc-c");
    if(!(sp>0&&payoff>=0&&costPct>=0)){ out.textContent=bad; return; }
    var costs=sp*costPct/100;
    out.innerHTML=calcRow(t(["Assumed selling costs","假設出售成本"]),money(costs))
      +calcRow(t(["Estimated net before tax, prorations and credits","未計稅款、按比例項目與抵扣的預計淨收益"]),money(sp-payoff-costs))
      +'<div class="note2">'+esc(t(["Estimate only — ask escrow for a formal seller’s net sheet.","只供估算 — 請 escrow 提供正式賣家淨收益表。"]))+'</div>';
  }else if(post.calc==="divorce"){
    var hv=val("calc-a"),debt=val("calc-b"),sellPct=val("calc-c"),reimb=val("calc-d");
    if(!(hv>0&&debt>=0&&sellPct>=0&&sellPct<=100&&reimb>=0)){ out.textContent=bad; return; }
    var equity=hv-debt, sellCosts=hv*sellPct/100, netSold=equity-sellCosts;
    var reimbPaid=Math.min(reimb,Math.max(0,netSold));
    var restSold=netSold-reimbPaid;
    var reimbBuy=Math.min(reimb,Math.max(0,equity));
    var buyout=(equity-reimbBuy)/2;
    out.innerHTML=calcRow(t(["Equity before selling costs","未計出售成本的權益"]),money(equity))
      +calcRow(t(["Net proceeds if sold, after assumed costs","如出售，扣除假設成本後的淨收益"]),money(netSold))
      +calcRow(t(["If sold — spouse with the reimbursement claim receives","如出售 — 有償還索償的一方得"]),money(reimbPaid+restSold/2))
      +calcRow(t(["If sold — other spouse receives","如出售 — 另一方得"]),money(restSold/2))
      +calcRow(t(["Indicative buyout payment to the departing spouse (before any agreed cost or tax adjustments)","示範買斷金額（付予離開的一方，未計協議的成本或稅務調整）"]),money(buyout))
      +'<div class="note2">'+esc(t(["Estimate only — characterization, tracing, credits and the valuation date can all change the division. Confirm with your family-law attorney.","只供估算 — 財產性質、資金追蹤、抵扣與估值日期都可改變分配。請向您的家庭法律師確認。"]))+'</div>';
  }else if(post.calc==="inheritance"){
    var basis=val("calc-a"),fmv=val("calc-b");
    var modeEl=document.getElementById("calc-c"), mode=modeEl?modeEl.value:"full";
    if(!(basis>=0&&fmv>0)){ out.textContent=bad; return; }
    var newBasis=(mode==="joint")?(basis/2+fmv/2):fmv;
    out.innerHTML=calcRow(t(["Estimated new income-tax basis","估計新入息稅成本基礎"]),money(newBasis))
      +calcRow(t(["Built-in gain removed by the step-up","稅基調整消除的未實現收益"]),money(Math.max(0,newBasis-basis)))
      +calcRow(t(["Gain if then sold at the date-of-death value (before selling costs)","如其後按身故時價值出售的收益（未計出售成本）"]),money(fmv-newBasis))
      +'<div class="note2">'+esc(t(mode==="joint"
        ?["Joint tenancy: generally only the decedent’s half steps up; the survivor’s half keeps its old basis. Community property generally steps up both halves.","聯權共有：一般只有逝者的一半調整稅基；生存配偶的一半保留原有基礎。共同財產一般兩半都調整。"]
        :["Estimate only — depreciation, prior gifts, alternate valuation and the exact title can change the result. Keep the date-of-death appraisal with your tax records.","只供估算 — 折舊、過往贈與、替代估值日期與確切業權方式都可改變結果。請把身故日期估價與稅務紀錄一併保存。"]))+'</div>';
  }else if(post.calc==="buydown"){
    var loan=val("calc-a"),note=val("calc-b"),years=val("calc-c");
    var structEl=document.getElementById("calc-d"), struct=structEl?structEl.value:"2-1";
    var drops=struct.split("-").map(function(x){ return parseFloat(x); }).filter(function(x){ return x>0; });
    if(!(loan>0&&note>0&&years>=5&&years<=40)||note<=Math.max.apply(null,drops)){ out.textContent=bad; return; }
    function pmt(ratePct){
      var r=ratePct/100/12, n=Math.round(years*12);
      return r>0?loan*r/(1-Math.pow(1+r,-n)):loan/n;
    }
    var full=pmt(note), subsidy=0, rows="";
    drops.forEach(function(drop,i){
      var pay=pmt(note-drop); subsidy+=(full-pay)*12;
      rows+=calcRow(t(["Year ","第 "])+(i+1)+t([" payment at "," 年月供（利率 "])+(note-drop).toFixed(2)+"%"+t([" (principal & interest)","，本金與利息）"]),money(pay));
    });
    out.innerHTML=rows
      +calcRow(t(["Full payment at the note rate from year ","由第 "])+(drops.length+1)+t([" (principal & interest)"," 年起按 note rate 的全額月供（本金與利息）"]),money(full))
      +calcRow(t(["Total subsidy deposited at closing","成交時存入的補貼總額"]),money(subsidy))
      +'<div class="note2">'+esc(t(["You must still qualify at the full note-rate payment on most loans, and budget for the step-up when the subsidy ends.","大多數貸款仍須按 note rate 全額月供審批資格，並要預算補貼結束後的月供上升。"]))+'</div>';
  }else if(post.calc==="wildfire"){
    var fair=val("calc-a"),dic=val("calc-b"),adm=val("calc-c");
    if(!(fair>=0&&dic>=0&&adm>=0&&(fair+dic)>0)){ out.textContent=bad; return; }
    var combined=fair+dic;
    out.innerHTML=calcRow(t(["Combined FAIR Plan + DIC premium per year","FAIR Plan + DIC 每年合共保費"]),money(combined))
      +calcRow(t(["Combined cost per month in escrow","每月 escrow 合共成本"]),money(combined/12))
      +(adm>0?calcRow(t(["Difference vs admitted-market quote, per year","與一般市場報價的每年差額"]),money(combined-adm))
             +calcRow(t(["Difference per month","每月差額"]),money((combined-adm)/12)):"")
      +'<div class="note2">'+esc(t(["Compare coverage, limits and deductibles, not premium alone — and confirm the pair satisfies your lender before contingencies expire.","比較保障、保障額與自付額，不只比較保費 — 並在 contingency 到期前確認組合符合貸款機構要求。"]))+'</div>';
  }else if(post.calc==="dti"){
    var inc=val("calc-a"),house=val("calc-b"),other=val("calc-c");
    if(!(inc>0&&house>=0&&other>=0)){ out.textContent=bad; return; }
    var total=house+other;
    function pct(x){ return (x/inc*100).toFixed(1)+"%"; }
    out.innerHTML=calcRow(t(["Housing ratio (housing payment ÷ income)","房屋比率（房屋供款 ÷ 收入）"]),pct(house))
      +calcRow(t(["Total DTI (all debts ÷ income)","總 DTI（所有債務 ÷ 收入）"]),pct(total))
      +calcRow(t(["Maximum total debts at a 45% DTI cap","45% DTI 上限下的最高債務總額"]),money(inc*0.45))
      +calcRow(t(["Maximum total debts at a 50% DTI cap","50% DTI 上限下的最高債務總額"]),money(inc*0.50))
      +calcRow(t(["Headroom at 50% (negative means over the cap)","50% 上限下的餘額（負數代表超限）"]),money(inc*0.50-total))
      +'<div class="note2">'+esc(t(["Caps vary by loan program, underwriting method and lender overlays. A maximum approval is a ceiling, not a budget.","上限按貸款計劃、審批方式與貸款機構 overlay 而異。最高批核是上限，不是預算。"]))+'</div>';
  }else if(post.calc==="multiunit"){
    var muPrice=val("calc-a"),muRent=val("calc-b"),muExp=val("calc-c"),muVac=val("calc-d");
    if(!(muPrice>0&&muRent>=0&&muExp>=0&&muVac>=0&&muVac<=100)){ out.textContent=bad; return; }
    var effRent=muRent*12*(1-muVac/100), noi=effRent-muExp*12;
    out.innerHTML=calcRow(t(["Effective annual rent after vacancy","扣除空置後的有效年租金"]),money(effRent))
      +calcRow(t(["Annual operating expenses","每年營運開支"]),money(muExp*12))
      +calcRow(t(["Net operating income (NOI) per year","每年淨營運收入（NOI）"]),money(noi))
      +calcRow(t(["Cap rate (NOI \u00f7 price)","資本化率（NOI \u00f7 價格）"]),(noi/muPrice*100).toFixed(2)+"%")
      +calcRow(t(["Monthly NOI before mortgage payments","每月 NOI（未計按揭供款）"]),money(noi/12))
      +'<div class="note2">'+esc(t(["Cash flow still depends on down payment, rate and reserves \u2014 and on whether rents survive local rent rules and, for a voucher tenancy, PHA rent-reasonableness.","現金流仍取決於首期、利率與儲備 \u2014 以及租金能否通過地方租金規則與（如屬房屋券租約）PHA 租金合理性審查。"]))+'</div>';
  }else if(post.calc==="rates"){
    var rPrice=val("calc-a"),rDown=val("calc-b"),rNow=val("calc-c"),rLater=val("calc-d");
    if(!(rPrice>0&&rDown>=0&&rDown<100&&rNow>0&&rLater>0)){ out.textContent=bad; return; }
    var rLoan=rPrice*(1-rDown/100);
    function rPmt(ratePct){ var r=ratePct/100/12; return rLoan*r/(1-Math.pow(1+r,-360)); }
    var payNow=rPmt(rNow), payLater=rPmt(rLater);
    out.innerHTML=calcRow(t(["Loan amount","貸款額"]),money(rLoan))
      +calcRow(t(["Principal & interest today","今天本金與利息"]),money(payNow)+t(["/mo","／月"]))
      +calcRow(t(["Principal & interest after refinancing","再融資後本金與利息"]),money(payLater)+t(["/mo","／月"]))
      +calcRow(t(["Monthly saving if that refinance happens","如該再融資成真的每月節省"]),money(payNow-payLater)+t(["/mo","／月"]))
      +calcRow(t(["First-year property tax at an illustrative 1.25%","按示範 1.25% 計第一年地稅"]),money(rPrice*0.0125)+t(["/yr","／年"]))
      +calcRow(t(["First-year tax if bought later at a 10% higher price","如日後以高 10% 價格買入的第一年地稅"]),money(rPrice*1.1*0.0125)+t(["/yr","／年"]))
      +calcRow(t(["Extra property tax each year from that higher base","該較高稅基帶來的每年額外地稅"]),money(rPrice*0.1*0.0125)+t(["/yr","／年"]))
      +'<div class="note2">'+esc(t(["Illustration only \u2014 rates may not fall, prices may not rise, and refinancing requires re-qualifying and paying closing costs. Actual property tax depends on the bonds and levies for the address.","只供示範 \u2014 利率未必下跌、樓價未必上升，再融資須重新符合資格並支付成交費用。實際地稅取決於該地址的債券與徵費。"]))+'</div>';
  }
}
function renderBlog(slug){
  var post=blogBySlug(slug);
  if(!post){ showHome(); return; }
  var saved={};
  if(currentBlog===slug){
    ["calc-a","calc-b","calc-c","calc-d"].forEach(function(id){
      var el=document.getElementById(id); if(el&&el.value) saved[id]=el.value;
    });
  }
  currentBlog=slug;
  var idx=BLOG_POSTS.indexOf(post);
  var prev=BLOG_POSTS[(idx+BLOG_POSTS.length-1)%BLOG_POSTS.length];
  var next=BLOG_POSTS[(idx+1)%BLOG_POSTS.length];
  var nav=BLOG_POSTS.map(function(x){
    return '<a href="#blog/'+x.slug+'"'+(x.slug===slug?' aria-current="page"':'')+'>'+esc(t(x.cat))+'</a>';
  }).join("");
  var facts=post.facts.map(function(f){
    return '<div class="glance-tile"><b>'+esc(f[0])+'</b><span>'+esc(t(f[1]))+'</span></div>';
  }).join("");
  var toc=post.sections.map(function(s,i){
    return '<button type="button" data-toc="'+i+'">'+esc(t(s.h))+'</button>';
  }).join("");
  var sections=post.sections.map(function(s,i){
    var paras=s.p.map(function(p){ return '<p>'+esc(t(p))+'</p>'; }).join("");
    var ul=s.ul.length?'<ul class="post-list">'+s.ul.map(function(li){ return '<li>'+esc(t(li))+'</li>'; }).join("")+'</ul>':"";
    return '<h2 class="title" id="blog-sec-'+i+'">'+esc(t(s.h))+'</h2>'+paras+ul;
  }).join("");
  var ex=post.example;
  var example='<div class="example"><h3>'+esc(t(ex.title))+'</h3>'
    +ex.rows.map(function(r){ return '<div class="row"><span>'+esc(t(r[0]))+'</span><b>'+esc(r[1])+'</b></div>'; }).join("")
    +'<div class="row total"><span>'+esc(t(ex.total[0]))+'</span><b>'+esc(ex.total[1])+'</b></div>'
    +'<p>'+esc(t(ex.note))+'</p></div>';
  var steps='<h2 class="title">'+esc(t(["Step by step","逐步流程"]))+'</h2><ol class="steps">'
    +post.steps.map(function(s,i){
      return '<li><span class="n">'+String(i+1).padStart(2,"0")+'</span><div><h3>'+esc(t(s[0]))+'</h3><p>'+esc(t(s[1]))+'</p></div></li>';
    }).join("")+'</ol>';
  var mistakes='<h2 class="title">'+esc(t(["Common mistakes","常見錯誤"]))+'</h2><div class="mistakes">'
    +post.mistakes.map(function(m){
      return '<article class="mistake"><h3>'+esc(t(m[0]))+'</h3><p>'+esc(t(m[1]))+'</p></article>';
    }).join("")+'</div>';
  var checklist='<h2 class="title">'+esc(t(["Checklist","清單"]))+'</h2><ul class="post-list">'
    +post.checklist.map(function(c){ return '<li>'+esc(t(c))+'</li>'; }).join("")+'</ul>';
  var faq='<h2 class="title">'+esc(t(["Frequently asked questions","常見問題"]))+'</h2><div class="faq">'
    +post.faq.map(function(f){
      return '<details><summary>'+esc(t(f[0]))+'</summary><p>'+esc(t(f[1]))+'</p></details>';
    }).join("")+'</div>';
  var sources='<h2 class="title">'+esc(t(["Official sources","官方資料來源"]))+'</h2><ul class="sources">'
    +post.sources.map(function(s){
      return '<li><a href="'+esc(s[1])+'" target="_blank" rel="noopener">'+esc(s[0])+' ↗</a></li>';
    }).join("")+'</ul>'
    +'<div class="note"><strong>'+esc(t(["Please note:","請注意："]))+'</strong> '
    +esc(t(["This guide is general information, not tax, legal or lending advice. Rules, limits and program windows change — confirm your situation with your CPA, attorney, lender or county assessor before deciding.","本指南為一般資訊，並非稅務、法律或貸款建議。規則、上限與計劃窗口會變 — 決定前請向您的會計師、律師、貸款機構或縣 Assessor 確認個人情況。"]))+'</div>';
  blogView.innerHTML=
    '<div class="blog-hero"><span class="blog-cat">'+esc(t(post.cat))+'</span>'
    +'<h1>'+esc(t(post.title))+'</h1><p class="deck">'+esc(t(post.deck))+'</p>'
    +'<div class="blog-meta"><span>'+esc(t(post.read))+'</span><span>'+esc(t(["Updated December 2026","2026 年 12 月更新"]))+'</span><span>Vicki Man Wong · eXp Realty</span></div>'
    +'<div class="city-actions"><a class="btn ghost-light" href="#blog">'+esc(t(["← All blog posts","← 全部文章"]))+'</a>'
    +'<button class="btn red" type="button" id="blogAsk">'+esc(t(["Ask Vicki about this","向 Vicki 查詢此主題"]))+' →</button></div></div>'
    +'<nav class="city-nav" aria-label="Blog posts">'+nav+'</nav>'
    +'<section class="block"><div class="wrap" style="margin-top:18px"><div class="post-body">'
    +'<p class="kicker">'+esc(t(["Key facts","重點數字"]))+'</p><div class="glance-grid">'+facts+'</div>'
    +post.intro.map(function(p){ return '<p style="margin-top:22px">'+esc(t(p))+'</p>'; }).join("")
    +'<div class="post-toc" role="group" aria-label="'+esc(t(["In this guide","本指南內容"]))+'">'+toc+'</div>'
    +sections+example+calcHtml(post)+steps+mistakes+checklist+faq+sources
    +'<div class="city-actions"><button class="btn red" type="button" id="blogAsk2">'+esc(t(["Ask Vicki about this","向 Vicki 查詢此主題"]))+' →</button>'
    +'<a class="btn" href="tel:+16503945303">☎ (650) 394-5303</a></div>'
    +'</div></div></section>'
    +'<div class="city-pager"><a class="btn" href="#blog/'+prev.slug+'">'+esc(t(["Previous","上一篇"]))+': '+esc(t(prev.cat))+'</a>'
    +'<a class="btn" href="#blog/'+next.slug+'">'+esc(t(["Next","下一篇"]))+': '+esc(t(next.cat))+'</a></div>';
  Object.keys(saved).forEach(function(id){
    var el=document.getElementById(id); if(el) el.value=saved[id];
  });
  if(post.calc==="exchange1031"){
    var dateEl=document.getElementById("calc-a");
    if(dateEl&&!dateEl.value) dateEl.value=iso(new Date());
  }
  ["calc-a","calc-b","calc-c","calc-d"].forEach(function(id){
    var el=document.getElementById(id);
    if(el){ el.addEventListener("input",function(){ runCalc(post); }); el.addEventListener("change",function(){ runCalc(post); }); }
  });
  runCalc(post);
  blogView.querySelectorAll("[data-toc]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var target=document.getElementById("blog-sec-"+btn.getAttribute("data-toc"));
      if(target) target.scrollIntoView({behavior:"smooth",block:"start"});
    });
  });
  function ask(){
    showHome();
    setEnquiry(post.ask[0], t(post.cat), t([post.ask[1],post.ask[2]]));
  }
  document.getElementById("blogAsk").addEventListener("click",ask);
  document.getElementById("blogAsk2").addEventListener("click",ask);
  document.title=t(post.title)+" | Vicki Wong";
}
function showBlogIndex(){
  destroyCityMap();
  currentCity=null;
  currentBlog=null;
  currentBlogIndex=true;
  document.querySelectorAll("main > *:not(#blog)").forEach(function(el){ el.hidden=true; });
  blogIndex.hidden=false;
  document.title=t(["Blog — Practical Guides | Vicki Wong","網誌 — 實用指南 | Vicki Wong"]);
  window.scrollTo({top:0,left:0,behavior:"instant"});
}
function showBlog(slug){
  destroyCityMap();
  currentCity=null;
  currentBlogIndex=false;
  document.querySelectorAll("main > *:not(#blogView)").forEach(function(el){ el.hidden=true; });
  blogView.hidden=false;
  renderBlog(slug);
  window.scrollTo({top:0,left:0,behavior:"instant"});
}
document.querySelectorAll("[data-blog-filter]").forEach(function(b){
  b.addEventListener("click",function(){
    var f=b.getAttribute("data-blog-filter");
    document.querySelectorAll("[data-blog-filter]").forEach(function(x){
      x.setAttribute("aria-pressed", x===b?"true":"false");
    });
    document.querySelectorAll(".blog-card").forEach(function(card){
      card.hidden = !(f==="all" || (" "+card.getAttribute("data-cat")+" ").indexOf(" "+f+" ")>=0);
    });
  });
});

renderAreas(); renderCityMenu(); renderInterests();
route();
})();

/* SEO navigation: turn in-app hash routes into real page URLs */
document.addEventListener("click",function(e){
  var a=e.target.closest?e.target.closest("a[href]"):null;
  if(a){
    var href=a.getAttribute("href")||"";
    var m=href.match(/^#blog\/([a-z0-9-]+)$/); if(m){e.preventDefault();location.href="/blog/"+m[1]+"/";return;}
    m=href.match(/^#city\/([a-z0-9-]+)$/); if(m){e.preventDefault();location.href="/cities/"+m[1]+".html";return;}
    if(href==="#blog"){e.preventDefault();location.href="/blog/";return;}
  }
  var ask=e.target.closest?e.target.closest("#blogAsk,#blogAsk2,#cityAsk"):null;
  if(ask&&!document.getElementById("contact")){e.preventDefault();e.stopPropagation();location.href="/#contact";}
},true);
