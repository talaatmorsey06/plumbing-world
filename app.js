const CATALOG=(()=>{
const g=(b,s,u='قطعة')=>s.map(x=>[b+' '+x,u]),L=(a)=>a.map(x=>[x,'قطعة']);
const I=['½"','¾"','1"','1¼"','1½"','2"'],S4=['2"','3"','4"','6"'],M=['20','25','32','40','50','63'].map(x=>x+' مم'),M5=M.slice(0,5),M4=M.slice(0,4);
const TH=['20×½"','25×¾"','32×1"'];
return[
['صرف PVC',[...g('ماسورة صرف PVC',S4),...g('كوع صرف 90°',S4),...g('كوع صرف 45°',S4),...g('تيه صرف',S4),...g('تيه صرف مخفض',['4×2"','4×3"','6×4"']),...g('جلبة وصلة صرف',S4),...g('مخفض صرف',['3×2"','4×2"','4×3"','6×4"']),...g('سدادة صرف',S4),...g('سيفون أرضي (بيبة)',['2"','3"','4"']),...g('صفاية أرضية',['10×10 سم','15×15 سم','20×20 سم']),...L(['فتحة تنظيف (كليانتو) 4"','غطاء بالوعة','فتحة تهوية صرف','مصفاة سقف (صفاية سطح)']),['ماسورة صرف مرنة','متر']]],
['مواسير وتوصيلات PPR',[...g('ماسورة PPR',M),...g('كوع PPR 90°',M5),...g('كوع PPR 45°',M5),...g('تيه PPR',M5),...g('جلبة PPR',M5),...g('مخفض PPR',['25×20 مم','32×20 مم','32×25 مم','40×32 مم','50×40 مم','63×50 مم']),...g('سدادة PPR',M4),...g('كوع PPR بسن داخلي',TH),...g('كوع PPR بسن خارجي',TH),...g('وصلة PPR بسن داخلي',TH),...g('وصلة PPR بسن خارجي',TH),...g('تيه PPR بسن داخلي',['20×½"','25×¾"']),...g('محبس PPR',M4),...g('كوبري PPR',['20 مم','25 مم']),...g('يونيون PPR',M4),...g('قاعدة تثبيت PPR',M4),...L(['ماكينة لحام PPR','مقص ماسورة PPR','قاطع ماسورة PPR'])]],
['مواسير مياه PVC و PE',[...g('ماسورة PVC ضغط',I),...g('كوع PVC ضغط',I.slice(0,5)),...g('تيه PVC ضغط',I.slice(0,5)),...g('جلبة PVC ضغط',I.slice(0,5)),...g('ماسورة بولي إيثيلين PE',['20 مم','25 مم','32 مم','50 مم','63 مم'],'متر'),...g('خرطوم مياه',['½"','¾"','1"'],'متر'),['خرطوم ري','متر']]],
['حديد مجلفن',[...g('ماسورة مجلفنة',I),...g('كوع مجلفن',I),...g('تيه مجلفن',I),...g('جلبة مجلفنة',I),...g('نبل مجلفن',I),...g('سدادة مجلفنة',I),...g('يونيون مجلفن',I.slice(0,5)),...g('مخفض مجلفن',['¾×½"','1×½"','1×¾"','1¼×1"','1½×1¼"','2×1½"'])]],
['وصلات نحاس',[...g('نبل نحاس',I.slice(0,3)),...g('كوع نحاس',I.slice(0,3)),...g('تيه نحاس',I.slice(0,3)),...g('جلبة نحاس',I.slice(0,3)),...g('يونيون نحاس',I.slice(0,4)),...g('مخفض نحاس',['¾×½"','1×¾"']),...L(['وصلة خلاط نحاس','وصلة زاوية ½" نحاس'])]],
['المحابس',[...g('محبس بوابة نحاس',I),...g('محبس كروي (بلية) نحاس',I.slice(0,4)),...g('محبس زاوية (أنجل)',['½"','¾"']),...g('محبس عدم رجوع (شيك فالف)',I.slice(0,4)),...g('محبس عائم (فلوتر)',['½"','¾"','1"']),...g('محبس ري / حديقة',['½"','¾"']),...L(['محبس سخان','محبس غاز','محبس تفريغ','محبس شاطف','محبس خلاط تحكم','محبس طفاية حريق'])]],
['الحنفيات والخلاطات والدش',L(['حنفية مطبخ','حنفية حوض','حنفية حديقة','حنفية غسالة','حنفية بيب (بلدي)','خلاط مطبخ','خلاط حوض','خلاط حوض عالي','خلاط دش (حائط)','خلاط بانيو','خلاط بيديه','خلاط مخفي (غاطس)','دش يد','دش رأس ثابت (أمطار)','خرطوم دش 1.5 م','خرطوم دش 2 م','حامل دش','شطاف كامل','رأس شطاف','خرطوم شطاف','قاعدة حامل دش'])],
['الأدوات الصحية',L(['حوض مغسلة (حوض يد)','قاعدة حوض','حوض زاوية','حوض مطبخ استانلس مفرد','حوض مطبخ استانلس مزدوج','حوض مطبخ جرانيت','مرحاض إفرنجي (كرسي حمام)','مرحاض شرقي (بلدي)','خزان طرد علوي','خزان طرد واطي','خزان طرد مخفي','غطاء مرحاض','بيديه','مبولة','بانيو','حوض غسيل (جلي)','حوض وضوء','كابينة دش'])],
['ملحقات الخزانات والسيفونات',[...L(['طقم داخلي لخزان الطرد','عائم خزان الطرد','زر طرد خزان','وصلة خزان الطرد','جوان خزان الطرد','سيفون حوض (بي تراب)','سيفون مطبخ','سيفون بانيو','مصرف حوض','وصلة سيفون مرنة','وصلة مرحاض مرنة (كوع صرف)','بيبة حوض','مصفاة حوض مطبخ','مصفاة حوض غسيل']),...g('خرطوم مضفر (توصيلة)',['30 سم','40 سم','50 سم','60 سم'])]],
['السخانات والطلمبات والخزانات',[...g('سخان كهرباء',['30 لتر','50 لتر','80 لتر','100 لتر']),...g('سخان غاز',['6 لتر','10 لتر']),...g('طلمبة مياه',['½ حصان','¾ حصان','1 حصان','1½ حصان']),...g('خزان مياه فايبر',['500 لتر','1000 لتر','2000 لتر','3000 لتر']),...g('خزان مياه بلاستيك',['500 لتر','1000 لتر','2000 لتر']),...L(['سخان شمسي','سخان فوري','ثرموستات سخان','عنصر تسخين سخان','أنود مغنسيوم سخان','محبس أمان سخان','طلمبة رفع (بوستر)','طلمبة غاطسة','طلمبة صرف','خزان ضغط','مفتاح ضغط (بريشر سويتش)','مانومتر','منظم ضغط مياه','فلتر مياه','فلتر مياه 3 مراحل','فلتر مياه 5 مراحل','شمعة فلتر','عداد مياه ½"','عداد مياه ¾"','عداد مياه 1"','عائم كهربائي'])]],
['مستلزمات التركيب',[['شريط تفلون','لفة'],['خيط كتان سباكة','لفة'],['معجون سباكة','علبة'],['سيليكون سباكة','أنبوبة'],['سيليكون شفاف','أنبوبة'],['غراء PVC (لصق مواسير)','علبة'],['مزيل صدأ ومشحم','علبة'],['شريط لاصق عازل','لفة'],...L(['جوان مطاط','جوان خراطيم','خاتم مطاط (أورنج)','قاعدة تثبيت خلاط','شفة تثبيت مرحاض (فلنشة)','حلقة شمع مرحاض','براغي نحاس']),['مسامير ربط مرحاض','طقم'],...g('كلبس تثبيت مواسير',['½"','¾"','1"','2"','4"']),...g('براغي وفيشر تثبيت',['6 مم','8 مم'],'علبة')]],
['العدد والأدوات',[...g('مفتاح ربط إنجليزي',['8"','10"','12"']),...g('مفتاح مواسير (استلسون)',['14"','18"','24"','36"']),...g('كماشة',['8"','10"']),...L(['كماشة قفل','كماشة سباكة (بلير)','مفتاح سلسلة','منشار حديد','شفرة منشار حديد','منشار مواسير PVC','قاطع مواسير نحاس','قاطع مواسير PVC','قاطع مواسير حديد','مبرد حديد','مثقاب (دريل)','بنط حفر','شريط قياس 5 م','ميزان مياه','شاكوش','إزميل','مفتاح خلاط','مضخة تسليك يدوية (بلنجر)','كابل تسليك 5 م','كابل تسليك 10 م','ماكينة تسليك مجاري','مشعل لحام']),...['مفتاح ألن','طقم مفكات','مفتاح بوكس','طقم قلاووظ مواسير','طقم لحام نحاس'].map(x=>[x,'طقم']),['لحام قصدير','لفة'],['سلك تسليك','متر']]],
['إكسسوارات الحمام',L(['حامل ورق تواليت','حامل فرشاة تواليت','علاقة فوط','حامل فوط','صابونية','حامل مناديل','رف زجاج','مرآة حمام','ستارة دش','شماعة ملابس','سلة مهملات حمام','طقم إكسسوارات حمام كامل'])],
['كيماويات ومنظفات',['مادة تسليك مجاري','مزيل جير وترسبات','مبيد حشرات صرف','مزيل صدأ','معطر مجاري'].map(x=>[x,'عبوة'])]
]})();

