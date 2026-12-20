/**
 * ============================================================================
 * إعدادات موقع 3D Go (عربي / إنجليزي)
 * كل البيانات والروابط والترجمات مجمّعة هنا لسهولة التعديل
 * ============================================================================
 */
const SITE_CONFIG = {
  brandName: "3D Go",
  brandTagline: "Idea to Reality",
  avatarUrl: "logo.png",
  verified: true,

  // الروابط والأرقام الرسمية
  whatsapp: {
    phone: "201055748340",
  },
  instagram: {
    url: "https://www.instagram.com/3d__g0?knvt=aHFzZ3J3dXR1OTc1",
    label: "@3d__g0",
  },
  facebook: {
    url: "https://www.facebook.com/share/1NAdgwM8CJ/",
  },
  phone: {
    raw: "+201055748340",
    display: "010 5574 8340",
    copyValue: "01055748340",
  },

  defaultTheme: "dark", // "dark" | "light"
  defaultLang: "ar",    // "ar" | "en"
};

const TRANSLATIONS = {
  ar: {
    dir: "rtl",
    langToggleLabel: "EN",
    langToggleAria: "التبديل إلى اللغة الإنجليزية",
    themeToggleAria: "تبديل المظهر",
    pageTitle: "3D Go | Idea to Reality",
    metaDescription: "3D Go — Idea to Reality | تواصل معنا مباشرة عبر واتساب، إنستجرام، فيسبوك، أو الاتصال الهاتفي.",
    eyebrow: "الحساب الرسمي",
    bio: "نحوّل فكرتك إلى واقع ملموس بدقة عالية ولمسة احترافية. يسعدنا تواصلكم واستفساراتكم مباشرة عبر القنوات الرسمية التالية.",
    channelsTitle: "قنوات التواصل المباشر",
    channelsSubtitle: "اختر الطريقة الأنسب للتواصل معنا فوراً",
    whatsappTitle: "واتساب",
    whatsappBadge: "الأسرع رداً",
    whatsappSubtitle: "محادثة فورية ومباشرة مع فريقنا",
    whatsappPrefill: "السلام عليكم، أرغب في الاستفسار عن خدمات 3D Go.",
    instagramTitle: "إنستجرام",
    facebookTitle: "فيسبوك",
    facebookSubtitle: "أحدث الأعمال والعروض",
    phoneTitle: "اتصال هاتفي مباشر",
    copyBtn: "نسخ",
    copiedBtn: "تم",
    saveContact: "حفظ جهة الاتصال",
    sharePage: "مشاركة",
    copyLink: "نسخ الرابط",
    footerRights: "جميع الحقوق محفوظة",
    toastCopiedPhone: "تم نسخ رقم الهاتف بنجاح",
    toastCopyError: "تعذّر النسخ، يرجى النسخ يدوياً",
    toastSavedContact: "تم تجهيز جهة اتصال 3D Go للحفظ",
    toastSharedLink: "تم نسخ رابط الصفحة للمشاركة",
    toastCopiedLink: "تم نسخ رابط الصفحة بنجاح",
    toastShareError: "تعذّرت المشاركة حالياً",
    toastDarkTheme: "تم تفعيل المظهر الداكن",
    toastLightTheme: "تم تفعيل المظهر الفاتح",
    toastLangSwitched: "تم التبديل إلى اللغة العربية",
  },
  en: {
    dir: "ltr",
    langToggleLabel: "عربي",
    langToggleAria: "Switch language to Arabic",
    themeToggleAria: "Toggle theme",
    pageTitle: "3D Go | Idea to Reality",
    metaDescription: "3D Go — Idea to Reality | Connect directly with us on WhatsApp, Instagram, Facebook, or phone.",
    eyebrow: "Official Profile",
    bio: "Turning your ideas into tangible reality with precision and craft. Reach out to us directly through any of our official channels.",
    channelsTitle: "Direct Channels",
    channelsSubtitle: "Choose your preferred way to connect with us",
    whatsappTitle: "WhatsApp",
    whatsappBadge: "Fastest Reply",
    whatsappSubtitle: "Start an instant chat with our team",
    whatsappPrefill: "Hello! I would like to inquire about 3D Go services.",
    instagramTitle: "Instagram",
    facebookTitle: "Facebook",
    facebookSubtitle: "Latest work & updates",
    phoneTitle: "Direct Phone Call",
    copyBtn: "Copy",
    copiedBtn: "Copied",
    saveContact: "Save Contact",
    sharePage: "Share",
    copyLink: "Copy Link",
    footerRights: "All rights reserved",
    toastCopiedPhone: "Phone number copied",
    toastCopyError: "Could not copy, please copy manually",
    toastSavedContact: "3D Go contact card is ready",
    toastSharedLink: "Page link copied for sharing",
    toastCopiedLink: "Page link copied to clipboard",
    toastShareError: "Unable to share right now",
    toastDarkTheme: "Dark mode enabled",
    toastLightTheme: "Light mode enabled",
    toastLangSwitched: "Switched to English",
  },
};

