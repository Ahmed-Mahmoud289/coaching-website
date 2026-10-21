/* Intake form inside the client account (used by app.html). Needs: CP, sb, L, t, $, esc, today, fd, card */
(function(){
var COACH="201018430343",YN=[["yes","نعم","Yes"],["no","لا","No"]],PH=[["front","من الأمام","Front"],["side","من الجانب","Side"],["back","من الخلف","Back"]],PF={};
function q(id,ar,en,o){o=o||{};o.id=id;o.ar=ar;o.en=en;o.k=o.k||"text";return o}
function yn(id,ar,en){return q(id,ar,en,{k:"radio",o:YN,sp:1})}
var S=[{ar:"بياناتك",en:"Your details",f:[
q("age","العمر","Age",{k:"number"}),
q("gender","النوع","Gender",{k:"radio",o:[["m","ذكر","Male"],["f","أنثى","Female"]]}),
q("wt","الوزن (كجم)","Weight (kg)",{k:"number"}),q("ht","الطول (سم)","Height (cm)",{k:"number"}),
q("tt","ما هو وقت التدريب المفضل لديك؟","What is your favourite training time?")]},
{ar:"أولاً: التاريخ الصحي والقيود البدنية",en:"1. Medical history and physical limits",f:[
yn("inj","هل تعاني من أي إصابات سابقة أو مزمنة (خاصة في الظهر أو الركبة أو المفاصل)؟","Do you have any previous or ongoing injuries (especially back, knee or joints)?"),
yn("chr","هل لديك أي أمراض مزمنة مثل (السكر، الضغط، أمراض القلب)؟","Do you have any chronic illness (for example diabetes, blood pressure, heart disease)?"),
yn("sur","هل قمت بأي عمليات جراحية خلال آخر عامين؟","Have you had any surgery in the last two years?"),
yn("med","هل تتناول أي أدوية بشكل مستمر؟","Are you taking any medication regularly?"),
yn("vit","هل تتناول حالياً أي فيتامينات؟ (لو نعم، اذكر الأسماء والجرعات)","Are you currently taking any vitamins? (If yes, list the names and doses)"),
yn("sup","هل تتناول حالياً أي مكملات غذائية (مثل البروتين أو الكرياتين أو الأحماض الأمينية)؟ (لو نعم، اذكر الأسماء والجرعات)","Are you currently taking any supplements (for example protein, creatine, amino acids)? (If yes, list the names and doses)"),
yn("pastsup","هل سبق أن استخدمت فيتامينات أو مكملات غذائية في الماضي؟ (لو نعم، اذكر ما استخدمته)","Have you used vitamins or supplements in the past? (If yes, list what you used)"),
q("preg","خاص بالسيدات: هل يوجد حمل حالي؟ أو كانت هناك ولادة خلال الأشهر الماضية؟","For women: are you pregnant, or have you given birth in the past months?",{k:"radio",o:YN,sp:1,fem:1}),
yn("smk","هل أنت مدخن؟","Do you smoke?"),
q("diz","هل شعرت بدوخة أو عدم اتزان أثناء التمرين أو خلال اليوم؟ وهل تكرر ذلك؟","Have you felt dizzy or unbalanced during training or in the day? Does it repeat?",{k:"area"})]},
{ar:"ثانياً: الأهداف والدوافع",en:"2. Goals and motivation",f:[
q("goal","ما هو هدفك الرئيسي؟","What is your main goal?",{k:"check",o:[["fat","خسارة الدهون","Losing fat"],["mus","بناء العضلات","Gaining muscle"],["fit","تحسين اللياقة العامة","Improving fitness"],["hea","تحسين الصحة العامة","Improving general health"],["shape","تحسين شكل الجسم","Improving body shape"],["rehab","تأهيل من إصابة","Injury rehabilitation"]]}),
q("gt","كم من الوقت ترغب في تحقيق هذا الهدف؟","How long do you want to take to reach this goal?"),
q("imp","على مقياس من 1 إلى 10، ما مدى أهمية تحقيق هذا الهدف بالنسبة لك؟","On a scale of 1 to 10, how important is this goal to you?",{k:"scale"}),
q("chal","ما هي أكبر التحديات التي منعتك من الوصول لهدفك في الماضي؟","What are the biggest challenges that stopped you reaching your goal in the past?",{k:"area"}),
q("og","اشرح هدفك بالتفصيل","Explain your goal in detail",{k:"area"})]},
{ar:"ثالثاً: الخبرة التدريبية السابقة",en:"3. Training experience",f:[
q("last","متى آخر مرة ذهبت فيها إلى الجيم؟","When did you last go to the gym?"),
q("long","كم كانت أطول مدة استمررت فيها؟","What is the longest period you kept training?"),
yn("oth","هل مارست أي رياضة من قبل غير الجيم (مثل كرة القدم أو الكاراتيه أو السباحة)؟ (لو نعم، اذكر الرياضة والمدة)","Have you played or practised any sport before, other than the gym (for example football, karate, swimming)? (If yes, name the sport and for how long)"),
q("like","ما هي التمارين التي تستمتع بها؟","Which exercises do you enjoy?",{k:"area"}),
q("avoid","ما هي التمارين التي تتجنبها أو لا تحبها؟","Which exercises do you avoid or dislike?",{k:"area"}),
q("cur","كم يوماً في الأسبوع تتمرن حالياً؟ وما هي الأيام؟","How many days a week do you train now, and which days?"),
q("days","كم يوماً في الأسبوع تستطيع الالتزام بالتدريب فعلياً؟","How many days a week can you realistically commit to training?"),
q("dur","ما هي المدة المتاحة لك للحصة التدريبية (بالدقائق)؟","How much time do you have for each session (minutes)?")]},
{ar:"رابعاً: نمط الحياة والتغذية",en:"4. Lifestyle and nutrition",f:[
q("work","ما هي طبيعة عملك؟","What is the nature of your work?",{k:"radio",o:[["desk","مكتبي (ساعات طويلة)","Desk job, long hours"],["move","يتطلب حركة مستمرة","Constant movement"],["phys","مجهود بدني عالٍ","High physical effort"]]}),
q("act","مستوى نشاطك خلال اليوم","Your activity level during the day",{k:"radio",o:[["low","منخفض","Low"],["mid","متوسط","Medium"],["high","مرتفع","High"]]}),
q("slp","كم عدد ساعات نومك اليومية في المتوسط؟ وهل تعاني من تقطع في النوم؟","How many hours do you sleep on average? Do you wake up during the night?"),
q("eat","اشرح باختصار عاداتك في الأكل على مدار اليوم، وكم وجبة تتناول؟","Briefly describe your eating habits through the day. How many meals do you eat?",{k:"area"}),
q("rt","اشرح باختصار روتينك اليومي المعتاد","Briefly describe your usual daily routine",{k:"area"}),
q("dt","هل اتبعت نظاماً غذائياً من قبل؟ وهل حققت به نتيجة مرضية؟ وكم المدة التي التزمت فيها؟","Have you followed a diet before? Were the results good? How long did you stick to it?",{k:"area"}),
q("dp","هل لديك مشاكل تمنعك من الالتزام بالنظام الغذائي؟","Do you have problems that stop you following a diet?",{k:"area"}),
q("fat","ما هي أكثر المناطق في جسمك احتفاظاً بالدهون؟","Which areas of your body hold the most fat?"),
yn("all","هل لديك حساسية من أي أطعمة؟","Do you have any food allergies?"),
q("pro","ما هي مصادر البروتين المفضلة لديك؟","What are your favourite protein sources?"),
q("car","ما هي مصادر الكربوهيدرات المفضلة لديك؟","What are your favourite carbohydrate sources?"),
q("fats","ما هي مصادر الدهون المفضلة لديك؟","What are your favourite fat sources?"),
q("junk","هل أنت معتاد على نوع معين من الطعام غير الصحي أو الوجبات السريعة؟","Are you used to any particular unhealthy food or fast food?",{k:"area"}),
q("caf","هل تتناول كميات كبيرة من المنبهات أو المشروبات التي تحتوي على كافيين؟ وكم عددها؟","Do you drink a lot of stimulants or caffeinated drinks? How many?")]}];

var st=document.createElement("style");
st.textContent=".iq .q{margin-bottom:16px}.iq .ql{font-weight:700;margin-bottom:8px}.iq .req{color:var(--red)}.iq .ch{display:flex;flex-wrap:wrap;gap:8px}.iq .c{position:relative}.iq .c input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}.iq .c>span{display:block;padding:10px 16px;border:2px solid var(--line);border-radius:24px;background:#0f0f12;min-height:44px}.iq .c input:checked+span{background:var(--red);border-color:var(--red)}.iq .c input:focus-visible+span{outline:3px solid #fff;outline-offset:2px}.iq .spx{margin-top:8px}.iq .ph{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.iq .ph label{aspect-ratio:3/4;border:2px dashed var(--line);border-radius:10px;display:grid;place-items:center;text-align:center;color:var(--mu);font-size:14px;cursor:pointer;overflow:hidden;position:relative;background-size:cover;background-position:center}.iq .ph label.has{border-style:solid;border-color:var(--ok);color:#fff}.iq .ph input{position:absolute;opacity:0;inset:0;width:100%;height:100%;cursor:pointer}.iq .cons{display:flex;gap:10px;align-items:flex-start;margin:10px 0}.iq .cons input{width:24px;height:24px;margin-top:3px;accent-color:var(--red);flex:none;min-height:0}.iqa{padding:8px 0;border-top:1px dashed var(--line)}.iqa .mu{margin-bottom:2px}.iqa div:last-child{white-space:pre-wrap;word-break:break-word}";
document.head.appendChild(st);

function opt(id,type,o){return'<label class="c"><input type="'+type+'" name="'+id+'" value="'+o[0]+'"><span>'+o[L=="ar"?1:2]+'</span></label>'}
function ctl(f){var i=f.id,k=f.k;
if(k=="radio")return'<div class="ch">'+f.o.map(function(o){return opt(i,"radio",o)}).join("")+'</div>'+(f.sp?'<textarea class="spx" name="'+i+'_sp" hidden></textarea>':"");
if(k=="check")return'<div class="ch">'+f.o.map(function(o){return opt(i,"checkbox",o)}).join("")+'</div>';
if(k=="area")return'<textarea name="'+i+'"></textarea>';
if(k=="scale")return'<select name="'+i+'"><option value=""></option>'+[1,2,3,4,5,6,7,8,9,10].map(function(n){return'<option>'+n+'</option>'}).join("")+'</select>';
return'<input type="'+(k=="number"?"number":"text")+'" name="'+i+'"'+(k=="number"?' inputmode="decimal"':"")+' autocomplete="off">'}
function ans(f,a,l){var v=a[f.id];if(v==null||v==="")return"";var s;
if(f.o)s=[].concat(v).map(function(x){var m=f.o.filter(function(z){return z[0]==x})[0];return m?m[l=="ar"?1:2]:x}).join(", ");else s=String(v);
if(f.sp&&a[f.id+"_sp"])s+=" ("+a[f.id+"_sp"]+")";return s}
function sumTxt(a,l,name,phone){var r=[(l=="ar"?"نموذج بيانات العميل":"Client intake form")+" - "+name+(phone?" - "+phone:"")+" - "+today()];
S.forEach(function(s){var rows=[];s.f.forEach(function(f){var s2=ans(f,a,l);if(s2)rows.push(f[l]+"\n"+s2)});if(rows.length)r.push("\n== "+s[l]+" ==\n"+rows.join("\n"))});return r.join("\n")}
function snap(){var o={};document.querySelectorAll("#iqf [name]").forEach(function(e){if(e.type=="radio"||e.type=="checkbox"){if(e.checked)(o[e.name]=o[e.name]||[]).push(e.value)}else if(e.value&&!e.hidden)o[e.name]=e.value});
Object.keys(o).forEach(function(k){if(/_sp$/.test(k)===false&&Array.isArray(o[k])&&document.querySelector('#iqf [name="'+k+'"]').type=="radio")o[k]=o[k][0]});return o}
function sync(){var a=snap(),g=a.gender=="f";document.querySelectorAll("#iqf [data-fem]").forEach(function(d){d.hidden=!g});
document.querySelectorAll("#iqf .spx").forEach(function(x){var n=x.name.slice(0,-3);x.hidden=a[n]!="yes"})}
function say(m,e){var x=$("iqm");if(x){x.textContent=m;x.className=e?"err":"okm"}}

window.intake=function(){var C=CP,tb=$("tb");
if(C.intakeLoaded){draw();return}
tb.innerHTML='<p class="mu">...</p>';
sb.from("intake_forms").select("*").eq("client_id",C.cid).maybeSingle().then(function(r){
if(r.error){if(CP===C&&C.tab=="form")tb.innerHTML=card("",'<p class="err">'+t("تعذّر تحميل النموذج.","Could not load the form.")+'</p>');return}
C.intake=r.data?r.data.data:null;C.intakeAt=r.data?r.data.updated_at:null;C.intakeLoaded=1;if(CP===C&&C.tab=="form")draw()})};

function draw(){CP.admin?adminView():formView()}

function adminView(){var C=CP,a=C.intake,tb=$("tb");
if(!a){tb.innerHTML=card("",'<p class="mu">'+t("لم يملأ العميل النموذج بعد.","The client has not filled in the form yet.")+'</p>');return}
var h='<div class="row sb"><span class="okm">'+t("آخر تحديث: ","Last updated: ")+fd(C.intakeAt.slice(0,10))+'</span><button class="ghost" id="iqcp" type="button">'+t("نسخ الإجابات","Copy answers")+'</button></div>';
S.forEach(function(s){var rows=s.f.map(function(f){var v=ans(f,a,L);return v?'<div class="iqa"><div class="mu">'+esc(f[L])+'</div><div>'+esc(v)+'</div></div>':""}).join("");if(rows)h+=card(esc(s[L]),rows)});
tb.innerHTML=h;
$("iqcp").onclick=function(){var b=this,txt=sumTxt(a,L,C.p.full_name,C.p.phone);(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){b.textContent=t("تم النسخ \u2713","Copied \u2713")},function(){b.textContent=t("تعذّر النسخ","Could not copy")})}}

function formView(){var C=CP,tb=$("tb"),h='<div class="iq" id="iqf">';
h+=card(t("نموذج بيانات العميل","Client intake form"),'<p class="mu" style="margin:0">'+t("املأ البيانات بدقة ليتم تجهيز خطة التمرين والتغذية المناسبة لك. كل الأسئلة اختيارية.","Answer as accurately as you can so your training and nutrition plan fits you. All questions are optional.")+'</p>'+(C.intakeAt?'<p class="okm">'+t("تم إرسال النموذج بتاريخ ","Sent on ")+fd(C.intakeAt.slice(0,10))+t(". يمكنك تعديله وإعادة إرساله."," You can edit it and send it again.")+'</p>':""));
S.forEach(function(s){h+=card(esc(s[L]),s.f.map(function(f){return'<div class="q"'+(f.fem?' data-fem hidden':'')+'><div class="ql">'+esc(f[L])+'</div>'+ctl(f)+'</div>'}).join(""))});
h+=card(t("صور الجسم (اختيارية)","Body photos (optional)"),'<p class="mu">'+t("تساعدنا على معرفة نقطة البداية. صوّر بملابس مناسبة وإضاءة جيدة. لا تُرسل الصور إلا عندما تضغط زر إرسال الصور.","They show where you are starting from. Wear fitted clothes in good light. Photos are only sent when you tap the send photos button.")+'</p><div class="ph" id="iqph">'+PH.map(function(p){return'<label id="iqp-'+p[0]+'"'+(PF[p[0]]?' class="has"':"")+'><input type="file" accept="image/*" data-p="'+p[0]+'"><span>'+p[L=="ar"?1:2]+'</span></label>'}).join("")+'</div>');
h+=card("",'<label class="cons"><input type="checkbox" id="iqc"><span>'+t("أوافق على مشاركة هذه البيانات والصور مع المدرب لاستخدامها فقط في إعداد خطتي.","I agree to share this information and these photos with my coach, to be used only to prepare my plan.")+'</span></label><button class="main" id="iqs" type="button">'+t("1. حفظ وإرسال الإجابات للمدرب على واتساب","1. Save and send my answers to the coach on WhatsApp")+'</button><button class="main" style="background:var(--card);border:1px solid var(--line)" id="iqsp" type="button">'+t("2. إرسال صور الجسم","2. Send my body photos")+'</button><p id="iqm" class="okm" style="text-align:center;min-height:24px"></p>');
tb.innerHTML=h+'</div>';
var a=C.iqDraft||C.intake||{},p=C.p;
if(!C.iqDraft){if(a.age==null&&p.age)a=Object.assign({},a,{age:String(p.age)});if(a.gender==null&&p.gender)a=Object.assign({},a,{gender:p.gender=="female"?"f":"m"});if(a.wt==null&&p.weight_kg)a=Object.assign({},a,{wt:String(p.weight_kg)});if(a.ht==null&&p.height_cm)a=Object.assign({},a,{ht:String(p.height_cm)})}
document.querySelectorAll("#iqf [name]").forEach(function(e){var v=a[e.name];if(v==null)return;if(e.type=="radio"||e.type=="checkbox")e.checked=[].concat(v).indexOf(e.value)>-1;else e.value=v});
sync();
var F=$("iqf");function keep(){sync();C.iqDraft=snap()}F.addEventListener("input",keep);F.addEventListener("change",keep);
$("iqs").onclick=send;$("iqsp").onclick=sendPhotos;
$("iqph").addEventListener("change",function(e){var i=e.target,f=i.files&&i.files[0];if(!f)return;var k=i.dataset.p,im=new Image(),u=URL.createObjectURL(f);
im.onload=function(){var m=1400,s=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*s;c.height=im.height*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);
c.toBlob(function(bl){PF[k]=new File([bl],(C.p.full_name||"client").replace(/\s+/g,"_")+"_"+k+".jpg",{type:"image/jpeg"});var lb=$("iqp-"+k);lb.classList.add("has");lb.style.backgroundImage="url("+c.toDataURL("image/jpeg",.4)+")"},"image/jpeg",.82);URL.revokeObjectURL(u)};im.src=u})}

