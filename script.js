document.documentElement.classList.add("js-enabled");

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuToggle && navigation) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const projectDialog = document.querySelector("#project-dialog");
const projectDialogTitle = document.querySelector("#project-dialog-title");
const projectDialogImage = document.querySelector("#project-dialog-image");
const projectDialogNote = document.querySelector("#project-dialog-note");
const projectDialogLiveLink = document.querySelector("#project-dialog-live");
const projectPreviewTriggers = document.querySelectorAll(".project-preview-trigger");

if (
  projectDialog instanceof HTMLDialogElement &&
  projectDialogTitle &&
  projectDialogImage instanceof HTMLImageElement &&
  projectDialogNote &&
  projectDialogLiveLink instanceof HTMLAnchorElement
) {
  projectPreviewTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      projectDialogTitle.textContent = trigger.dataset.projectName || "Project preview";
      projectDialogImage.src = trigger.dataset.projectImage || "";
      projectDialogImage.alt = trigger.dataset.projectAlt || "";
      projectDialogNote.textContent = trigger.dataset.projectNote || "";

      const liveWebsite = trigger.dataset.projectLive;
      if (liveWebsite) {
        projectDialogLiveLink.href = liveWebsite;
        projectDialogLiveLink.hidden = false;
      } else {
        projectDialogLiveLink.removeAttribute("href");
        projectDialogLiveLink.hidden = true;
      }

      projectDialog.showModal();
    });
  });

  projectDialog.querySelector(".dialog-close")?.addEventListener("click", () => {
    projectDialog.close();
  });

  projectDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      projectDialog.close();
    }
  });

  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) projectDialog.close();
  });
}

const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");

if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim();
    const service = String(formData.get("service"));
    const message = String(formData.get("message")).trim();
    const subject = `Website enquiry: ${service}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service}`,
      "",
      message
    ].join("\n");
    const mailto = `mailto:ugochukwudivine370@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    formNote.textContent = "Your email app should open with your message ready. Review it there, then send it to us.";
    window.location.href = mailto;
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());