// ============================================================================
// الحالة العامة وتهيئة الموقع
// ============================================================================

const THEME_STORAGE_KEY = "3dgo_theme";
const LANG_STORAGE_KEY = "3dgo_lang";

let currentLang = SITE_CONFIG.defaultLang;
let toastTimer = null;
let copyResetTimer = null;

function initSite() {
  applyStaticBrandData();
  initLanguage();
  initTheme();
  bindActions();
  initInteractiveEffects();
}

function applyStaticBrandData() {
  setText("profile-name", SITE_CONFIG.brandName);
  setText("profile-role", SITE_CONFIG.brandTagline);
  setText("label-instagram", SITE_CONFIG.instagram.label);
  setText("label-phone", SITE_CONFIG.phone.display);
  setText("current-year", String(new Date().getFullYear()));

  setHref("link-instagram", SITE_CONFIG.instagram.url);
  setHref("link-facebook", SITE_CONFIG.facebook.url);
  setHref("link-phone", `tel:${SITE_CONFIG.phone.raw.replace(/\s+/g, "")}`);

  // Logo image with monogram fallback
  const avatarImg = document.getElementById("avatar-image");
  const avatarMonogram = document.getElementById("avatar-monogram");
  if (avatarImg && avatarMonogram) {
    avatarImg.src = SITE_CONFIG.avatarUrl;
    avatarImg.hidden = false;
    avatarMonogram.hidden = true;
    avatarImg.addEventListener("error", () => {
      avatarImg.hidden = true;
      avatarMonogram.hidden = false;
    });
  }

  // Verified badge visibility
  const verifiedBadge = document.getElementById("verified-badge");
  if (verifiedBadge) verifiedBadge.style.display = SITE_CONFIG.verified ? "grid" : "none";
}

// ============================================================================
// الترجمة الفورية (عربي / إنجليزي) مع تحديث الاتجاه RTL / LTR
// ============================================================================

function initLanguage() {
  const saved = safeGetStorage(LANG_STORAGE_KEY);
  currentLang = saved === "en" || saved === "ar" ? saved : SITE_CONFIG.defaultLang;
  applyLanguage(currentLang, false);

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const next = currentLang === "ar" ? "en" : "ar";
      switchLanguageAnimated(next);
    });
  }
}

function switchLanguageAnimated(nextLang) {
  const content = document.getElementById("translatable-content");
  if (content) {
    content.classList.add("is-switching");
    setTimeout(() => {
      currentLang = nextLang;
      applyLanguage(nextLang, true);
      safeSetStorage(LANG_STORAGE_KEY, nextLang);
      requestAnimationFrame(() => {
        content.classList.remove("is-switching");
      });
    }, 150);
  } else {
    currentLang = nextLang;
    applyLanguage(nextLang, true);
    safeSetStorage(LANG_STORAGE_KEY, nextLang);
  }
}

function applyLanguage(lang, notify) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.ar;
  const html = document.documentElement;
  html.setAttribute("lang", lang);
  html.setAttribute("dir", dict.dir);
  document.title = dict.pageTitle;

  const metaDesc = document.getElementById("meta-description");
  if (metaDesc) metaDesc.setAttribute("content", dict.metaDescription);

  // Update all [data-i18n] nodes
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  // Update WhatsApp pre-filled message in active language
  const waDigits = SITE_CONFIG.whatsapp.phone.replace(/\D/g, "");
  const waText = encodeURIComponent(dict.whatsappPrefill);
  setHref("link-whatsapp", `https://wa.me/${waDigits}?text=${waText}`);

  // Update toggle button label & aria labels
  setText("lang-toggle-label", dict.langToggleLabel);
  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.setAttribute("aria-label", dict.langToggleAria);
    langBtn.setAttribute("title", dict.langToggleAria);
  }

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.setAttribute("aria-label", dict.themeToggleAria);
    themeBtn.setAttribute("title", dict.themeToggleAria);
  }

  if (notify) {
    showToast(dict.toastLangSwitched);
  }
}

// ============================================================================
// المظهر (داكن / فاتح)
// ============================================================================

