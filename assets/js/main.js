const API = '';

const t = {
  en: {
    'nav.services':'Services','nav.about':'About','nav.contact':'Contact','nav.getStarted':'Get Started',
    'hero.subtitle':'Engineering the Future, Together.','hero.cta':'Get Started',
    'services.title':'Services','services.description':'Select a service to see how Nebulous can help.',
    'services.software':'Software Development','services.cloud':'Cloud Solutions','services.ai':'AI Integration',
    'services.softwareShort':'Software apps for individuals and business, built fast and reliable.','services.cloudShort':'Cloud services and scalable hosting built for reliability.','services.aiShort':'AI systems that improve decisions and automate workflows.',
    'services.softwareDetail':'Nebulous builds complete software solutions: desktop and Android application packages, full-stack web platforms, and cloud-native services. We serve small projects with fast delivery and enterprise teams with secure, scalable architecture. Our process covers requirements, design, engineering, testing, and deployment. We also provide ongoing support and integrations so your systems stay reliable as you grow.',
    'services.cloudDetail':'We provide cloud infrastructure and managed services so you can focus on your product. Our offering includes VPS hosting, domain setup, storage and backup design, container and serverless deployment, monitoring, and incident response. We design for cost efficiency, uptime, and security, whether you are launching a new workload or migrating an existing one.',
    'services.aiDetail':'We integrate practical AI into your business: document understanding, recommendation systems, forecasting, automation workflows, and conversational assistants. We evaluate fit first, then deliver production-ready models, prompt pipelines, data prep, and monitoring. The goal is measurable impact: faster operations, lower cost, better customer experience, and decisions backed by data.',
    'services.readMore':'Learn more','services.showLess':'Show less',
    'about.title':'About Nebulous','about.tagline':'Navigating the Future, Defined by Innovation.',
    'about.p1':'At Nebulous, we believe that the most powerful solutions are those that simplify complexity. Based in Algeria and serving a global audience, we are a software and technology consultancy committed to architecting the digital infrastructure of tomorrow.',
    'about.p2':'We don\'t just build software; we engineer environments where businesses can expand, adapt, and thrive. From cloud-native applications to sophisticated AI-driven integrations, our work is the bridge between your current operations and your ultimate potential.',
    'signup.title':'Create your account','signup.subtitle':'Join Nebulous and start building the future.','signup.submit':'Sign up','signup.success':'Account created successfully.','signup.captchaHint':'Type the result of the sum above.',
    'contact.title':'Contact','contact.submit':'Send message','contact.success':'Thanks. Your message has been received.',
    'auth.login':'Log in','auth.email':'Email','auth.password':'Password','auth.submit':'Log in','auth.close':'Close','auth.social':'Or continue with','auth.noAccount':'Don\'t have an account?','auth.signupLink':'Sign up',
    'footer.privacy':'Privacy Policy','footer.terms':'Terms of Service','footer.cookieSettings':'Cookie Settings',
    'ai.subtitle':'Ask anything about our services.','ai.ask':'Ask',
    'cookie.text':'We use cookies to improve your experience. By continuing, you accept our <a href=\"#privacy\">Privacy Policy</a>.','cookie.accept':'Accept All','cookie.reject':'Reject All','cookie.manage':'Manage Preferences','cookie.title':'Cookie Preferences','cookie.essential':'Essential','cookie.marketing':'Marketing','cookie.analytics':'Analytics','cookie.save':'Save preferences',
    'terms.placeholder':'Placeholder terms and conditions text goes here. Replace with your full legal text.','privacy.placeholder':'Placeholder privacy policy text goes here. Replace with your full legal text.'
  },
  fr: {
    'nav.services':'Services','nav.about':'À propos','nav.contact':'Contact','nav.getStarted':'Commencer',
    'hero.subtitle':"Façonner l'avenir, ensemble.",'hero.cta':'Commencer',
    'services.title':'Services','services.description':'Select a service to see how Nebulous can help.',
    'services.software':'Développement logiciel','services.cloud':'Solutions cloud','services.ai':'Intégration IA',
    'services.softwareShort':'Packs logiciels et web pour particuliers et entreprises.','services.cloudShort':'Services cloud et hébergement scalable pensés pour la fiabilité.','services.aiShort':'Systèmes IA pour automatiser les flux et améliorer les décisions.',
    'services.softwareDetail':'Nebulous réalise des solutions logicielles complètes : packs applications desktop et Android, plateformes web full-stack, services cloud-native. Nous livrons vite pour les petits projets et concevons des architectures sécurisées et évolutives pour les équipes entreprises. Notre processus couvre le cadrage, la conception, le développement, les tests, le déploiement, puis le support et les intégrations pour garantir la fiabilité durable.',
    'services.cloudDetail':'Nous proposons infrastructure cloud et services managés pour que vous vous concentriez sur votre produit. Notre offre inclut hébergement VPS, configuration de domaines, stockage et sauvegarde, déploiement en conteneurs et serverless, monitoring et réponse aux incidents. Nous concevons pour l’efficacité économique, la disponibilité et la sécurité, que vous lanciez un nouveau service ou migriez un existant.',
    'services.aiDetail':'Nous intégrons l’IA dans vos opérations : compréhension documentaire, systèmes de recommandation, prévisions, automatisation et assistants conversationnels. Nous évaluons d’abord la pertinence, puis livrons modèles prêts pour la production, pipelines prompt, préparation des données et monitoring. L’objectif est un impact mesurable : gains de rapidité, baisse des coûts, meilleure expérience client et décisions appuyées par les données.',
    'services.readMore':'En savoir plus','services.showLess':'Voir moins',
    'about.title':'À propos de Nebulous','about.tagline':'Naviguer vers l\'avenir, défini par l\'innovation.',
    'about.p1':'Chez Nebulous, nous croyons que les solutions les plus puissantes sont celles qui simplifient la complexité. Basé en Algérie et au service d\'un public mondial, nous sommes un cabinet de conseil en logiciels et technologies engagé à concevoir l\'infrastructure numérique de demain.',
    'about.p2':'Nous ne nous limitons pas à créer des logiciels ; nous concevons des environnements où les entreprises peuvent se développer, s\'adapter et prospérer. Des applications cloud natives aux intégrations IA sophistiquées, notre travail fait le lien entre vos opérations actuelles et votre potentiel ultime.',
    'signup.title':'Créer votre compte','signup.subtitle':'Rejoignez Nebulous et commencez à construire le futur.','signup.submit':'S\'inscrire','signup.success':'Compte créé avec succès.','signup.captchaHint':'Tapez le résultat de l’opération ci-dessus.',
    'contact.title':'Contact','contact.submit':'Envoyer','contact.success':'Merci. Votre message a été reçu.',
    'auth.login':'Connexion','auth.email':'Email','auth.password':'Mot de passe','auth.submit':'Se connecter','auth.close':'Fermer','auth.social':'Ou continuer avec','auth.noAccount':'Vous n\'avez pas de compte ?','auth.signupLink':'S\'inscrire'
  },
  ar: {
    'nav.services':'الخدمات','nav.about':'عن Nebulous','nav.contact':'اتصل بنا','nav.getStarted':'ابدأ الآن',
    'hero.subtitle':'نبتكر المستقبل، معاً.','hero.cta':'ابدأ الآن',
    'services.title':'الخدمات','services.description':'Select a service to see how Nebulous can help.',
    'services.software':'تطوير البرمجيات','services.cloud':'الحلول السحابية','services.ai':'دمج الذكاء الاصطناعي',
    'services.softwareShort':'حزم تطبيقات سطح المكتب وأندرويد ومنصات ويب لكل الأفراد والشركات.','services.cloudShort':'خدمات سحابية واستضافة قابلة للتوسع لضمان الموثوقية.','services.aiShort':'أنظمة ذكاء اصطناعي تحسن القرارات وتؤتمت المهام.',
    'services.softwareDetail':'تبني Nebulous حلولاً برمجية كاملة: حزم تطبيقات سطح المكتب وأندرويد، منصات ويب Full-stack، وخدمات سحابية أصلية. نخدم المشاريع الصغيرة بسرعة والفرق المؤسسية ببنية آمنة وقابلة للتوسع. تشمل المراحل تحديد المتطلبات، التصميم، الهندسة، الاختبار، النشر، ثم الدعم والتكامل ليبقى نظامك موثوقاً مع نموك.',
    'services.cloudDetail':'نقدم بنية تحتية سحابية وخدمات مدارة لتركز على منتجك. تشمل Offer استضافة VPS، إعداد النطاقات، التخزين والنسخ الاحتياطي، نشر الحاويات وServerless، المراقبة والاستجابة للحوادث. نصمّم للكفاءة الت-cost والuptime والأمان، سواء كنت تطلق حمولة جديدة أو تهاجر نظاماً قديماً.',
    'services.aiDetail':'ندمج ذكاء اصطناعي عملي في عملياتك: فهم المستندات، أنظمة التوصية، التنبؤ، أتمتة المهام، ومساعدات محادثة. نقيّم الملائمة أولاً، ثم نسلّم نماذج جاهزة للإنتاج،flux Prompt،تحضير البيانات، ومراقبة. الهدف تأثير قابل للقياس: سرعة أعلى، تكلفة أقل، تجربة عملاء أفضل، وقرارات مدعومة بالبيانات.',
    'services.readMore':'معرفة المزيد','services.showLess':'عرض أقل',
    'about.title':'عن Nebulous','about.tagline':'نرسم مستقبل الابتكار.',
    'about.p1':'في Nebulous، نؤمن بأن أقوى الحلول هي التي تبسط التعقيد. مقرنا في الجزائر ونخدم جمهوراً عالمياً، ونحن شركة استشارات برمجيات وتقنية ملتزمة ببناء البنية الرقمية للغد.',
    'about.p2':'لا نصنع البرمجيات فقط؛ بل نصمم بيئات يمكن للشركات من خلالها التوسع والتكيف والازدهار. من التطبيقات السحابية الأصلية إلى تكاملات الذكاء الاصطناعي المتقدمة، عملنا هو الجسر بين عملياتك الحالية وطموحك الأقصى.',
    'signup.title':'إنشاء حساب','signup.subtitle':'انضم إلى Nebulous وابدأ في بناء المستقبل.','signup.submit':'تسجيل','signup.success':'تم إنشاء الحساب بنجاح.','signup.captchaHint':'اكتب ناتج العملية الحسابية أعلاه.',
    'contact.title':'اتصل بنا','contact.submit':'إرسال','contact.success':'شكراً. تم استلام رسالتك.',
    'auth.login':'تسجيل الدخول','auth.email':'البريد الإلكتروني','auth.password':'كلمة المرور','auth.submit':'دخول','auth.close':'إغلاق','auth.social':'أو تابع باستخدام','auth.noAccount':'ليس لديك حساب؟','auth.signupLink':'سجل الآن'
  }
};

