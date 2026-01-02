const navToggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("menu");
const links = document.querySelectorAll(".nav__links a");
const internalLinks = document.querySelectorAll('a[href^="#"]');
const form = document.querySelector(".form");
const feedback = document.querySelector(".form__feedback");

/* Mobile menu toggle */
if (navToggle && menu) {
  navToggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

/* Close menu on link click and smooth scroll */
links.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (targetId && targetId.startsWith("#")) {
      event.preventDefault();
      const section = document.querySelector(targetId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
    if (menu) {
      menu.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
    }
  });
});

/* Smooth scroll for other internal anchors (CTA buttons, etc.) */
internalLinks.forEach((link) => {
  if (link.closest('.nav__links')) return; // nav handled above
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (targetId && targetId.startsWith("#")) {
      event.preventDefault();
      const section = document.querySelector(targetId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});

/* Simple client-side validation feedback */
if (form && feedback) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      feedback.textContent = "Fill in all fields to send.";
      feedback.style.color = "#f59e0b";
      return;
    }

    const emailValid = /\S+@\S+\.\S+/.test(email);
    if (!emailValid) {
      feedback.textContent = "Enter a valid email address.";
      feedback.style.color = "#f59e0b";
      return;
    }

    feedback.textContent = "Message Sent!";
    feedback.style.color = "#22d3ee";
    form.reset();
  });
}