const $=s=>document.querySelector(s);
const KEY='alam_alsabaka_v1';
let D={items:[{id:1,name:'خلاط مياه',price:350},{id:2,name:'ماسورة PVC 4 بوصة',price:85},{id:3,name:'سيفون حوض',price:60}],custs:[{id:1,name:'عميل نقدي',phone:''}],reps:[{id:1,name:'بدون مندوب',phone:''}],invs:[],next:1};
try{const s=localStorage.getItem(KEY);if(s)D=JSON.parse(s)}catch(e){}
let dirH=null,cur=[],selRow=-1,tab='inv',dsel=null,jsel=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TABS=[['home','الرئيسية'],['inv','الفاتورة'],['disc','الخصومات (F4)'],['items','دليل الأصناف (F10)'],['custs','دليل العملاء (F11)'],['reps','دليل المندوبين (F9)'],['day','اليوميات (Alt+5)'],['store','مكان التخزين'],['users','المستخدمون (المدير)'],['sec','سجل الأمان (المدير)']];
const ACTS=[['new','شاشة جديدة (F5)'],['saveprint','حفظ الشاشة وطباعة تلقائية (Shift+F8)'],['save','حفظ الفاتورة (F8)'],['exit','خروج للصفحة الرئيسية']];
$('#nav').innerHTML=TABS.map(t=>`<button data-t="${t[0]}">${t[1]}</button>`).join('')+ACTS.map(t=>`<button class="${t[0]=='exit'?'d':'p'}" data-a="${t[0]}">${t[1]}</button>`).join('');
$('#homegrid').innerHTML=TABS.filter(t=>t[0]!='home').map(t=>`<button data-t="${t[0]}">${t[1]}</button>`).join('')+ACTS.filter(t=>t[0]!='exit').map(t=>`<button class="p" data-a="${t[0]}">${t[1]}</button>`).join('');
const nav=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t)show(b.dataset.t);else if(b.dataset.a)act(b.dataset.a)};
$('#nav').onclick=nav;$('#homegrid').onclick=nav;
function act(a){({new:newScreen,saveprint:()=>saveInv(true),save:()=>saveInv(false),exit:exitHome})[a]()}
function exitHome(){if(cur.length&&!confirm('توجد فاتورة غير محفوظة. هل تريد الخروج للصفحة الرئيسية؟'))return;show('home')}
document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{$('#dtype').value='p';$('#disc').value=b.dataset.q;calc()});
function show(t){if((t=='users'||t=='sec')&&(!me||me.role!='admin'))return;tab=t;dsel=jsel=null;document.querySelectorAll('.v').forEach(v=>v.classList.toggle('on',v.id=='v-'+t));
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.t==t));
 if(t=='items'||t=='custs'||t=='reps')dir(t);if(t=='day')day();if(t=='store')stats();if(t=='users')users();if(t=='sec')secView();if(t=='home')homeSec()}