let currentLang = 'en';
let state = { user: null };

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (t[lang]?.[k]) el.textContent = t[lang][k];
  });
  if (!document.getElementById('privacy-modal')?.classList.contains('hidden')) loadLegal('privacy');
  if (!document.getElementById('terms-modal')?.classList.contains('hidden')) loadLegal('terms');
}

function openModal(id) { document.getElementById(id)?.classList.remove('hidden'); }
function closeModal(id) { document.getElementById(id)?.classList.add('hidden'); }

const langToggle = document.getElementById('lang-toggle');
const langMenu = document.querySelector('.lang-menu');
langToggle?.addEventListener('click', (e) => {
  e.stopPropagation();
  const open = langMenu.getAttribute('data-state') === 'open';
  langMenu.setAttribute('data-state', open ? 'closed' : 'open');
  langToggle.setAttribute('aria-expanded', String(!open));
});
document.querySelectorAll('.lang-option').forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.getAttribute('data-lang');
    setLanguage(lang);
    langToggle.textContent = btn.textContent.trim();
    langMenu.setAttribute('data-state', 'closed');
    langToggle.setAttribute('aria-expanded', 'false');
    localStorage.setItem('lang', lang);
  });
});

document.getElementById('theme-toggle')?.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  document.getElementById('theme-toggle').textContent = next === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('theme', next);
});

const mobileToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');
mobileToggle?.addEventListener('click', (e) => {
  e.stopPropagation();
  navLinks.classList.toggle('mobile-open');
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.lang-selector')) document.querySelector('.lang-menu')?.setAttribute('data-state', 'closed');
  if (!e.target.closest('.nav-container') && navLinks?.classList.contains('mobile-open')) navLinks.classList.remove('mobile-open');
});

document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('contact-form').classList.add('hidden');
  document.getElementById('form-success').classList.remove('hidden');
});

let captchaAnswer = 0;
let captchaAnswerModal = 0;
const captchaBox = document.getElementById('captcha-q');
const refreshBtn = document.getElementById('captcha-refresh');
const captchaBoxModal = document.getElementById('captcha-q-modal');
const modalRefreshBtn = document.querySelector('[data-target="captcha-q-modal"]');

function refreshInline() {
  const a = Math.floor(Math.random() * 9) + 1;
  const b = Math.floor(Math.random() * 9) + 1;
  captchaAnswer = a + b;
  if (captchaBox) captchaBox.textContent = `${a} + ${b} = ?`;
}
function refreshModal() {
  const a = Math.floor(Math.random() * 9) + 1;
  const b = Math.floor(Math.random() * 9) + 1;
  captchaAnswerModal = a + b;
  if (captchaBoxModal) captchaBoxModal.textContent = `${a} + ${b} = ?`;
}
refreshBtn?.addEventListener('click', refreshInline);
modalRefreshBtn?.addEventListener('click', refreshModal);
refreshModal();
refreshInline();

