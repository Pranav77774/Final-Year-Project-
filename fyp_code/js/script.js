// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Frontend-only contact form validation.
// Connect this form to a Django endpoint when the backend is ready.
const contactForm = document.querySelector("#contactForm");

if (contactForm) {
  const feedback = document.querySelector("#formFeedback");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.textContent = "";

    const fields = [
      { input: contactForm.elements.name, message: "Please enter your name." },
      {
        input: contactForm.elements.email,
        message: "Please enter a valid email address.",
      },
      {
        input: contactForm.elements.message,
        message: "Please enter a message.",
      },
    ];

    let firstInvalid = null;

    fields.forEach(({ input, message }) => {
      const wrapper = input.closest(".form-field");
      const error = wrapper.querySelector(".field-error");
      let errorMessage = "";

      if (!input.value.trim()) {
        errorMessage = message;
      } else if (
        input.type === "email" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())
      ) {
        errorMessage = message;
      }

      wrapper.classList.toggle("has-error", Boolean(errorMessage));
      error.textContent = errorMessage;

      if (errorMessage && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // No data is sent or stored yet; this is a frontend demonstration.
    feedback.textContent = "Thank you. Your message has been validated.";
    contactForm.reset();
  });

  contactForm.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("input", () => {
      const wrapper = input.closest(".form-field");
      wrapper.classList.remove("has-error");
      wrapper.querySelector(".field-error").textContent = "";
    });
  });
}