function opts(){const o=(a,f)=>a.map(x=>`<option value="${x.id}">${esc(f(x))}</option>`).join('');
 const c=$('#cust').value,r=$('#rep').value,i=$('#item').value;
 $('#cust').innerHTML=o(D.custs,x=>x.name);$('#rep').innerHTML=o(D.reps,x=>x.name);$('#item').innerHTML=o(D.items.filter(x=>{const q=(($('#isf')||{}).value||'').trim();return !q||(x.name+(x.code||'')).includes(q)}),x=>x.name+(x.unit?' ('+x.unit+')':'')+' — '+(x.cprice>0?x.cprice:x.price));
 if(c)$('#cust').value=c;if(r)$('#rep').value=r;if(i)$('#item').value=i}
function dir(k){if(k=='items')return itemsView();return peopleView(k);const lab={items:'الصنف',custs:'العميل',reps:'المندوب'}[k],sec=$('#v-'+k),it=k=='items';
 sec.innerHTML=`<div class="card"><h3>دليل ${{items:'الأصناف',custs:'العملاء',reps:'المندوبين'}[k]}</h3>
 <div class="row"><input id="n_${k}" placeholder="اسم ${lab}"><input id="p_${k}" placeholder="${it?'السعر':'الهاتف'}" ${it?'type="number"':''}><button class="p" id="a_${k}">إضافة</button><button class="d" id="d_${k}">حذف المحدد (Delete)</button></div>
 <div class="tw"><table><thead><tr><th>#</th><th>الاسم</th><th>${it?'السعر':'الهاتف'}</th><th></th></tr></thead><tbody>${D[k].map(x=>`<tr data-id="${x.id}"><td>${x.id}</td><td>${esc(x.name)}</td><td>${esc(it?x.price:x.phone)}</td><td><button class="d" data-del="${x.id}">حذف</button></td></tr>`).join('')}</tbody></table></div></div>`;
 $('#a_'+k).onclick=()=>{const n=$('#n_'+k).value.trim();if(!n)return;const v=$('#p_'+k).value;
  D[k].push(it?{id:Date.now(),name:n,price:+v||0}:{id:Date.now(),name:n,phone:v});save();opts();dir(k)};
 $('#d_'+k).onclick=()=>delDir(k,dsel);
 sec.querySelectorAll('[data-del]').forEach(b=>b.onclick=e=>{e.stopPropagation();delDir(k,b.dataset.del)});
 sec.querySelectorAll('tbody tr').forEach(r=>r.onclick=()=>{dsel=r.dataset.id;sec.querySelectorAll('tbody tr').forEach(x=>x.classList.toggle('sel',x==r))})}
function itemsView(){if(!D.catalogLoaded&&typeof CATALOG!='undefined')loadCatalog();const sec=$('#v-items');let eid=null;
 sec.innerHTML=`<div class="card"><h3>دليل الأصناف</h3>
 <div class="row"><input id="ic" placeholder="الكود" style="width:90px"><input id="in" placeholder="اسم الصنف" style="flex:1;min-width:150px"><input id="iu" placeholder="الوحدة (قطعة، متر…)" style="width:130px"><input id="ip" type="number" min="0" step="0.01" placeholder="السعر" style="width:100px"><input id="ip2" type="number" min="0" step="0.01" placeholder="سعر العميل" style="width:110px"></div>
 <div class="row"><button class="p" id="isave">إضافة صنف</button><button id="icancel" hidden>إلغاء التعديل</button><button id="icat">إضافة أصناف السباكة الجاهزة</button><button id="iexp">تصدير الأصناف (CSV)</button><button id="iimpb">استيراد أصناف (CSV)</button><input type="file" id="iimp" accept=".csv,text/csv" hidden><button class="d" id="d_items">حذف المحدد (Delete)</button><input id="isr" placeholder="بحث"></div>
 <div class="hint">عدد الأصناف: ${D.items.length} — اضغط على صنف لتعديله أو لتحديده للحذف.</div>
 <div class="tw"><table><thead><tr><th>الكود</th><th>الصنف</th><th>القسم</th><th>الوحدة</th><th>السعر</th><th>سعر العميل</th><th></th></tr></thead><tbody id="ibody"></tbody></table></div></div>`;
 const draw=()=>{const q=$('#isr').value.trim();
  $('#ibody').innerHTML=D.items.filter(x=>!q||(x.name+(x.code||'')).includes(q)).map(x=>`<tr data-id="${x.id}" class="${x.id==dsel?'sel':''}"><td>${esc(x.code||'')}</td><td>${esc(x.name)}</td><td>${esc(x.cat||'')}</td><td>${esc(x.unit||'')}</td><td>${x.price}</td><td>${x.cprice||''}</td><td><button class="d" data-del="${x.id}">حذف</button></td></tr>`).join('');
  $('#ibody').querySelectorAll('tr').forEach(r=>r.onclick=()=>{dsel=r.dataset.id;const x=D.items.find(y=>y.id==dsel);eid=x.id;$('#ic').value=x.code||'';$('#in').value=x.name;$('#iu').value=x.unit||'';$('#ip').value=x.price;$('#ip2').value=x.cprice||'';$('#isave').textContent='حفظ التعديل';$('#icancel').hidden=false;draw()});
  $('#ibody').querySelectorAll('[data-del]').forEach(b=>b.onclick=e=>{e.stopPropagation();delDir('items',b.dataset.del)})};
 const reset=()=>{eid=null;['ic','in','iu','ip','ip2'].forEach(i=>$('#'+i).value='');$('#isave').textContent='إضافة صنف';$('#icancel').hidden=true;dsel=null;draw()};
 $('#isave').onclick=()=>{const n=$('#in').value.trim();if(!n){alert('أدخل اسم الصنف');return}
  const o={code:$('#ic').value.trim(),name:n,unit:$('#iu').value.trim(),price:+$('#ip').value||0,cprice:+$('#ip2').value||0};
  if(eid)Object.assign(D.items.find(x=>x.id==eid),o);else D.items.push({id:Date.now(),...o});
  save();opts();reset();$('#in').focus()};
 $('#icat').onclick=()=>{const n=loadCatalog();alert('تمت إضافة '+n+' صنف جديد بدون أسعار. عدّل الأسعار من الجدول.');itemsView()};$('#iexp').onclick=exportItems;$('#iimpb').onclick=()=>$('#iimp').click();
 $('#iimp').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const [a,u]=importItemsCsv(r.result);alert('تمت إضافة '+a+' صنف وتحديث '+u+' صنف');itemsView()}catch(x){alert('ملف غير صالح: '+x.message)}};r.readAsText(f,'utf-8')};
 $('#icancel').onclick=reset;$('#isr').oninput=draw;$('#d_items').onclick=()=>delDir('items',dsel);
 ['ic','in','iu','ip','ip2'].forEach(i=>$('#'+i).onkeydown=e=>{if(e.key=='Enter')$('#isave').click()});
 draw()}