async function send(){var C=CP;if(!$("iqc").checked){say(t("يرجى الموافقة على مشاركة البيانات.","Please tick the agreement to share your data."),1);return}
var a=snap();if(!Object.keys(a).length){say(t("اكتب إجابة واحدة على الأقل.","Answer at least one question."),1);return}
var b=$("iqs");b.disabled=true;say(t("جارٍ الحفظ...","Saving..."));
var now=new Date().toISOString(),r=await sb.from("intake_forms").upsert({client_id:C.cid,data:a,updated_at:now},{onConflict:"client_id"});
if(r.error){b.disabled=false;say(t("تعذّر الحفظ. تحقق من الاتصال وحاول مرة أخرى.","Could not save. Check your connection and try again."),1);return}
C.intake=a;C.intakeAt=now;C.iqDraft=null;b.disabled=false;
var url="https://wa.me/"+COACH+"?text="+encodeURIComponent(sumTxt(a,L,C.p.full_name,C.p.phone));
say(t("تم الحفظ \u2713 اضغط إرسال في واتساب. ثم أرسل الصور بالزر الثاني.","Saved \u2713 Tap send in WhatsApp, then send your photos with the second button."));
var w=window.open(url,"_blank");if(!w)location.href=url}

function sendPhotos(){if(!$("iqc").checked){say(t("يرجى الموافقة على مشاركة البيانات.","Please tick the agreement to share your data."),1);return}
var fl=Object.keys(PF).map(function(k){return PF[k]});if(!fl.length){say(t("أضف صورة واحدة على الأقل.","Add at least one photo first."),1);return}
if(navigator.canShare&&navigator.canShare({files:fl})){navigator.share({files:fl}).then(function(){say(t("اختر واتساب ثم محادثة المدرب.","Choose WhatsApp, then the coach's chat."))}).catch(function(){})}
else say(t("متصفحك لا يدعم المشاركة. احفظ الصور وأرسلها للمدرب على واتساب يدوياً.","Your browser cannot share photos from here. Please save them and send them to the coach on WhatsApp by hand."),1)}
})();
