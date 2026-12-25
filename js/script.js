const SITE_CONFIG = {
  whatsappNumber: "244976757240"
};

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const displayPhone = document.querySelector("#display-phone");
const floatingWhatsApp = document.querySelector("#whatsapp-float");

if (displayPhone) displayPhone.textContent = "+" + SITE_CONFIG.whatsappNumber;
if (floatingWhatsApp) {
  floatingWhatsApp.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  floatingWhatsApp.target = "_blank";
  floatingWhatsApp.rel = "noopener noreferrer";
}
if (floatingWhatsApp) {
  floatingWhatsApp.href = "#contacto";
}

const contactForm = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name").trim();
    const phone = formData.get("phone").trim();
    const subject = formData.get("subject");
    const message = formData.get("message").trim();

    const text = [
      "Olá, Valdemar. O meu nome é " + name + ".",
      "O meu contacto: " + phone,
      "Assunto: " + subject,
      message ? "Mensagem: " + message : ""
    ].filter(Boolean).join("\\n");

    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    feedback.textContent = "A tua mensagem foi preparada no WhatsApp. Confirma os dados antes de enviar.";
    feedback.style.color = "#28634b";
  });
}
