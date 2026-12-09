const $=s=>document.querySelector(s);const $$=s=>document.querySelectorAll(s);
function openView(id){$$('.view').forEach(v=>v.classList.toggle('show',v.id===id));$$('.nav').forEach(n=>n.classList.toggle('active',n.dataset.view===id));window.scrollTo({top:0,behavior:'smooth'});}
$$('.nav').forEach(b=>b.addEventListener('click',()=>openView(b.dataset.view)));
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>openView(b.dataset.open)));
$('#themeBtn').onclick=()=>document.body.classList.toggle('light');
$('#profileBtn').onclick=()=>$('#profileModal').classList.add('show');
$('#closeModal').onclick=$('#modalOk').onclick=()=>$('#profileModal').classList.remove('show');
$('#chatForm').addEventListener('submit',e=>{e.preventDefault();const val=$('#prompt').value.trim();if(!val)return;const area=$('#messages');const welcome=area.querySelector('.welcome');if(welcome)welcome.remove();const user=document.createElement('div');user.className='bubble user';user.textContent=val;area.append(user);const reply=document.createElement('div');reply.className='bubble system';reply.textContent='هذه نسخة تجريبية من الواجهة. لتوليد إجابة فعلية، يجب ربط Gold AI بخدمة نموذج ذكاء اصطناعي عبر خادم آمن.';area.append(reply);$('#prompt').value='';area.scrollTop=area.scrollHeight;});
function previewFile(input,el,kind){input.addEventListener('change',()=>{const f=input.files[0];if(!f)return;const url=URL.createObjectURL(f);el.src=url;el.style.display='block';});}
previewFile($('#imageInput'),$('#imagePreview'),'image');previewFile($('#videoInput'),$('#videoPreview'),'video');
$('#fileInput').addEventListener('change',e=>{const f=e.target.files[0];if(f)$('#fileInfo').textContent=`${f.name} · ${(f.size/1024).toFixed(1)} KB · ${f.type||'نوع غير محدد'}`;});
$('#copyCode').onclick=async()=>{try{await navigator.clipboard.writeText($('#codeEditor').value);$('#copyCode').textContent='تم النسخ';setTimeout(()=>$('#copyCode').textContent='نسخ',1500)}catch(e){$('#copyCode').textContent='تعذر النسخ'}};
let lang='ar';$('#langBtn').onclick=()=>{lang=lang==='ar'?'en':'ar';document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';$('#langBtn').textContent=lang==='ar'?'EN':'AR';$$('[data-ar][data-en]').forEach(el=>el.innerHTML=el.dataset[lang]);$('#prompt').placeholder=lang==='ar'?'اكتب رسالتك هنا...':'Type your message...';};
$('#voiceBtn').onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){$('#voiceResult').textContent='المتصفح لا يدعم الإملاء الصوتي حالياً.';return;}const r=new SR();r.lang=lang==='ar'?'ar-IQ':'en-US';r.onresult=e=>$('#voiceResult').textContent=e.results[0][0].transcript;r.onerror=()=>$('#voiceResult').textContent='تعذر التقاط الصوت. تحقق من إذن الميكروفون.';r.start();};
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