const authModal = document.getElementById('auth-modal');
const signupModal = document.getElementById('signup-modal');
document.getElementById('open-auth')?.addEventListener('click', (e) => { e.preventDefault(); openModal('auth-modal'); });
document.getElementById('open-signup')?.addEventListener('click', (e) => { e.preventDefault(); openModal('signup-modal'); });
document.getElementById('auth-close')?.addEventListener('click', () => closeModal('auth-modal'));
authModal?.addEventListener('click', (e) => { if (e.target === authModal) closeModal('auth-modal'); });
document.getElementById('signup-close')?.addEventListener('click', () => closeModal('signup-modal'));
signupModal?.addEventListener('click', (e) => { if (e.target === signupModal) closeModal('signup-modal'); });

document.getElementById('signup-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const pwd = form.password.value || '';
  const confirm = form.confirm.value || '';
  const captcha = (form.captcha.value || '').trim();
  if (pwd !== confirm) { alert('Passwords do not match.'); return; }
  if (captcha !== String(captchaAnswer)) { alert('Captcha answer is incorrect.'); refreshInline(); form.captcha.value = ''; return; }
  fetch(`${API}/api/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: (form.username.value || '').trim(), password: form.password.value })
  })
    .then(r => r.json())
    .then(data => {
      if (!data.ok) throw new Error(data.error || 'Sign up failed');
      form.reset();
      refreshInline();
      document.getElementById('signup-success')?.classList.remove('hidden');
      setTimeout(() => document.getElementById('signup-success')?.classList.add('hidden'), 3500);
    })
    .catch(err => alert(err.message));
});

document.getElementById('signup-form-modal')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const pwd = form.password.value || '';
  const confirm = form.confirm.value || '';
  const captcha = (form.captcha.value || '').trim();
  if (pwd !== confirm) { alert('Passwords do not match.'); return; }
  if (captcha !== String(captchaAnswerModal)) { alert('Captcha answer is incorrect.'); refreshModal(); form.captcha.value = ''; return; }
  fetch(`${API}/api/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: (form.username.value || '').trim(), password: form.password.value })
  })
    .then(r => r.json())
    .then(data => {
      if (!data.ok) throw new Error(data.error || 'Sign up failed');
      closeModal('signup-modal');
      alert('Account created successfully.');
    })
    .catch(err => alert(err.message));
});

document.getElementById('login-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  fetch(`${API}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: (form.username.value || '').trim(), password: form.password.value || '' }),
    credentials: 'include',
  })
    .then(r => r.json())
    .then(data => {
      if (!data.ok) throw new Error(data.error || 'Login failed');
      window.location.href = data.user.role === 'admin' ? '/admin.html' : '/dashboard.html';
    })
    .catch(err => alert(err.message));
});

