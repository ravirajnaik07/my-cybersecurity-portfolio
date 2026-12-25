"use strict";

const CONTACT_EMAIL = "";
const RESUME_FILE = "";

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      navLinks.classList.remove("is-open");
    }
  });
}

const resumeButton = document.querySelector("#resume-download");
const resumeMessage = document.querySelector("#resume-message");

if (resumeButton && resumeMessage) {
  resumeButton.addEventListener("click", () => {
    if (!RESUME_FILE) {
      resumeMessage.textContent = "Resume isn't configured yet. Add the file path in script.js and place the PDF in the project.";
      return;
    }
    const link = document.createElement("a");
    link.href = RESUME_FILE;
    link.download = "";
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    resumeMessage.textContent = "Your resume download has started.";
  });
}

const contactForm = document.querySelector("#contact-form");
const contactFeedback = document.querySelector("#form-feedback");

if (contactForm && contactFeedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    if (!CONTACT_EMAIL) {
      contactFeedback.textContent = "Message not sent: configure CONTACT_EMAIL in script.js or connect a backend service.";
      return;
    }

    const formData = new FormData(contactForm);
    const subject = encodeURIComponent(String(formData.get("subject")));
    const body = encodeURIComponent(
      `From: ${String(formData.get("name"))} (${String(formData.get("email"))})\n\n${String(formData.get("message"))}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    contactFeedback.textContent = "Your email app should open with the message prepared. Sending is completed by you in that app.";
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());