function initTheme() {
  const saved = safeGetStorage(THEME_STORAGE_KEY);
  const theme = saved === "light" || saved === "dark" ? saved : SITE_CONFIG.defaultTheme;
  applyTheme(theme);

  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      safeSetStorage(THEME_STORAGE_KEY, next);
      const dict = TRANSLATIONS[currentLang];
      showToast(next === "dark" ? dict.toastDarkTheme : dict.toastLightTheme);
    });
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const metaTheme = document.getElementById("theme-color-meta");
  if (metaTheme) {
    metaTheme.setAttribute("content", theme === "dark" ? "#030812" : "#ebf2f9");
  }
}

// ============================================================================
// الأزرار التفاعلية: نسخ الرقم، حفظ جهة الاتصال، مشاركة، نسخ رابط الصفحة
// ============================================================================

function bindActions() {
  const copyPhoneBtn = document.getElementById("copy-phone-btn");
  const copyPhoneText = document.getElementById("copy-phone-text");
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener("click", async () => {
      const dict = TRANSLATIONS[currentLang];
      const copied = await copyToClipboard(SITE_CONFIG.phone.copyValue || SITE_CONFIG.phone.raw);
      if (copied) {
        if (copyPhoneText) copyPhoneText.textContent = dict.copiedBtn;
        showToast(dict.toastCopiedPhone);
        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => {
          if (copyPhoneText) copyPhoneText.textContent = TRANSLATIONS[currentLang].copyBtn;
        }, 1800);
      } else {
        showToast(dict.toastCopyError);
      }
    });
  }

  const saveBtn = document.getElementById("save-contact-btn");
  if (saveBtn) saveBtn.addEventListener("click", downloadVCard);

  const shareBtn = document.getElementById("share-btn");
  if (shareBtn) shareBtn.addEventListener("click", sharePage);

  const copyLinkBtn = document.getElementById("copy-link-btn");
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener("click", async () => {
      const dict = TRANSLATIONS[currentLang];
      const copied = await copyToClipboard(window.location.href);
      showToast(copied ? dict.toastCopiedLink : dict.toastCopyError);
    });
  }
}

function downloadVCard() {
  const dict = TRANSLATIONS[currentLang];
  const cleanPhone = SITE_CONFIG.phone.raw.replace(/\s+/g, "");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${SITE_CONFIG.brandName}`,
    `N:${SITE_CONFIG.brandName};;;;`,
    `ORG:${SITE_CONFIG.brandName}`,
    `TITLE:${SITE_CONFIG.brandTagline}`,
    `TEL;TYPE=CELL,VOICE:${cleanPhone}`,
    `URL:${SITE_CONFIG.instagram.url}`,
    `NOTE:${dict.bio}`,
    "END:VCARD",
  ];
  const blob = new Blob([lines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "3D-Go.vcf";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(dict.toastSavedContact);
}

async function sharePage() {
  const dict = TRANSLATIONS[currentLang];
  const shareData = {
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.brandTagline}`,
    text: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.brandTagline}`,
    url: window.location.href,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }

  const copied = await copyToClipboard(window.location.href);
  showToast(copied ? dict.toastSharedLink : dict.toastShareError);
}

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

// ============================================================================
// تأثيرات تفاعلية فاخرة لأجهزة اللابتوب والماوس (إضاءة + إمالة 3D خفيفة)
// ============================================================================

function initInteractiveEffects() {
  const card = document.getElementById("profile-card");
  const tiltWrap = document.getElementById("card-tilt");
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!card || !isFinePointer || reducedMotion) return;

  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.setProperty("--spot-x", `${x}px`);
    card.style.setProperty("--spot-y", `${y}px`);
    card.style.setProperty("--spot-opacity", "1");

    // Subtle executive 3D tilt (only on wide screens so it feels weighted and refined)
    if (tiltWrap && window.innerWidth >= 840) {
      const normX = (x / rect.width - 0.5) * 2;
      const normY = (y / rect.height - 0.5) * 2;
      const rotateY = normX * 2.2;
      const rotateX = -normY * 2.2;
      tiltWrap.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    }
  });

  card.addEventListener("pointerleave", () => {
    card.style.setProperty("--spot-opacity", "0");
    if (tiltWrap) {
      tiltWrap.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
  });
}

// ============================================================================
// أدوات مساعدة
// ============================================================================

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && value !== undefined && value !== null) {
    el.textContent = value;
  }
}

function setHref(id, value) {
  const el = document.getElementById(id);
  if (el && value) {
    el.setAttribute("href", value);
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

function safeGetStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors
  }
}

document.addEventListener("DOMContentLoaded", initSite);