function peopleView(k){const sec=$('#v-'+k),C=k=='custs';let eid=null;
 const F=C?[['name','اسم العميل','الاسم'],['phone','الهاتف','الهاتف'],['address','العنوان','العنوان']]:[['name','اسم المندوب','الاسم'],['phone','الهاتف','الهاتف'],['notes','ملاحظات','ملاحظات']];
 sec.innerHTML=`<div class="card"><h3>${C?'دليل العملاء':'دليل المندوبين'}</h3>
 <div class="row">${F.map((f,i)=>`<input id="f${i}" placeholder="${f[1]}" style="${i==0?'flex:1;min-width:150px':'width:150px'}">`).join('')}</div>
 <div class="row"><button class="p" id="psave">${C?'إضافة عميل':'إضافة مندوب'}</button><button id="pcancel" hidden>إلغاء التعديل</button><button id="pview">عرض الفواتير</button><button class="d" id="pdel">حذف المحدد (Delete)</button><input id="psr" placeholder="بحث"></div>
 <div class="hint">اضغط على صف لتعديله أو لتحديده للحذف.</div>
 <div class="tw"><table><thead><tr>${F.map(f=>`<th>${f[2]}</th>`).join('')}<th></th></tr></thead><tbody id="pbody"></tbody></table></div></div><div id="pinv"></div>`;
 const draw=()=>{const q=$('#psr').value.trim();
  $('#pbody').innerHTML=D[k].filter(x=>!q||(x.name+(x.phone||'')).includes(q)).map(x=>`<tr data-id="${x.id}" class="${x.id==dsel?'sel':''}">${F.map(f=>`<td>${esc(x[f[0]]||'')}</td>`).join('')}<td><button data-vw="${x.id}">عرض الفواتير</button> <button class="d" data-del="${x.id}">حذف</button></td></tr>`).join('');
  $('#pbody').querySelectorAll('tr').forEach(r=>r.onclick=()=>{dsel=r.dataset.id;const x=D[k].find(y=>y.id==dsel);eid=x.id;F.forEach((f,i)=>$('#f'+i).value=x[f[0]]||'');$('#psave').textContent='حفظ التعديل';$('#pcancel').hidden=false;draw()});
  $('#pbody').querySelectorAll('[data-del]').forEach(b=>b.onclick=e=>{e.stopPropagation();delDir(k,b.dataset.del)});$('#pbody').querySelectorAll('[data-vw]').forEach(b=>b.onclick=e=>{e.stopPropagation();personInvs(k,b.dataset.vw)})};
 const reset=()=>{eid=null;F.forEach((f,i)=>$('#f'+i).value='');$('#psave').textContent=C?'إضافة عميل':'إضافة مندوب';$('#pcancel').hidden=true;dsel=null;draw()};
 $('#psave').onclick=()=>{const n=$('#f0').value.trim();if(!n){alert('أدخل الاسم');return}
  const o={};F.forEach((f,i)=>o[f[0]]=$('#f'+i).value.trim());
  if(eid)Object.assign(D[k].find(x=>x.id==eid),o);else D[k].push({id:Date.now(),...o});
  save();opts();reset();$('#f0').focus()};
 $('#pcancel').onclick=reset;$('#psr').oninput=draw;$('#pdel').onclick=()=>delDir(k,dsel);$('#pview').onclick=()=>dsel?personInvs(k,dsel):alert('اختر صفاً أولاً');
 F.forEach((f,i)=>$('#f'+i).onkeydown=e=>{if(e.key=='Enter')$('#psave').click()});
 draw()}
function personInvs(k,id){const x=D[k].find(y=>y.id==id);if(!x)return;const f=k=='custs'?'cust':'rep';
 const L=D.invs.filter(i=>i[f]==id).sort((a,b)=>b.at-a.at),box=$('#pinv');
 box.innerHTML=`<div class="card"><h3>فواتير ${esc(x.name)}</h3><div class="hint">عدد الفواتير: ${L.length} — الإجمالي: ${L.reduce((a,i)=>a+i.net,0).toFixed(2)} ج.م</div>
 <div class="tw"><table><thead><tr><th>رقم</th><th>التاريخ</th><th>الصافي</th><th></th></tr></thead><tbody>${L.map(i=>`<tr><td>${i.no}</td><td>${new Date(i.at).toLocaleString('ar-EG')}</td><td>${i.net.toFixed(2)}</td><td><button data-iv="${i.no}">عرض</button></td></tr>`).join('')}</tbody></table></div><div id="idet"></div></div>`;
 box.querySelectorAll('[data-iv]').forEach(b=>b.onclick=e=>{e.stopPropagation();invDetail(+b.dataset.iv)});box.scrollIntoView({behavior:'smooth'})}
function invDetail(no,t='#idet'){const i=D.invs.find(x=>x.no==no);if(!i)return;const c=D.custs.find(x=>x.id==i.cust),r=D.reps.find(x=>x.id==i.rep);
 $(t).innerHTML=`<hr><b>فاتورة رقم ${i.no}</b> — ${new Date(i.at).toLocaleString('ar-EG')}<br>العميل: ${esc(c?c.name:(i.cn||''))} — المندوب: ${esc(r?r.name:(i.rn||''))}${i.by?' — الكاشير: '+esc(i.by):''}
 <div class="tw"><table><thead><tr><th>الصنف</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead><tbody>${i.lines.map(l=>`<tr><td>${esc(l.name)}</td><td>${l.q}</td><td>${l.p}</td><td>${(l.q*l.p).toFixed(2)}</td></tr>`).join('')}</tbody></table></div>
 <p>الإجمالي: ${i.sub.toFixed(2)} — الخصم: ${i.dv.toFixed(2)} — <b>الصافي: ${i.net.toFixed(2)} ج.م</b></p><button class="p ipr">طباعة الفاتورة</button>`;
 $(t).querySelector('.ipr').onclick=()=>doPrint(i)}
