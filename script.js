const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu]");
const nav = document.querySelector("[data-nav]");
const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll("[data-count]");
const tiltCard = document.querySelector("[data-tilt]");
const accordionButtons = document.querySelectorAll(".accordion button");
const form = document.querySelector(".contact-form");
const formNote = document.querySelector("[data-form-note]");
const languageButtons = document.querySelectorAll("[data-lang]");
const formSubject = document.querySelector("[data-form-subject]");

const translations = {
  uz: {
    title: "Insight Marketing Hub | Marketing agentligi",
    nav: ["Xizmatlar", "Natijalar", "Agentlik", "Insights", "Aloqa"],
    headerCta: "Brief yuborish",
    heroEyebrow: "Strategiya. Kontent. Natija.",
    heroTitle: "Brendingizni auditoriya ko'radigan, ishonadigan va tanlaydigan qilamiz.",
    heroCopy:
      "Insight Marketing Hub bizneslar uchun SMM, performance reklama, kreativ kontent va marketing strategiyasini bir tizimga jamlaydi.",
    heroButtons: ["Konsultatsiya olish", "Natijalarni ko'rish"],
    phone: ["SMM strategiya", "30 kunlik kontent xarita", "Reels, stories, target va tahlil bir joyda", "Insight kampaniya", "Segment, kreativ, media reja"],
    trustTitle: "Biz quradigan tizim",
    trust: ["Marketing audit", "Kreativ konsept", "Media reja", "CRM va lead tracking", "Haftalik hisobot"],
    servicesHeading: ["Xizmatlar", "Agentlik emas, o'sish uchun marketing bo'limi."],
    services: [
      ["SMM boshqaruv", "Kontent reja, post dizayn, Reels ssenariy, stories va community management."],
      ["Target reklama", "Meta, Google va TikTok reklamalarida segmentatsiya, test va optimizatsiya."],
      ["Brend strategiyasi", "Positioning, tone of voice, offer, raqobatchi tahlili va kommunikatsiya xaritasi."],
      ["Kontent production", "Foto, video, motion dizayn va sotuvga yo'naltirilgan kreativ paketlar."],
      ["Veb va landing", "Konversiyaga ishlaydigan sahifalar, forma, analitika va reklama pikseli."],
      ["Analitika", "Dashboard, KPI, A/B test, haftalik tavsiyalar va aniq qarorlar."],
    ],
    resultsHeading: ["Natijalar", "Chiroyli kontent yetarli emas. Biz raqamlarni ham ko'ramiz."],
    stats: ["Loyiha auditi", "O'rtacha lead o'sishi", "Haftada hisobot", "Soatda javob"],
    cases: [
      ["Ta'lim markazi", "3 haftada 412 ta ariza", "Offer qayta yozildi, Reels voronkasi va retargeting yo'lga qo'yildi."],
      ["Restoran", "Bronlar soni +54%", "Mahalliy auditoriya, UGC kontent va haftalik promolar sinovdan o'tkazildi."],
      ["E-commerce", "ROAS 4.8x gacha", "Katalog, kreativ testlar va checkout analytics asosida optimizatsiya qilindi."],
    ],
    processHeading: ["Jarayon", "Har bir oy aniq sprintlar bilan yuradi."],
    process: [
      ["Audit va brief", "Biznes, auditoriya, raqobatchilar va mavjud kanallarni tahlil qilamiz."],
      ["Strategiya", "KPI, media reja, kontent ustunlari va kreativ yo'nalishni tasdiqlaymiz."],
      ["Ishga tushirish", "Kontent, reklama, analitika va forma tracking bir paytda ishga tushadi."],
      ["Optimizatsiya", "Haftalik hisobot asosida byudjet, kreativ va offerni yaxshilaymiz."],
    ],
    pricingHeading: ["Paketlar", "Startdan to to'liq marketing tizimgacha."],
    pricing: [
      ["SMM tartibga solish va kontent ritmini boshlash uchun.", "Audit + kontent", ["12 post/reels konsept", "Kontent kalendar", "Profil optimizatsiyasi"]],
      ["Reklama, kontent va analitikani bitta tizimga kiritish uchun.", "SMM + Target", ["Strategiya va media reja", "Reklama kampaniyalari", "Haftalik KPI hisobot"]],
      ["Lead, CRM, landing va brend kommunikatsiyasini kengaytirish uchun.", "Full marketing", ["Landing yoki funnel", "Production kunlari", "Dashboard va A/B test"]],
    ],
    popular: "Eng ommabop",
    faqHeading: ["Savollar", "Hamkorlikdan oldin bilish kerak bo'lganlar."],
    faq: [
      ["Natija qancha vaqtda ko'rinadi?", "Birinchi tahliliy signal 7-10 kunda, barqaror natija odatda 30-60 kunlik sprintlarda shakllanadi."],
      ["Reklama byudjeti alohidami?", "Ha. Agentlik xizmati va platformalarga ketadigan media byudjet alohida rejalashtiriladi."],
      ["Faqat Instagram yuritasizlarmi?", "Yo'q. Instagram bilan birga Google, TikTok, Telegram, landing va analitika tizimlari bilan ham ishlaymiz."],
    ],
    contactHeading: ["Aloqa", "Brendingiz uchun o'sish rejasini tuzamiz.", "Qisqa brief qoldiring. Biz 24 soat ichida audit uchun savollar va keyingi qadamlarni yuboramiz."],
    labels: ["Ism", "Telefon yoki Telegram", "Biznes yo'nalishi"],
    placeholders: ["Ismingiz", "+998 yoki @username", "Nima sotishingiz va hozirgi marketing holati"],
    formNote: "Yuborilgandan keyin brief insight.agency.uz@gmail.com emailiga boradi.",
    sendingNote: "Yuborilmoqda... Agar birinchi marta ishlatilsa, email tasdiqlash oynasi chiqishi mumkin.",
    subject: "Insight Marketing Hub - yangi brief",
    footer: ["© 2026 Insight Marketing Hub. O'sishga yo'naltirilgan marketing.", "Yuqoriga"],
  },
  ru: {
    title: "Insight Marketing Hub | Маркетинговое агентство",
    nav: ["Услуги", "Кейсы", "Агентство", "Insights", "Контакты"],
    headerCta: "Отправить бриф",
    heroEyebrow: "Стратегия. Контент. Результат.",
    heroTitle: "Делаем так, чтобы аудитория видела, доверяла и выбирала ваш бренд.",
    heroCopy:
      "Insight Marketing Hub объединяет SMM, performance-рекламу, креативный контент и маркетинговую стратегию в единую систему роста.",
    heroButtons: ["Получить консультацию", "Смотреть результаты"],
    phone: ["SMM стратегия", "Контент-карта на 30 дней", "Reels, stories, таргет и аналитика в одной системе", "Кампания Insight", "Сегмент, креатив, медиаплан"],
    trustTitle: "Система, которую мы строим",
    trust: ["Маркетинговый аудит", "Креативная концепция", "Медиаплан", "CRM и lead tracking", "Еженедельный отчет"],
    servicesHeading: ["Услуги", "Не просто агентство, а маркетинговый отдел для роста."],
    services: [
      ["SMM управление", "Контент-план, дизайн постов, сценарии Reels, stories и community management."],
      ["Таргетированная реклама", "Сегментация, тесты и оптимизация рекламы в Meta, Google и TikTok."],
      ["Бренд-стратегия", "Позиционирование, tone of voice, оффер, анализ конкурентов и карта коммуникаций."],
      ["Контент production", "Фото, видео, motion-дизайн и креативные пакеты, направленные на продажи."],
      ["Веб и landing", "Конверсионные страницы, формы, аналитика и рекламные пиксели."],
      ["Аналитика", "Dashboard, KPI, A/B тесты, еженедельные рекомендации и точные решения."],
    ],
    resultsHeading: ["Результаты", "Красивого контента мало. Мы смотрим и на цифры."],
    stats: ["Аудитов проектов", "Средний рост лидов", "Отчета в месяц", "Часа на ответ"],
    cases: [
      ["Учебный центр", "412 заявок за 3 недели", "Переписали оффер, запустили Reels-воронку и ретаргетинг."],
      ["Ресторан", "Брони выросли на +54%", "Протестировали локальную аудиторию, UGC-контент и еженедельные промо."],
      ["E-commerce", "ROAS до 4.8x", "Оптимизировали каталог, тесты креативов и checkout analytics."],
    ],
    processHeading: ["Процесс", "Каждый месяц движется понятными спринтами."],
    process: [
      ["Аудит и бриф", "Анализируем бизнес, аудиторию, конкурентов и текущие каналы."],
      ["Стратегия", "Утверждаем KPI, медиаплан, контент-опоры и креативное направление."],
      ["Запуск", "Одновременно запускаем контент, рекламу, аналитику и tracking форм."],
      ["Оптимизация", "Улучшаем бюджет, креативы и оффер на основе еженедельных отчетов."],
    ],
    pricingHeading: ["Пакеты", "От старта до полноценной маркетинговой системы."],
    pricing: [
      ["Для настройки SMM и запуска стабильного контент-ритма.", "Аудит + контент", ["12 концептов постов/Reels", "Контент-календарь", "Оптимизация профиля"]],
      ["Чтобы объединить рекламу, контент и аналитику в одну систему.", "SMM + Target", ["Стратегия и медиаплан", "Рекламные кампании", "Еженедельный KPI отчет"]],
      ["Для масштабирования лидов, CRM, landing и бренд-коммуникаций.", "Full marketing", ["Landing или funnel", "Production-дни", "Dashboard и A/B тест"]],
    ],
    popular: "Популярный выбор",
    faqHeading: ["Вопросы", "Что важно знать до начала сотрудничества."],
    faq: [
      ["Когда будет виден результат?", "Первые аналитические сигналы видны через 7-10 дней, устойчивый результат обычно формируется за 30-60 дней."],
      ["Рекламный бюджет оплачивается отдельно?", "Да. Услуги агентства и медиабюджет для платформ планируются отдельно."],
      ["Вы ведете только Instagram?", "Нет. Мы работаем с Instagram, Google, TikTok, Telegram, landing-страницами и аналитикой."],
    ],
    contactHeading: ["Контакты", "Соберем план роста для вашего бренда.", "Оставьте короткий бриф. В течение 24 часов мы отправим вопросы для аудита и следующие шаги."],
    labels: ["Имя", "Телефон или Telegram", "Направление бизнеса"],
    placeholders: ["Ваше имя", "+998 или @username", "Что продаете и какая сейчас ситуация с маркетингом"],
    formNote: "После отправки бриф придет на insight.agency.uz@gmail.com.",
    sendingNote: "Отправляем... Если форма используется впервые, может открыться подтверждение email.",
    subject: "Insight Marketing Hub - новый бриф",
    footer: ["© 2026 Insight Marketing Hub. Маркетинг, ориентированный на рост.", "Наверх"],
  },
};

