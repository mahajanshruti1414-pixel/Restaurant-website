const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

const fields = {
  name: {
    input: document.getElementById("name"),
    error: document.getElementById("name-error"),
    message: "Please enter your name."
  },
  email: {
    input: document.getElementById("email"),
    error: document.getElementById("email-error"),
    message: "Please enter a valid email address."
  },
  message: {
    input: document.getElementById("message"),
    error: document.getElementById("message-error"),
    message: "Please enter your message."
  }
};

function validateField(field) {
  const value = field.input.value.trim();
  let isValid = value !== "";

  if (field.input.type === "email" && isValid) {
    isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  field.input.classList.toggle("invalid", !isValid);
  field.error.textContent = isValid ? "" : field.message;
  field.input.setAttribute("aria-invalid", String(!isValid));
  return isValid;
}

Object.values(fields).forEach((field) => {
  field.input.addEventListener("blur", () => validateField(field));
  field.input.addEventListener("input", () => {
    if (field.input.classList.contains("invalid")) {
      validateField(field);
    }
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const isValid = Object.values(fields)
    .map(validateField)
    .every(Boolean);

  if (!isValid) {
    formStatus.textContent = "";
    const firstInvalidField = Object.values(fields)
      .find((field) => field.input.classList.contains("invalid"));

    firstInvalidField.input.focus();
    return;
  }

  formStatus.textContent = "Thank you! Your message has been sent.";
  contactForm.reset();

  Object.values(fields).forEach((field) => {
    field.input.classList.remove("invalid");
    field.input.removeAttribute("aria-invalid");
  });
});
