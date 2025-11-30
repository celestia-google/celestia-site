/* =======================================
   CELESTIA – SCRIPT GLOBAL
======================================= */

/* ---- CAMBIO DE IDIOMA ---- */
const translations = {
  es: {
    "nav.home": "Inicio",
    "nav.solutions": "Soluciones",
    "nav.company": "Empresa",
    "nav.support": "Soporte",
    "nav.contact": "Contacto",

    "contact.title": "Contacto",
    "contact.subtitle": "Completá este formulario y te respondemos hoy.",
    "contact.name": "Nombre",
    "contact.email": "Email",
    "contact.phone": "Teléfono",
    "contact.message": "Mensaje",
    "contact.send": "Enviar mensaje",
  },
  en: {
    "nav.home": "Home",
    "nav.solutions": "Solutions",
    "nav.company": "Company",
    "nav.support": "Support",
    "nav.contact": "Contact",

    "contact.title": "Contact",
    "contact.subtitle": "Fill out the form, we answer the same day.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.phone": "Phone",
    "contact.message": "Message",
    "contact.send": "Send message",
  }
};

function setLanguage(lang) {
  const dict = translations[lang];

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.documentElement.lang = lang;
}

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

setLanguage("es");

/* ---- WIZARD (solo si existe) ---- */
if (document.getElementById("wizard-next")) {
  let wizardStep = 1;

  function updateWizard() {
    document.querySelectorAll(".wizard-step").forEach(step => {
      step.classList.toggle("active", Number(step.dataset.step) === wizardStep);
    });

    document.querySelectorAll(".step-pill").forEach(pill => {
      pill.classList.toggle("active", Number(pill.dataset.stepPill) === wizardStep);
    });
  }

  document.getElementById("wizard-prev").addEventListener("click", () => {
    if (wizardStep > 1) { wizardStep--; updateWizard(); }
  });

  document.getElementById("wizard-next").addEventListener("click", () => {
    if (wizardStep < 3) {
      wizardStep++;
      updateWizard();
    } else {
      alert("Postulación lista para enviar.");
    }
  });

  updateWizard();
}

/* ---- FORMULARIO CONTACTO (si existe) ---- */
if (document.getElementById("contact-form")) {
  document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("contact-nombre").value;
    const email = document.getElementById("contact-email").value;
    const tel = document.getElementById("contact-telefono").value;
    const msg = document.getElementById("contact-mensaje").value;

    const body =
      "Nombre: " + nombre + "%0A" +
      "Email: " + email + "%0A" +
      "Teléfono: " + tel + "%0A" +
      "Mensaje: " + msg;

    window.location.href =
      "mailto:soporte@celestia.com?subject=Contacto desde web&body=" + body;
  });
}