const setText = (selector, value) => {
  const element = document.querySelector(selector);
  if (element) element.textContent = value;
};

const setList = (selector, values) => {
  document.querySelectorAll(selector).forEach((element, index) => {
    if (values[index] !== undefined) element.textContent = values[index];
  });
};

const setCards = (selector, values) => {
  document.querySelectorAll(selector).forEach((card, index) => {
    const content = values[index];
    if (!content) return;

    const title = card.querySelector("h3");
    const paragraph = card.querySelector("p");
    const span = card.querySelector("span:not(.icon):not(.badge)");

    if (content.length === 2) {
      if (title) title.textContent = content[0];
      if (paragraph) paragraph.textContent = content[1];
    } else {
      if (paragraph) paragraph.textContent = content[0];
      if (title) title.textContent = content[1];
      if (span) span.textContent = content[2];
    }
  });
};

const applyLanguage = (lang) => {
  const t = translations[lang] || translations.uz;
  document.documentElement.lang = lang;
  document.title = t.title;

  setList(".nav-links a", t.nav);
  setText(".header-cta", t.headerCta);
  setText(".hero .eyebrow", t.heroEyebrow);
  setText("h1", t.heroTitle);
  setText(".hero-copy", t.heroCopy);
  setList(".hero-actions .btn", t.heroButtons);
  setText(".story-card span", t.phone[0]);
  setText(".story-card strong", t.phone[1]);
  setText(".story-card small", t.phone[2]);
  setText(".post-card b", t.phone[3]);
  setText(".post-card p", t.phone[4]);
  setText(".trust-band p", t.trustTitle);
  setList(".trust-grid span", t.trust);
  setText("#services .eyebrow", t.servicesHeading[0]);
  setText("#services h2", t.servicesHeading[1]);
  setCards(".service-card", t.services);
  setText("#cases .eyebrow", t.resultsHeading[0]);
  setText("#cases h2", t.resultsHeading[1]);
  setList(".stats-grid span", t.stats);
  setCards(".case-card", t.cases);
  setText("#process .eyebrow", t.processHeading[0]);
  setText("#process h2", t.processHeading[1]);
  setCards(".timeline-item", t.process);
  setText("#pricing .eyebrow", t.pricingHeading[0]);
  setText("#pricing h2", t.pricingHeading[1]);
  document.querySelectorAll(".price-card").forEach((card, index) => {
    const content = t.pricing[index];
    if (!content) return;
    setText(`.price-card:nth-child(${index + 1}) p`, content[0]);
    setText(`.price-card:nth-child(${index + 1}) strong`, content[1]);
    card.querySelectorAll("li").forEach((item, itemIndex) => {
      item.textContent = content[2][itemIndex];
    });
  });
  setText(".badge", t.popular);
  setText(".faq .eyebrow", t.faqHeading[0]);
  setText(".faq h2", t.faqHeading[1]);
  document.querySelectorAll(".accordion button").forEach((button, index) => {
    button.textContent = t.faq[index][0];
  });
  document.querySelectorAll(".accordion .panel").forEach((panel, index) => {
    panel.textContent = t.faq[index][1];
  });
  setText(".contact .eyebrow", t.contactHeading[0]);
  setText(".contact h2", t.contactHeading[1]);
  setText(".contact > div > p:not(.eyebrow)", t.contactHeading[2]);
  document.querySelectorAll(".contact-form label").forEach((label, index) => {
    const control = label.querySelector("input, textarea");
    label.childNodes[0].textContent = `\n            ${t.labels[index]}\n            `;
    if (control) control.placeholder = t.placeholders[index];
  });
  setText(".contact-form button", t.headerCta);
  setText(".form-note", t.formNote);
  setText(".site-footer p", t.footer[0]);
  setText(".site-footer a", t.footer[1]);
  if (formSubject) formSubject.value = t.subject;

  languageButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });
  localStorage.setItem("imh-language", lang);
};

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
});

menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
    nav.classList.remove("open");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 45, 260)}ms`;
  revealObserver.observe(item);
});

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = Number(counter.dataset.count);
      const suffix = target === 38 ? "%" : target === 4 ? "x" : target === 24 ? "h" : "+";
      let frame = 0;
      const frames = 72;

      const tick = () => {
        frame += 1;
        const progress = 1 - Math.pow(1 - frame / frames, 3);
        counter.textContent = `${Math.round(target * progress)}${suffix}`;

        if (frame < frames) requestAnimationFrame(tick);
      };

      tick();
      counterObserver.unobserve(counter);
    });
  },
  { threshold: 0.45 }
);

counters.forEach((counter) => counterObserver.observe(counter));

if (tiltCard) {
  tiltCard.addEventListener("pointermove", (event) => {
    const rect = tiltCard.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    tiltCard.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 6}deg)`;
  });

  tiltCard.addEventListener("pointerleave", () => {
    tiltCard.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  });
}

accordionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const panel = button.nextElementSibling;
    const isOpen = panel.classList.contains("open");

    document.querySelectorAll(".panel").forEach((item) => item.classList.remove("open"));
    accordionButtons.forEach((item) => item.setAttribute("aria-expanded", "false"));

    if (!isOpen) {
      panel.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

if (form) {
  form.addEventListener("submit", () => {
    const lang = localStorage.getItem("imh-language") || "uz";
    formNote.textContent = translations[lang].sendingNote;
  });
}

applyLanguage("ru");
