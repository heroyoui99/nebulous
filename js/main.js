// ===== Main JavaScript =====
// ===== Language Data =====
const translations = {
  en: {
    'home': 'Home',
    'services': 'Services',
    'about': 'About',
    'contact': 'Contact',
    'hero.subtitle': 'Engineering the Future, Together.',
    'hero.cta': 'Get in Touch',
    'services.title': 'Services',
    'services.description': 'We solve complex problems with reliable, scalable technology.',
    'services.software': 'Software Development',
    'services.cloud': 'Cloud Solutions',
    'services.ai': 'AI Integration',
    'about.title': 'About Nexalith',
    'about.text': 'Nexalith is a modern software consultancy focused on building resilient, future-ready solutions.',
    'contact.title': 'Contact',
    'contact.name': 'Your name',
    'contact.email': 'Email address',
    'contact.message': 'Message',
    'contact.submit': 'Send message',
    'contact.success': 'Thanks. Your message has been received.',
    'footer.rights': 'All rights reserved.'
  },
  fr: {
    'home': 'Accueil',
    'services': 'Services',
    'about': 'À propos',
    'contact': 'Contact',
    'hero.subtitle': 'Façonner l\'avenir, ensemble.',
    'hero.cta': 'Nous contacter',
    'services.title': 'Services',
    'services.description': 'Nous résolvons des problèmes complexes avec des technologies fiables et évolutives.',
    'services.software': 'Développement logiciel',
    'services.cloud': 'Solutions cloud',
    'services.ai': 'Intégration IA',
    'about.title': 'À propos de Nexalith',
    'about.text': 'Nexalith est un cabinet de conseil en technologie moderne : il construit des solutions résistantes et prêtes pour l\'avenir.',
    'contact.title': 'Contact',
    'contact.name': 'Votre nom',
    'contact.email': 'Adresse email',
    'contact.message': 'Message',
    'contact.submit': 'Envoyer',
    'contact.success': 'Merci. Votre message a été reçu.',
    'footer.rights': 'Tous droits réservés.'
  },
  ar: {
    'home': 'الرئيسية',
    'services': 'الخدمات',
    'about': 'عن Nexalith',
    'contact': 'اتصل بنا',
    'hero.subtitle': 'نبتكر المستقبل، معاً.',
    'hero.cta': 'تواصل معنا',
    'services.title': 'الخدمات',
    'services.description': 'نحل المشاكل المعقدة بتقنيات قابلة للتطوير وموثوقة.',
    'services.software': 'تطوير البرمجيات',
    'services.cloud': 'الحلول السحابية',
    'services.ai': 'دمج الذكاء الاصطناعي',
    'about.title': 'عن Nexalith',
    'about.text': 'Nexalith هي شركة استشارات تقنية حديثة تركز على بناء حلول متينة ومستقبلية.',
    'contact.title': 'اتصل بنا',
    'contact.name': 'الاسم',
    'contact.email': 'البريد الإلكتروني',
    'contact.message': 'الرسالة',
    'contact.submit': 'إرسال',
    'contact.success': 'شكراً. تم استلام رسالتك.',
    'footer.rights': 'جميع الحقوق محفوظة.'
  }
};

// ===== Theme Control =====
const body = document.body;
const themeToggle = document.getElementById('theme-toggle');

function applyTheme(theme) {
  body.setAttribute('data-theme', theme);
  themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
}

function initTheme() {
  const saved = localStorage.getItem('theme');
  const isDark = saved ? saved === 'dark' : false;
  applyTheme(isDark ? 'dark' : 'light');
}

document.addEventListener('DOMContentLoaded', initTheme);

themeToggle?.addEventListener('click', () => {
  const current = body.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

// ===== Language Switcher =====
let currentLang = 'en';

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  
  const langBtn = document.getElementById('lang-toggle');
  langBtn.textContent = lang.toUpperCase();
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang] && translations[lang][key]) {
      el.setAttribute('placeholder', translations[lang][key]);
    }
  });
}

document.getElementById('lang-toggle').addEventListener('click', () => {
  const next = currentLang === 'en' ? 'fr' : currentLang === 'fr' ? 'ar' : 'en';
  setLanguage(next);
});

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const position = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: position, behavior: 'smooth' });
      
      document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
      this.classList.add('active');
      
      document.querySelector('.nav-links')?.classList.remove('open');
    }
  });
});

// ===== Mobile Menu =====
document.querySelector('.mobile-menu-toggle').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 100) {
      current = section.getAttribute('id');
    }
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ===== Contact Form =====
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  this.classList.add('hidden');
  document.getElementById('form-success').classList.remove('hidden');
});

// ===== Footer Year =====
document.getElementById('current-year').textContent = new Date().getFullYear();

// ===== Set initial language =====
setLanguage('en');
