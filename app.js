// Change this one value when a new YOUSSEF-ISLAND release is published.
const DOWNLOAD_URL = 'https://github.com/sidwsliem1-lgtm/Youssef-Island-Versions/releases/download/v2.0.0/Youssef-Island-Setup-2.0.0.exe';

const modes = {
  home: {name:'المساحة الرئيسية', icon:'☾', topTitle:'الطقس الآن', topText:'24° · سماء صافية', bottomTitle:'جلسة تركيز', bottomText:'25 دقيقة متبقية', hint:'هذه هي الجزيرة عندما لا تحتاج إلا للحضور.', note:'تظهر الجزيرة عند الحاجة، وتنسحب عندما تنتهي اللحظة.'},
  focus: {name:'وقت التركيز', icon:'◉', topTitle:'جلسة تركيز', topText:'25:00 · ابدأ الآن', bottomTitle:'إشعار هادئ', bottomText:'لا شيء سيقاطعك', hint:'مساحتك الآن محمية من الضجيج.', note:'وقت قصير من التركيز يصنع مساحة أطول لنفسك.'},
  downloads: {name:'التنزيلات', icon:'↓', topTitle:'Youssef Downloads', topText:'سرعة 8.4 MB/s', bottomTitle:'ملف جديد', bottomText:'يكتمل خلال 00:42', hint:'كل شيء يتحرك أمامك، دون نافذة إضافية.', note:'تابع التنزيلات من مكان واحد، بهدوء.'},
  prayer: {name:'الصلاة والذكر', icon:'☾', topTitle:'الصلاة القادمة', topText:'العصر · بعد 01:18', bottomTitle:'ورد اليوم', bottomText:'أكملت 3 من 5', hint:'تذكير رقيق باللحظة التي تستحق حضورك.', note:'للأوقات المهمة صوت هادئ داخل يومك.'},
  weather: {name:'الطقس والنظام', icon:'☼', topTitle:'الطقس الآن', topText:'24° · سماء صافية', bottomTitle:'حالة النظام', bottomText:'البطارية 87% · الشبكة جيدة', hint:'قراءة سريعة لما يحدث حولك وداخل جهازك.', note:'معلومة واحدة جيدة أفضل من لوحة مزدحمة.'},
  alerts: {name:'التنبيهات', icon:'✦', topTitle:'رسالة من أحمد', topText:'هل نبدأ الاجتماع؟', bottomTitle:'تذكير الماء', bottomText:'حان وقت الكوب التالي', hint:'التنبيه يظهر حين يكون ظهوره مفيدًا فقط.', note:'إشعارات تعرف متى تتكلم ومتى تصمت.'}
};

const $ = (selector) => document.querySelector(selector);
function selectMode(key) {
  const item = modes[key]; if (!item) return;
  document.querySelectorAll('.mode').forEach(btn => btn.classList.toggle('active', btn.dataset.mode === key));
  $('#modeName').textContent = item.name; $('#coreIcon').textContent = item.icon;
  $('#cardTopTitle').textContent = item.topTitle; $('#cardTopText').textContent = item.topText;
  $('#cardBottomTitle').textContent = item.bottomTitle; $('#cardBottomText').textContent = item.bottomText;
  $('#simHint').textContent = item.hint; $('#modeNote').textContent = item.note;
  $('#cardTop').animate([{transform:'translateY(8px) rotate(3deg)',opacity:.35},{transform:'translateY(0) rotate(3deg)',opacity:1}],{duration:260,easing:'ease-out'});
}

document.querySelectorAll('[data-download]').forEach(link => { link.href = DOWNLOAD_URL; link.target = '_blank'; link.rel = 'noopener'; });
document.querySelectorAll('.mode').forEach(btn => btn.addEventListener('click', () => selectMode(btn.dataset.mode)));
const clock = () => { const d = new Date(); $('#coreTime').textContent = d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit',hour12:false}); };
clock(); setInterval(clock, 30000);
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.style.animationPlayState = 'running'; observer.unobserve(entry.target); } }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => { el.style.animationPlayState = 'paused'; observer.observe(el); });