document.getElementById('logout-btn')?.addEventListener('click', () => {
  fetch(`${API}/api/logout`, { method: 'POST', credentials: 'include' })
    .then(() => { window.location.href = '/'; });
});

function initSession() {
  document.documentElement.classList.add('auth-checking');
  fetch(`${API}/api/session`, { credentials: 'include' })
    .then(r => r.json())
    .then(data => {
      state.user = data.ok ? data.user : null;
      syncLandingNav(data.ok ? data.user : null);
    })
    .catch(() => syncLandingNav(null))
    .finally(() => document.documentElement.classList.remove('auth-checking'));
}
function syncLandingNav(user) {
  const guest = document.getElementById('nav-auth-guest');
  const userBlock = document.getElementById('nav-auth-user');
  const profileBtn = document.getElementById('profile-btn');
  const profileMenu = document.getElementById('profile-menu');
  const adminLink = document.getElementById('admin-dashboard-link');
  const balanceEl = document.getElementById('header-balance');
  const usernameEl = document.getElementById('profile-username-preview');
  const avatarEl = document.getElementById('profile-avatar-preview');

  if (!guest || !userBlock) return;
  if (!user) { guest.classList.remove('hidden'); userBlock.classList.add('hidden'); return; }
  guest.classList.add('hidden');
  userBlock.classList.remove('hidden');
  if (balanceEl) balanceEl.textContent = `💰 ${(user.balance ?? 0).toLocaleString()} DZD`;
  if (usernameEl) usernameEl.textContent = user.username || 'User';
  if (avatarEl) avatarEl.src = 'assets/img/logo.png';
  if (user.role === 'admin') adminLink?.classList.remove('hidden'); else adminLink?.classList.add('hidden');

  profileBtn?.addEventListener('click', (e) => { e.stopPropagation(); profileMenu?.classList.toggle('hidden'); });
  document.getElementById('nav-auth-user')?.addEventListener('click', (e) => {
    if (!profileMenu) return;
    if (profileMenu.contains(e.target)) return;
    if (e.target === profileBtn) return;
    profileMenu.classList.add('hidden');
  });
  ['signup','contact'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('hidden', Boolean(user));
  });
  document.querySelectorAll('.cta-button[data-i18n="hero.cta"],[data-i18n="nav.getStarted"]').forEach((el) => {
    if (!el) return;
    if (user) {
      el.textContent = 'Check my services';
      el.setAttribute('href','#services');
    } else {
      el.textContent = 'Get Started';
      el.setAttribute('href','#signup');
    }
  });

