/* ==========================================================================
   YONA SUPPORT — Script principal
   - Cambio de idioma ES / EN (persistido en localStorage)
   - Menú móvil
   - Año dinámico del pie de página
   - Verificación reCAPTCHA antes de abrir el formulario de contacto
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     1. Diccionario de textos de interfaz
     (los contenidos largos usan bloques data-lang="es|en" en el HTML)
     ------------------------------------------------------------------ */
  var I18N = {
    es: {
      "nav.terminal": "Terminal",
      "nav.blog": "Hangar de redacción",
      "nav.dev": "Hangar de desarrollo",
      "nav.shop": "Artículos disponibles",
      "nav.contact": "Contacto",
      "lang.switch": "Cambiar a inglés",
      "common.readMore": "Leer más",
      "common.code": "Código",
      "common.demo": "Demo",
      "common.seeMore": "Ver más",
      "terminal.badge": "SISTEMA ACTIVO",
      "terminal.card1.title": "Navegación digital",
      "terminal.card1.desc": "Artículos sobre tecnología, desarrollo web y tendencias digitales.",
      "terminal.card2.title": "Proyectos en vuelo",
      "terminal.card2.desc": "Aplicaciones y herramientas construidas con tecnologías actuales.",
      "terminal.card3.title": "Frecuencia de contacto",
      "terminal.card3.desc": "Redes sociales y formulario de contacto vía Google Forms.",
      "blog.badge": "HANGAR DE REDACCIÓN",
      "blog.title": "Bitácora de vuelo",
      "blog.subtitle": "Artículos sobre tecnología, desarrollo y finanzas digitales.",
      "blog.section.info": "Infórmate",
      "blog.section.courses": "Cursos",
      "blog.backShort": "Volver al hangar",
      "dev.badge": "HANGAR DE DESARROLLO",
      "dev.title": "Proyectos en vuelo",
      "dev.subtitle": "Exhibición de proyectos tecnológicos — cada uno una misión completada.",
      "dev.section.services": "Servicios",
      "dev.section.apps": "Aplicativos",
      "shop.badge": "ARTÍCULOS DISPONIBLES",
      "shop.title": "Disponibles",
      "shop.subtitle": "Catálogo de artículos, accesorios y servicios disponibles para ti.",
      "contact.badge": "CONTACTO",
      "contact.title": "Contáctame",
      "contact.subtitle": "Redes sociales y formulario de contacto directo.",
      "contact.socials": "REDES Y CONTACTO",
      "contact.formTitle": "FORMULARIO DE CONTACTO",
      "contact.captchaText": "Completa la verificación y accede al formulario para concretar la solicitud de algunos de nuestros servicios.",
      "contact.verified": "¡Verificación completada!",
      "contact.verifiedDesc": "Haz clic en el botón para abrir el formulario de contacto.",
      "contact.openForm": "Abrir formulario de contacto",
      "footer.rights": "Todos los derechos reservados",
      "nf.title": "Página no encontrada",
      "nf.home": "Volver al inicio"
    },
    en: {
      "nav.terminal": "Terminal",
      "nav.blog": "Writing hangar",
      "nav.dev": "Development hangar",
      "nav.shop": "Available items",
      "nav.contact": "Contact",
      "lang.switch": "Switch to Spanish",
      "common.readMore": "Read more",
      "common.code": "Code",
      "common.demo": "Demo",
      "common.seeMore": "See more",
      "terminal.badge": "SYSTEM ONLINE",
      "terminal.card1.title": "Digital navigation",
      "terminal.card1.desc": "Articles about technology, web development and digital trends.",
      "terminal.card2.title": "Projects in flight",
      "terminal.card2.desc": "Applications and tools built with today's technologies.",
      "terminal.card3.title": "Contact frequency",
      "terminal.card3.desc": "Social networks and contact form via Google Forms.",
      "blog.badge": "WRITING HANGAR",
      "blog.title": "Flight log",
      "blog.subtitle": "Articles about technology, development and digital finance.",
      "blog.section.info": "Get informed",
      "blog.section.courses": "Courses",
      "blog.backShort": "Back to the hangar",
      "dev.badge": "DEVELOPMENT HANGAR",
      "dev.title": "Projects in flight",
      "dev.subtitle": "Showcase of technology projects — each one a completed mission.",
      "dev.section.services": "Services",
      "dev.section.apps": "Applications",
      "shop.badge": "AVAILABLE ITEMS",
      "shop.title": "Available",
      "shop.subtitle": "Catalog of items, accessories and services available for you.",
      "contact.badge": "CONTACT",
      "contact.title": "Get in touch",
      "contact.subtitle": "Social networks and direct contact form.",
      "contact.socials": "SOCIAL & CONTACT",
      "contact.formTitle": "CONTACT FORM",
      "contact.captchaText": "Complete the verification and open the form to request any of our services.",
      "contact.verified": "Verification complete!",
      "contact.verifiedDesc": "Click the button to open the contact form.",
      "contact.openForm": "Open contact form",
      "footer.rights": "All rights reserved",
      "nf.title": "Page not found",
      "nf.home": "Return to home"
    }
  };

  var STORAGE_KEY = "lang";

  function getLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "es" || saved === "en") return saved;
    } catch (e) { /* localStorage no disponible */ }
    return "es";
  }

  function applyLang(lang) {
    var dict = I18N[lang] || I18N.es;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = dict[el.getAttribute("data-i18n")];
      if (value != null) el.textContent = value;
    });

    document.querySelectorAll(".lang-toggle").forEach(function (btn) {
      btn.textContent = lang === "es" ? "EN" : "ES";
      btn.setAttribute("aria-label", dict["lang.switch"]);
      btn.setAttribute("title", dict["lang.switch"]);
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* noop */ }
  }

  /* ------------------------------------------------------------------
     2. Menú móvil
     ------------------------------------------------------------------ */
  function initMobileMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      menu.hidden = open;
    });
  }

  /* ------------------------------------------------------------------
     3. reCAPTCHA → formulario de contacto (Google Forms)
     ------------------------------------------------------------------ */
  function initContactGate() {
    var box = document.getElementById("recaptcha-box");
    if (!box) return;

    var pending = document.getElementById("contact-pending");
    var verified = document.getElementById("contact-verified");
    var siteKey = box.getAttribute("data-sitekey");

    window.onRecaptchaSuccess = function () {
      pending.hidden = true;
      verified.hidden = false;
    };

    window.onRecaptchaLoad = function () {
      if (!window.grecaptcha || box.childElementCount > 0) return;
      try {
        window.grecaptcha.render(box, {
          sitekey: siteKey,
          callback: "onRecaptchaSuccess",
          theme: "dark"
        });
      } catch (err) {
        console.error("reCAPTCHA render error:", err);
      }
    };

    var script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit";
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }

  /* ------------------------------------------------------------------
     4. Inicialización
     ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    applyLang(getLang());

    document.querySelectorAll(".lang-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(document.documentElement.lang === "es" ? "en" : "es");
      });
    });

    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });

    initMobileMenu();
    initContactGate();
  });
})();