function csvParse(t,d){const rows=[];let r=[],c='',q=false;t=t.replace(/^\uFEFF/,'');
 for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=ch}
  else if(ch=='"')q=true;else if(ch==d){r.push(c);c=''}else if(ch=='\n'||ch=='\r'){if(ch=='\r'&&t[i+1]=='\n')i++;r.push(c);c='';if(r.some(x=>x!==''))rows.push(r);r=[]}else c+=ch}
 r.push(c);if(r.some(x=>x!==''))rows.push(r);return rows}
function exportItems(){const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
 const rows=[['الكود','الصنف','القسم','الوحدة','السعر','سعر العميل'],...D.items.map(x=>[x.code,x.name,x.cat,x.unit,x.price,x.cprice])];
 dl2('items.csv','\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\r\n'),'text/csv;charset=utf-8')}
function dl2(n,t,m){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:m}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function importItemsCsv(t){const d=(t.split(/\r?\n/)[0].split(';').length>t.split(/\r?\n/)[0].split(',').length)?';':',';
 let rows=csvParse(t,d);if(rows.length&&(rows[0][0]=='الكود'||rows[0][1]=='الصنف'))rows=rows.slice(1);
 let a=0,u=0,seq=D.items.length;
 rows.forEach(r=>{const name=(r[1]||'').trim();if(!name)return;const x=D.items.find(y=>y.name==name),nz=v=>v!=null&&String(v).trim()!=='';
  const price=nz(r[4])?+r[4]||0:null,cp=nz(r[5])?+r[5]||0:null;
  if(x){if(nz(r[0]))x.code=r[0].trim();if(nz(r[2]))x.cat=r[2].trim();if(nz(r[3]))x.unit=r[3].trim();if(price!=null)x.price=price;if(cp!=null)x.cprice=cp;u++}
  else{D.items.push({id:Date.now()+(++a)+u,code:nz(r[0])?r[0].trim():'S'+String(++seq).padStart(3,'0'),name,cat:(r[2]||'').trim(),unit:(r[3]||'').trim(),price:price||0,cprice:cp||0})}});
 slog('استيراد أصناف من ملف','أضيف '+a+' وحُدّث '+u);save();opts();return[a,u]}
function loadCatalog(){let n=0,seq=D.items.length;const have=new Set(D.items.map(x=>x.name));
 CATALOG.forEach(([cat,L])=>L.forEach(([name,unit])=>{if(have.has(name))return;have.add(name);D.items.push({id:Date.now()+(++n),code:'S'+String(++seq).padStart(3,'0'),name,unit,price:0,cprice:0,cat})}));
 D.catalogLoaded=1;save();opts();return n}
function delDir(k,id){if(!id){alert('اختر صفاً أولاً');return}if(!confirm('حذف؟'))return;const o=D[k].find(x=>x.id==id);slog('حذف من دليل '+({items:'الأصناف',custs:'العملاء',reps:'المندوبين'}[k]),o?o.name:'');D[k]=D[k].filter(x=>x.id!=id);dsel=null;save();opts();dir(k)}
function calc(){const s=cur.reduce((a,l)=>a+l.q*l.p,0),d=+$('#disc').value||0;
 let dv=$('#dtype').value=='p'?s*d/100:d;dv=Math.min(dv,s);
 $('#sub').textContent=s.toFixed(2);$('#dv').textContent=dv.toFixed(2);$('#net').textContent=(s-dv).toFixed(2);$('#sub2').textContent=s.toFixed(2);$('#dv2').textContent=dv.toFixed(2);$('#net2').textContent=(s-dv).toFixed(2);return{s,dv,net:s-dv}}
function lines(){$('#lines').innerHTML=cur.map((l,i)=>`<tr class="${i==selRow?'sel':''}" data-i="${i}"><td>${i+1}</td><td>${esc(l.name)}</td><td>${l.q}</td><td>${l.p}</td><td>${(l.q*l.p).toFixed(2)}</td></tr>`).join('');calc()}
$('#lines').onclick=e=>{const r=e.target.closest('tr');if(r){selRow=+r.dataset.i;lines()}};
function addLine(){const it=D.items.find(x=>x.id==$('#item').value);const q=+$('#qty').value;if(!it||q<=0)return;
 const ex=cur.find(l=>l.id==it.id);ex?ex.q+=q:cur.push({id:it.id,name:it.name,p:it.cprice>0?it.cprice:it.price,q});$('#qty').value=1;selRow=cur.length-1;lines()}
$('#add').onclick=addLine;
$('#qty').onkeydown=e=>{if(e.key=='Enter')addLine()};
$('#disc').oninput=calc;$('#dtype').onchange=calc;
function newScreen(){cur=[];selRow=-1;$('#disc').value=0;$('#invno').textContent='فاتورة رقم '+D.next;$('#invdate').textContent=new Date().toLocaleString('ar-EG');lines();show('inv')}
function delRow(){if(selRow<0||!cur[selRow])return;cur.splice(selRow,1);selRow=-1;lines()}
function printHTML(inv){const c=D.custs.find(x=>x.id==inv.cust),r=D.reps.find(x=>x.id==inv.rep),P=PW[paper]||PW[80],by=inv.by||(me&&me.name)||'';
 $('#pt').innerHTML=`<div class="rc" style="width:${P[0]};font-size:${P[1]}"><div class="rc-h">عالم السباكة</div><div class="rc-s">فاتورة رقم ${inv.no}</div><div class="rc-s">${new Date(inv.at).toLocaleString('ar-EG')}</div>
 <div class="rc-s">العميل: ${esc(c?c.name:(inv.cn||''))}</div><div class="rc-s">المندوب: ${esc(r?r.name:(inv.rn||''))}${by?' — الكاشير: '+esc(by):''}</div><hr>
 ${inv.lines.map(l=>`<div class="rc-i"><div>${esc(l.name)}</div><div class="rc-r"><span>${l.q} × ${l.p}</span><span>${(l.q*l.p).toFixed(2)}</span></div></div>`).join('')}<hr>
 <div class="rc-r"><span>الإجمالي</span><span>${inv.sub.toFixed(2)}</span></div><div class="rc-r"><span>الخصم</span><span>${inv.dv.toFixed(2)}</span></div>
 <div class="rc-r rc-t"><span>الصافي</span><span>${inv.net.toFixed(2)} ج.م</span></div><hr><div class="rc-s">شكراً لزيارتكم</div></div>`}
