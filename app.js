const $ = (id) => document.getElementById(id);
const toast = (msg) => { const el=$("toast"); el.textContent=msg; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2600); };
let lang = "en";
const dict = {
 en:{newChat:"New chat",workspace:"WORKSPACE",chat:"AI Chat",research:"Research",codeLab:"Code Lab",files:"File Lab",preferences:"PREFERENCES",language:"Language: English",settings:"Settings",freePreview:"Free preview",assistant:"Assistant",demoMode:"Demo mode",welcomeLabel:"A NEW ERA OF INTELLIGENCE",heroTitle:'One space.<br><span>Infinite possibilities.</span>',heroText:"Explore ideas, build with code, and work smarter with your AI workspace.",modelLabel:"MODEL ROUTER",chooseModel:"Choose an AI model",ideaTitle:"Learn something",ideaDesc:"Understand a complex topic",buildTitle:"Build a project",buildDesc:"Plan an app or website",codeTitle:"Work with code",codeDesc:"Debug and understand code",emptyNote:"Your conversation will appear here.",messagePlaceholder:"Message Gold AI...",attach:"Attach",attachHint:"File uploads will be enabled in a later step",send:"Send",disclaimer:"Preview interface — connect an AI provider in the next setup step. Never paste secret API keys into this page."},
 ar:{newChat:"محادثة جديدة",workspace:"مساحة العمل",chat:"محادثة AI",research:"البحث",codeLab:"مختبر البرمجة",files:"مختبر الملفات",preferences:"التفضيلات",language:"اللغة: العربية",settings:"الإعدادات",freePreview:"معاينة مجانية",assistant:"المساعد",demoMode:"وضع تجريبي",welcomeLabel:"عصر جديد من الذكاء",heroTitle:'مساحة واحدة.<br><span>احتمالات بلا حدود.</span>',heroText:"اكتشف الأفكار، وطوّر الأكواد، وأنجز أعمالك بذكاء.",modelLabel:"موجّه النماذج",chooseModel:"اختر نموذج الذكاء الاصطناعي",ideaTitle:"تعلّم شيئاً",ideaDesc:"افهم موضوعاً معقداً",buildTitle:"أنشئ مشروعاً",buildDesc:"خطط لتطبيق أو موقع",codeTitle:"اعمل على الأكواد",codeDesc:"اكتشف الأخطاء وافهم الكود",emptyNote:"ستظهر محادثتك هنا.",messagePlaceholder:"اكتب رسالتك إلى Gold AI...",attach:"إرفاق",attachHint:"رفع الملفات سيُضاف في خطوة لاحقة",send:"إرسال",disclaimer:"هذه واجهة تجريبية — سنربط مزود الذكاء الاصطناعي في الخطوة التالية. لا تضع مفاتيح API السرية هنا."}
};
function applyLanguage(){
 document.documentElement.lang=lang; document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(dict[lang][key])el.innerHTML=dict[lang][key]});
 document.querySelectorAll("[data-placeholder]").forEach(el=>el.placeholder=dict[lang][el.dataset.placeholder]);
}
function addMessage(text,who){
 $("emptyNote")?.remove();
 const el=document.createElement("div");el.className="message "+who;
 const label=document.createElement("span");label.className="who";label.textContent=who==="user"?(lang==="ar"?"أنت":"YOU"):"GOLD AI";
 const body=document.createElement("div");body.textContent=text;
 el.append(label,body);$("chatArea").append(el);
}
$("chatForm").addEventListener("submit",e=>{
 e.preventDefault();const value=$("promptInput").value.trim();if(!value)return;
 addMessage(value,"user");$("promptInput").value="";
 addMessage(lang==="ar"?"الواجهة تعمل بنجاح. لحد الآن هذا وضع تجريبي؛ ربط النموذج الحقيقي سيكون في الخطوة التالية عبر خادم آمن.":"The interface is working. This is currently demo mode; the real AI model will be connected in the next step through a secure backend.","assistant");
});
document.querySelectorAll(".suggestion").forEach(btn=>btn.addEventListener("click",()=>{$("promptInput").value=btn.dataset.prompt;$("promptInput").focus()}));
$("newChat").onclick=()=>{$("chatArea").innerHTML='<div class="empty-note" id="emptyNote"><span>✦</span><p data-i18n="emptyNote"></p></div>';applyLanguage();$("promptInput").value=""};
$("languageBtn").onclick=()=>{lang=lang==="en"?"ar":"en";applyLanguage()};
$("themeBtn").onclick=()=>document.body.classList.toggle("light");
$("menuBtn").onclick=()=>$("sidebar").classList.toggle("open");
["researchBtn","codeBtn","filesBtn","settingsBtn","attachBtn"].forEach(id=>$(id).onclick=()=>toast(lang==="ar"?"هذه الميزة ستُفعّل في مرحلة التطوير التالية.":"This module will be enabled in the next development stage."));
$("modelSelect").onchange=()=>toast(lang==="ar"?"اختيار النموذج محفوظ للواجهة فقط حالياً.":"Model selection is UI-only for now.");
applyLanguage();