const profileSettingsLink = document.getElementById('profile-settings-link');
  const profileModal = document.getElementById('profile-modal');
  const profileModalClose = document.getElementById('profile-modal-close');
  const profileModalStatus = document.getElementById('profile-modal-status');
  const profileForm = document.getElementById('profile-form');

  function setStatus(el, msg, ms = 1800) { if (!el) return; el.textContent = msg || ''; if (ms) setTimeout(() => { if (el) el.textContent = ''; }, ms); }
  function vals(id) { const el = document.getElementById(id); return el ? el.value : ''; }
  function checks(id) { const el = document.getElementById(id); return el ? el.checked : false; }
  function loadProfile() {
    fetch(`${API}/api/profile`, { credentials: 'include' })
      .then(r => r.json())
      .then(data => {
        if (!data.ok) throw new Error(data.error || 'Failed to load profile');
        const p = data.profile || {};
        const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val == null ? '' : val; };
        const check = (id, val) => { const el = document.getElementById(id); if (el) el.checked = !!val; };
        set('profile-fullname', p.fullname);
        set('profile-username', state.user ? state.user.username : '');
        set('profile-email', state.user ? (state.user.email || '') : '');
        set('profile-phone', p.phone);
        set('profile-bio', p.bio);
        set('profile-theme', p.theme);
        set('profile-language', p.language);
        set('profile-currency', p.currency);
        set('profile-timezone', p.timezone);
        set('api-key', p.api_key);
        set('connected-google', p.connected_google);
        set('connected-github', p.connected_github);
        set('profile-current-password', '');
        set('profile-new-password', '');
        set('profile-confirm-password', '');
        check('notif-email', p.notif_email);
        check('notif-users', p.notif_users);
        check('notif-security', p.notif_security);
        check('notif-push', p.notif_push);
        check('profile-2fa', p.two_fa_enabled);
        setStatus(profileModalStatus, 'Profile loaded.');
      })
      .catch(err => setStatus(profileModalStatus, err.message, 2200));
  }
  function openProfileModal() { if (!profileModal) return; profileModal.classList.remove('hidden'); loadProfile(); }
  function wireTabs(container) {
    const modal = container.closest('.modal');
    container?.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        container.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        modal?.querySelectorAll('.tab-content').forEach(content => content.classList.add('hidden'));
        const targetId = tab.getAttribute('data-tab');
        const target = targetId ? document.getElementById(targetId) : null;
        if (target) target.classList.remove('hidden');
      });
    });
  }
  profileSettingsLink?.addEventListener('click', (e) => { e.preventDefault(); openProfileModal(); });
  profileModalClose?.addEventListener('click', () => profileModal.classList.add('hidden'));
  profileModal?.addEventListener('click', (e) => { if (e.target.classList.contains('modal-overlay') || e.target === profileModal) profileModal.classList.add('hidden'); });
  wireTabs(document.querySelector('.settings-tabs'));

  document.getElementById('reveal-api-key')?.addEventListener('click', () => {
    const input = document.getElementById('api-key');
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
  });
  document.getElementById('copy-api-key')?.addEventListener('click', () => {
    const input = document.getElementById('api-key');
    if (!(navigator.clipboard && input && input.value)) return;
    navigator.clipboard.writeText(input.value);
    setStatus(profileModalStatus, 'Copied');
  });

  profileForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = {
      fullname: vals('profile-fullname'),
      phone: vals('profile-phone'),
      bio: vals('profile-bio'),
      theme: vals('profile-theme'),
      language: vals('profile-language'),
      currency: vals('profile-currency'),
      timezone: vals('profile-timezone'),
      notif_email: checks('notif-email'),
      notif_users: checks('notif-users'),
      notif_security: checks('notif-security'),
      notif_push: checks('notif-push'),
      api_key: vals('api-key'),
      connected_google: vals('connected-google'),
      connected_github: vals('connected-github'),
      two_fa_enabled: checks('profile-2fa'),
      current_password: vals('profile-current-password'),
      new_password: vals('profile-new-password'),
      confirm_password: vals('profile-confirm-password')
    };
    fetch(`${API}/api/profile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    })
      .then(r => r.json())
      .then(data => {
        if (!data.ok) throw new Error(data.error || 'Save failed');
        setStatus(profileModalStatus, 'Saved.');
        profileModal?.classList.add('hidden');
      })
      .catch(err => setStatus(profileModalStatus, err.message, 2200));
  });
}

const cookieBanner = document.getElementById('cookie-banner');
const consent = localStorage.getItem('cookie-consent');
if (!consent) cookieBanner?.classList.remove('hidden');
document.getElementById('cookie-settings-trigger')?.addEventListener('click', () => openModal('cookie-modal'));
document.getElementById('cookie-modal-close')?.addEventListener('click', () => closeModal('cookie-modal'));
document.querySelector('.cookie-modal-backdrop')?.addEventListener('click', (e) => { if (e.target.classList.contains('cookie-modal-backdrop')) closeModal('cookie-modal'); });
document.querySelector('.cookie-accept')?.addEventListener('click', () => { localStorage.setItem('cookie-consent', JSON.stringify({essential:true,marketing:true,analytics:true})); cookieBanner?.classList.add('hidden'); closeModal('cookie-modal'); });
document.querySelector('.cookie-reject')?.addEventListener('click', () => { localStorage.setItem('cookie-consent', JSON.stringify({essential:true,marketing:false,analytics:false})); cookieBanner?.classList.add('hidden'); closeModal('cookie-modal'); });
document.querySelector('.cookie-manage')?.addEventListener('click', () => openModal('cookie-modal'));
document.getElementById('cookie-save')?.addEventListener('click', () => {
  const marketing = document.getElementById('cookie-marketing')?.checked ?? false;
  const analytics = document.getElementById('cookie-analytics')?.checked ?? false;
  localStorage.setItem('cookie-consent', JSON.stringify({essential:true,marketing,analytics}));
  cookieBanner?.classList.add('hidden');
  closeModal('cookie-modal');
});

const legalFragments = {
  terms: { en: 'assets/legal/terms.en.md', fr: 'assets/legal/terms.fr.md', ar: 'assets/legal/terms.ar.md' },
  privacy: { en: 'assets/legal/privacy.en.md', fr: 'assets/legal/privacy.fr.md', ar: 'assets/legal/privacy.ar.md' }
};
document.getElementById('privacy-close')?.addEventListener('click', () => closeModal('privacy-modal'));
document.getElementById('terms-close')?.addEventListener('click', () => closeModal('terms-modal'));
document.querySelectorAll('[class*="modal-backdrop"]').forEach(backdrop => {
  backdrop.addEventListener('click', () => {
    closeModal('terms-modal');
    closeModal('privacy-modal');
    closeModal('auth-modal');
    closeModal('signup-modal');
    closeModal('profile-modal');
    closeModal('cookie-modal');
  });
});
function loadLegal(kind) {
  const url = legalFragments[kind]?.[currentLang];
  if (!url) return;
  fetch(url).then(r => {
    if (!r.ok) throw new Error('Failed to load legal text');
    return r.text();
  }).then(html => {
    const body = document.getElementById(kind === 'terms' ? 'terms-body' : 'privacy-body');
    if (body) body.innerHTML = html;
  }).catch(err => {
    const body = document.getElementById(kind === 'terms' ? 'terms-body' : 'privacy-body');
    if (body) body.textContent = 'Legal text is unavailable right now.';
  });
}
document.querySelector('a[href="#privacy"]')?.addEventListener('click', (e) => { e.preventDefault(); openModal('privacy-modal'); loadLegal('privacy'); });
document.querySelector('a[href="#terms"]')?.addEventListener('click', (e) => { e.preventDefault(); openModal('terms-modal'); loadLegal('terms'); });

document.querySelectorAll('.service-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.service-card');
    if (!card) return;
    const detail = card.querySelector('.service-detail');
    const expanding = !card.classList.contains('expanded');
    card.classList.toggle('expanded', expanding);
    detail?.classList.toggle('hidden', !expanding);
    btn.textContent = expanding ? (t[currentLang]['services.showLess'] || 'Show less') : (t[currentLang]['services.readMore'] || 'Learn more');
  });
});

initSession();

const aiModal = document.getElementById('ai-chat-modal');
const aiMessages = document.getElementById('ai-chat-messages');
const aiForm = document.getElementById('ai-chat-form');
const aiInput = document.getElementById('ai-chat-input');

function appendAiBubble(text, kind) {
  if (!aiMessages) return;
  const MAX = 4000;
  const safe = typeof text === 'string' ? text.slice(0, MAX) : String(text);
  const bubble = document.createElement('div');
  bubble.className = 'ai-chat-bubble ' + kind;
  bubble.textContent = safe;
  aiMessages.appendChild(bubble);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

function cleanEmpty() {
  if (!aiMessages) return;
  const bubbles = aiMessages.querySelectorAll('.ai-chat-bubble');
  bubbles.forEach((b) => {
    if (!b.textContent.trim()) b.remove();
  });
}

document.getElementById('open-ai-chat')?.addEventListener('click', (e) => {
  e.preventDefault();
  aiModal?.classList.remove('hidden');
  aiInput?.focus();
});
document.getElementById('ai-chat-close')?.addEventListener('click', () => aiModal?.classList.add('hidden'));
document.querySelector('.ai-chat-backdrop')?.addEventListener('click', () => aiModal?.classList.add('hidden'));

aiForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = (aiInput?.value || '').trim();
  if (!text) return;
  appendAiBubble(text, 'user');
  aiInput.value = '';
  if (aiMessages) aiMessages.scrollTop = aiMessages.scrollHeight;
  fetch(`${API}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: text }),
  })
    .then((r) => r.json())
    .then((data) => {
      const reply = data?.reply || data?.error || 'No reply.';
      const isError = !data?.ok;
      appendAiBubble(reply, isError ? 'ai' : 'ai');
    })
    .catch(() => appendAiBubble('Something went wrong.', 'ai'));
});