function doPrint(inv){if(inv)printHTML(inv);else if(!cur.length)return;else{const t=calc();printHTML({no:D.next,at:Date.now(),cust:$('#cust').value,rep:$('#rep').value,lines:cur,sub:t.s,dv:t.dv,net:t.net})}
 try{window.print()}catch(e){}}
async function saveInv(pr){if(!cur.length){alert('الفاتورة فارغة');return}
 const t=calc();const inv={by:me.name,cn:($('#cust').selectedOptions[0]||{}).text||'',rn:($('#rep').selectedOptions[0]||{}).text||'',no:D.next,at:Date.now(),cust:+$('#cust').value,rep:+$('#rep').value,lines:JSON.parse(JSON.stringify(cur)),sub:t.s,dv:t.dv,net:t.net};
 D.invs.push(inv);D.next++;save();
 const name='invoice-'+inv.no+'.json',txt=JSON.stringify(inv,null,2);
 if(dirH){try{const f=await dirH.getFileHandle(name,{create:true});const w=await f.createWritable();await w.write(txt);await w.close()}catch(e){dl(name,txt)}}else dl(name,txt);
 if(pr)doPrint(inv);newScreen()}
function dl(n,t){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function day(){const d=$('#dday').value;const L=D.invs.filter(i=>new Date(i.at).toLocaleDateString('en-CA')==d||new Date(i.at).toISOString().slice(0,10)==d);const adm=me&&me.role=='admin';
 $('#dbody').innerHTML=L.map(i=>`<tr data-no="${i.no}" class="${i.no==jsel?'sel':''}"><td>${i.no}</td><td>${new Date(i.at).toLocaleTimeString('ar-EG')}</td><td>${esc((D.custs.find(x=>x.id==i.cust)||{}).name||i.cn||'')}</td><td>${esc((D.reps.find(x=>x.id==i.rep)||{}).name||i.rn||'')}</td><td>${i.net.toFixed(2)}</td><td><button data-jv="${i.no}">عرض</button> ${adm?`<button class="d" data-jd="${i.no}">حذف</button>`:''}</td></tr>`).join('');
 $('#dtot').textContent='عدد: '+L.length+' — الإجمالي: '+L.reduce((a,i)=>a+i.net,0).toFixed(2)+' ج.م';
 document.querySelectorAll('#dbody tr').forEach(r=>r.onclick=()=>{jsel=+r.dataset.no;day()});
 document.querySelectorAll('[data-jv]').forEach(b=>b.onclick=e=>{e.stopPropagation();showJ(+b.dataset.jv)});
 document.querySelectorAll('[data-jd]').forEach(b=>b.onclick=e=>{e.stopPropagation();delInv(+b.dataset.jd)})}
function showJ(no){const el=$('#jinv');el.hidden=false;invDetail(no,'#jinv');el.scrollIntoView({behavior:'smooth'})}
function delInv(no){if(!me||me.role!='admin'){alert('حذف اليوميات من صلاحية المدير');return}if(!no){alert('اختر فاتورة أولاً');return}if(!confirm('حذف الفاتورة رقم '+no+'؟'))return;slog('حذف فاتورة','رقم '+no);D.invs=D.invs.filter(i=>i.no!=no);jsel=null;$('#jinv').hidden=true;save();day()}
$('#dday').value=new Date().toLocaleDateString('en-CA');$('#dday').onchange=day;
function stats(){$('#stats').textContent=`الأصناف: ${D.items.length} — العملاء: ${D.custs.length} — المندوبون: ${D.reps.length} — الفواتير: ${D.invs.length} — الحجم: ${(JSON.stringify(D).length/1024).toFixed(1)} ك.ب`}
$('#pick').onclick=async()=>{if(!window.showDirectoryPicker){alert('المتصفح لا يدعم اختيار مجلد. سيتم تنزيل نسخة الفاتورة إلى مجلد التنزيلات.');return}
 try{dirH=await showDirectoryPicker({mode:'readwrite'});$('#folder').textContent='المجلد: '+dirH.name}catch(e){}};
$('#exp').onclick=()=>{const{users,recovery,rsalt,...rest}=D;slog('تصدير نسخة احتياطية');dl('alam-alsabaka-backup.json',JSON.stringify(rest))};
$('#imp').onchange=e=>{const f=e.target.files[0];if(!f)return;if(!me||me.role!='admin'){alert('الاستيراد من صلاحية المدير');e.target.value='';return}
 const r=new FileReader();r.onload=()=>{try{const ou=D.users,orc=D.recovery,ors=D.rsalt,osec=D.sec;const n=JSON.parse(r.result);if(typeof n!='object'||!n)throw 0;D=n;D.users=ou;D.recovery=orc;D.rsalt=ors;D.sec=osec;
  ['items','custs','reps','invs'].forEach(k=>{if(!Array.isArray(D[k]))D[k]=[]});if(!D.next)D.next=1;slog('استيراد نسخة احتياطية');save();opts();stats();alert('تم الاستيراد')}catch(x){alert('ملف غير صالح')}};r.readAsText(f)};
$('#bnew').onclick=newScreen;$('#bsave').onclick=()=>saveInv(false);$('#bsp').onclick=()=>saveInv(true);$('#bprint').onclick=()=>doPrint();$('#bdel').onclick=delRow;
document.addEventListener('keydown',e=>{if(!me)return;const k=e.key;
 if(e.altKey&&(k=='5'||e.code=='Digit5')){e.preventDefault();show('day');return}
 const map={F3:()=>{show('inv');$('#qty').focus();$('#qty').select()},F4:()=>{show('disc');$('#disc').focus();$('#disc').select()},F5:newScreen,F7:()=>doPrint(),F8:()=>saveInv(e.shiftKey),F9:()=>show('reps'),F10:()=>show('items'),F11:()=>show('custs')};
 if(map[k]){e.preventDefault();map[k]();return}
 if(k=='Delete'&&!['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();if(tab=='inv')delRow();else if(['items','custs','reps'].includes(tab))delDir(tab,dsel);else if(tab=='day')delInv(jsel)}});
const PW={'80':['72mm','12px'],'58':['48mm','10.5px'],'a4':['190mm','15px']};
let paper='80';try{paper=localStorage.getItem('alsb_paper')||'80'}catch(e){}
$('#paper').value=paper;$('#paper').onchange=e=>{paper=e.target.value;try{localStorage.setItem('alsb_paper',paper)}catch(x){}};
if($('#isf'))$('#isf').oninput=()=>opts();
$('#jdel').onclick=()=>delInv(jsel);$('#jview').onclick=()=>jsel?showJ(jsel):alert('اختر فاتورة أولاً');
$('#addc').onclick=()=>{const n=$('#nc').value.trim();if(!n)return;const c={id:Date.now(),name:n,phone:$('#ncp').value.trim()};D.custs.push(c);save();opts();$('#cust').value=c.id;$('#nc').value=$('#ncp').value=''};
$('#nc').onkeydown=e=>{if(e.key=='Enter')$('#addc').click()};
const mem={};
const SS={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return mem[k]||null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){mem[k]=v}},del:k=>{try{sessionStorage.removeItem(k)}catch(e){delete mem[k]}}};
let me=null,idleT=null,pend=null;
const enc=new TextEncoder(),IDLE=15*60000,LK='alsb_lock';
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function legacy(s){const t='alsb:'+s;if(window.crypto&&crypto.subtle)return hex(await crypto.subtle.digest('SHA-256',enc.encode(t)));let h=5381;for(const c of t)h=(h*33^c.charCodeAt(0))>>>0;return'x'+h}
const newSalt=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
async function pb(s,salt){if(!(window.crypto&&crypto.subtle))return'f'+await legacy(salt+s);const k=await crypto.subtle.importKey('raw',enc.encode(s),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:150000},k,256))}
async function setPw(u,p){u.salt=newSalt();u.hash=await pb(p,u.salt)}
async function chkPw(u,p){if(u.salt)return u.hash==await pb(p,u.salt);if(u.hash==await legacy(p)){await setPw(u,p);save();return true}return false}
async function setRec(p){D.rsalt=newSalt();D.recovery=await pb(p,D.rsalt)}
async function chkRec(p){if(D.rsalt)return D.recovery==await pb(p,D.rsalt);if(D.recovery==await legacy(p)){await setRec(p);save();return true}return false}
function slog(ev,d,u){D.sec=D.sec||[];D.sec.push({at:Date.now(),u:u||(me&&me.name)||'-',ev,d:d||''});if(D.sec.length>500)D.sec.splice(0,D.sec.length-500);save()}
async function initAuth(){if(!D.users||!D.users.length){const u={id:1,name:'admin',role:'admin'};await setPw(u,'admin123');D.users=[u]}if(!D.recovery)await setRec('123456');D.sec=D.sec||[];save()}
const lk=()=>{try{return JSON.parse(localStorage.getItem(LK))||{n:0,until:0}}catch(e){return{n:0,until:0}}};
const lkSet=o=>{try{localStorage.setItem(LK,JSON.stringify(o))}catch(e){}};
function lockedMsg(){const s=lk();return s.until>Date.now()?'تم قفل الدخول مؤقتاً بسبب محاولات فاشلة. حاول بعد '+Math.ceil((s.until-Date.now())/60000)+' دقيقة':''}
function fail(what,name){const s=lk();s.n++;if(s.n%5==0){const m=Math.min(5*2**(s.n/5-1),60);s.until=Date.now()+m*60000;slog('قفل مؤقت','لمدة '+m+' دقيقة','-')}lkSet(s);slog(what,'الاسم: '+String(name).slice(0,40),'-')}
function touch(){clearTimeout(idleT);if(me)idleT=setTimeout(()=>lock(1),IDLE)}
['click','keydown','mousemove','touchstart'].forEach(ev=>document.addEventListener(ev,touch,{passive:true}));
function lock(why){if(me)slog(why?'خروج تلقائي (عدم نشاط)':'تسجيل خروج');me=null;pend=null;$('#cform').hidden=true;$('#rform').hidden=true;$('#lform').hidden=false;clearTimeout(idleT);SS.del('alsb_user');document.body.classList.add('lock');$('#lp').value='';$('#lmsg').textContent=why?'تم تسجيل الخروج تلقائياً لعدم النشاط':''}
function enter(u){me=u;SS.set('alsb_user',u.name);document.body.classList.remove('lock');$('#who').textContent=' — '+u.name+(u.role=='admin'?' (مدير)':'');
 document.querySelectorAll('[data-t="users"],[data-t="sec"]').forEach(b=>b.hidden=u.role!='admin');touch();newScreen();show('home')}
async function doLogin(){try{await doLogin2()}catch(e){$('#lmsg').textContent='حدث خطأ: '+(e&&e.message||e)}}
async function doLogin2(){const m=lockedMsg();if(m){$('#lmsg').textContent=m;return}
 const name=$('#lu').value.trim(),pw=$('#lp').value,u=D.users.find(x=>x.name==name);
 if(u&&await chkPw(u,pw)){lkSet({n:0,until:0});slog('دخول ناجح','',u.name);
  const needP=pw=='admin123',needR=u.role=='admin'&&await chkRec('123456');
  if(needP||needR){pend=u;$('#cn1').hidden=$('#cn2').hidden=!needP;$('#cr').hidden=!needR;$('#lform').hidden=true;$('#cform').hidden=false;return}
  enter(u)}
 else{fail('فشل دخول',name);const s=lk();$('#lmsg').textContent=lockedMsg()||('اسم المستخدم أو كلمة المرور غير صحيحة. المحاولات المتبقية قبل القفل: '+(5-(s.n%5)))}}
$('#cbtn').onclick=async()=>{const u=pend;if(!u)return;const a=$('#cn1').value,b=$('#cn2').value,r=$('#cr').value,np=!$('#cn1').hidden,nr=!$('#cr').hidden;
 if(np&&(a.length<6||a=='admin123'||a!=b)){$('#cmsg').textContent='كلمة المرور 6 أحرف على الأقل، وغير الافتراضية، والتأكيد مطابق';return}
 if(nr&&(r.length<6||r=='123456')){$('#cmsg').textContent='رمز الاسترجاع 6 أحرف على الأقل وغير الافتراضي';return}
 if(np){await setPw(u,a);slog('تغيير كلمة المرور الافتراضية','',u.name)}if(nr){await setRec(r);slog('تغيير رمز الاسترجاع الافتراضي','',u.name)}
 save();pend=null;$('#cform').hidden=true;$('#lform').hidden=false;['cn1','cn2','cr'].forEach(x=>$('#'+x).value='');$('#cmsg').textContent='';enter(u)};
$('#lshow').onchange=e=>{$('#lp').type=e.target.checked?'text':'password'};
['lu','lp'].forEach(id=>$('#'+id).addEventListener('input',()=>{$('#lmsg').textContent=/[\u0600-\u06FF]/.test($('#'+id).value)?'لغة الكيبورد عربي. غيّرها إلى English ثم أعد الكتابة':''}));
$('#lbtn').onclick=doLogin;$('#lp').onkeydown=e=>{if(e.key=='Enter')doLogin()};$('#logout').onclick=()=>lock();
$('#lforgot').onclick=e=>{e.preventDefault();$('#lform').hidden=true;$('#rform').hidden=false};
$('#rback').onclick=()=>{$('#rform').hidden=true;$('#lform').hidden=false};
$('#rbtn').onclick=async()=>{const m=lockedMsg();if(m){$('#rmsg').textContent=m;return}
 const n=$('#fu').value.trim(),u=D.users.find(x=>x.name==n&&x.role=='admin');
 if(!u||!await chkRec($('#fc').value)){fail('فشل استرجاع كلمة المرور',n);$('#rmsg').textContent=lockedMsg()||'بيانات المدير أو رمز الاسترجاع غير صحيحة';return}
 if($('#fp').value.length<6){$('#rmsg').textContent='كلمة المرور 6 أحرف على الأقل';return}
 lkSet({n:0,until:0});await setPw(u,$('#fp').value);save();slog('إعادة كلمة مرور المدير برمز الاسترجاع','',u.name);$('#fc').value=$('#fp').value='';$('#rmsg').textContent='';$('#rback').onclick();$('#lmsg').textContent='تمت إعادة كلمة المرور، سجّل الدخول'};
function users(){$('#ubody').innerHTML=D.users.map(u=>`<tr><td>${esc(u.name)}</td><td>${u.role=='admin'?'مدير':'موظف'}</td><td><button data-rs="${u.id}">إعادة كلمة المرور</button> ${u.id!=me.id?`<button class="d" data-ud="${u.id}">حذف</button>`:''}</td></tr>`).join('');
 document.querySelectorAll('[data-rs]').forEach(b=>b.onclick=async()=>{const u=D.users.find(x=>x.id==b.dataset.rs),p=prompt('كلمة المرور الجديدة للمستخدم '+u.name);if(!p)return;if(p.length<6){alert('6 أحرف على الأقل');return}await setPw(u,p);save();slog('إعادة كلمة مرور','المستخدم: '+u.name);alert('تمت إعادة كلمة المرور')});
 document.querySelectorAll('[data-ud]').forEach(b=>b.onclick=()=>{const u=D.users.find(x=>x.id==b.dataset.ud);if(u.role=='admin'&&D.users.filter(x=>x.role=='admin').length<2){alert('لا يمكن حذف المدير الوحيد');return}if(confirm('حذف الحساب '+u.name+'؟')){slog('حذف حساب',u.name);D.users=D.users.filter(x=>x!=u);save();users()}})}
$('#nadd').onclick=async()=>{if(!me||me.role!='admin')return;const n=$('#nu').value.trim(),p=$('#np').value;if(!n||p.length<6){alert('أدخل اسم مستخدم وكلمة مرور (6 أحرف على الأقل)');return}
 if(D.users.some(x=>x.name==n)){alert('اسم المستخدم موجود');return}const u={id:Date.now(),name:n,role:$('#nr').value};await setPw(u,p);D.users.push(u);save();slog('إضافة حساب',n+' ('+(u.role=='admin'?'مدير':'موظف')+')');$('#nu').value=$('#np').value='';users()};
$('#cpb').onclick=async()=>{const p=$('#cp').value;if(p.length<6){alert('6 أحرف على الأقل');return}await setPw(me,p);save();slog('تغيير كلمة المرور');$('#cp').value='';alert('تم تغيير كلمة المرور')};
$('#rcb').onclick=async()=>{if(!me||me.role!='admin')return;const p=$('#rcn').value;if(p.length<6){alert('6 أحرف على الأقل');return}await setRec(p);save();slog('تغيير رمز الاسترجاع');$('#rcn').value='';alert('تم حفظ رمز الاسترجاع')};
const badCount=()=>(D.sec||[]).filter(x=>x.at>Date.now()-864e5&&/فشل|قفل/.test(x.ev)).length;
function secView(){const L=(D.sec||[]).slice().reverse();$('#secsum').textContent='محاولات فاشلة أو قفل خلال 24 ساعة: '+badCount()+' — إجمالي الأحداث: '+L.length;
 $('#sbody').innerHTML=L.map(x=>`<tr><td>${new Date(x.at).toLocaleString('ar-EG')}</td><td>${esc(x.u)}</td><td>${esc(x.ev)}</td><td>${esc(x.d)}</td></tr>`).join('')}
function homeSec(){const el=$('#homesec');if(!me||me.role!='admin'){el.textContent='';return}const b=badCount();el.textContent=b?'⚠️ تنبيه أمني: '+b+' محاولة دخول فاشلة أو قفل خلال آخر 24 ساعة — راجع سجل الأمان':'🛡️ لا توجد محاولات مشبوهة خلال آخر 24 ساعة'}
$('#sexp').onclick=()=>dl('security-log.json',JSON.stringify(D.sec||[],null,2));
$('#sclr').onclick=()=>{if(!me||me.role!='admin'||!confirm('مسح سجل الأمان؟'))return;D.sec=[];slog('مسح سجل الأمان');secView()};
let stOk=true;try{localStorage.setItem('_t','1');localStorage.removeItem('_t')}catch(e){stOk=false}
opts();(async()=>{await initAuth();if(!D.catalogLoaded){try{loadCatalog()}catch(e){$('#lmsg').textContent='خطأ تحميل الأصناف: '+e.message}}if(!stOk)$('#lmsg').textContent='تنبيه: المتصفح يمنع حفظ البيانات، افتح الموقع من متصفح كروم أو إيدج مباشرة.';const u=D.users.find(x=>x.name==SS.get('alsb_user'));u?enter(u):lock()})();
