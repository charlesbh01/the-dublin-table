/* =========================================================
   The Dublin Table – JavaScript (one file, used on every page)

   1. Mobile navigation is initialized in each page head for resilience
   2. Gallery: view a larger photo (gallery.html)
   3. Contact form validation (contact.html)
   4. Fallback box if a photo cannot load
   5. Current year in the footer

   Each part only runs if its HTML exists on the current page.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  setUpGallery();
  setUpContactForm();
  setUpImageFallbacks();
  setFooterYear();
});

/* ---------- 2. Gallery: larger photo view ---------- */
function setUpGallery() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeButton = document.getElementById("lightbox-close");
  let lastButton = null; // the photo button that opened the view

  // Every photo in the gallery is inside a button
  document.querySelectorAll(".gallery-open").forEach(function (button) {
    button.addEventListener("click", function () {
      const image = button.querySelector("img");
      if (!image) return; // photo could not load
      lastButton = button;
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = button.dataset.caption || image.alt;
      lightbox.showModal(); // the <dialog> keeps keyboard focus inside it
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", function () {
    lightbox.close();
  });

  // Clicking the dark area around the photo also closes it
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });

  // The Escape key closes a <dialog> automatically.
  // When it closes (in any way), return focus to the photo that was opened.
  lightbox.addEventListener("close", function () {
    if (lastButton) lastButton.focus();
  });
}

/* ---------- 3. Contact form validation ----------
   IMPORTANT: this is a demonstration form. No email service is
   connected, so messages are NOT sent anywhere. The form checks the
   fields and then tells the visitor clearly that nothing was sent. */
function setUpContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const errorSummary = document.getElementById("error-summary");
  const errorList = document.getElementById("error-list");
  const successBox = document.getElementById("form-success");

  // Each field with the check it needs and the message to show
  const fields = [
    {
      input: document.getElementById("name"),
      check: function (value) {
        if (value === "") return "Enter your name.";
        if (value.length < 2) return "Your name must be at least 2 characters long.";
        return "";
      }
    },
    {
      input: document.getElementById("email"),
      check: function (value) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // something@something.something
        if (value === "") return "Enter your email address.";
        if (!emailPattern.test(value)) return "Enter an email address in the correct format, like name@example.com.";
        return "";
      }
    },
    {
      input: document.getElementById("message"),
      check: function (value) {
        if (value === "") return "Enter your message.";
        if (value.length < 10) return "Your message must be at least 10 characters long.";
        return "";
      }
    }
  ];

  // Show (or clear) the error message under one field
  function showFieldError(input, message) {
    document.getElementById(input.id + "-error").textContent = message;
    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
  }

  function validateField(field) {
    const message = field.check(field.input.value.trim());
    showFieldError(field.input, message);
    return message;
  }

  let validationStarted = false;

  // Keep field messages and the linked summary in sync. Rebuild the summary
  // only when its messages change, avoiding repeated live announcements.
  function updateErrors() {
    const errors = [];
    fields.forEach(function (field) {
      const message = validateField(field);
      if (message) errors.push({ id: field.input.id, message: message });
    });

    const currentLinks = Array.from(errorList.querySelectorAll("a"));
    const unchanged = currentLinks.length === errors.length &&
      errors.every(function (error, index) {
        return currentLinks[index].getAttribute("href") === "#" + error.id &&
          currentLinks[index].textContent === error.message;
      });

    if (!unchanged) {
      errorList.replaceChildren();
      errors.forEach(function (error) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = "#" + error.id;
        link.textContent = error.message;
        link.addEventListener("click", function (event) {
          event.preventDefault();
          document.getElementById(error.id).focus();
        });
        item.appendChild(link);
        errorList.appendChild(item);
      });
    }
    errorSummary.hidden = errors.length === 0;
    return errors;
  }

  fields.forEach(function (field) {
    field.input.addEventListener("input", function () {
      successBox.hidden = true;
      // Do not show errors before the first attempt or move focus while typing.
      if (validationStarted) updateErrors();
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // this demonstration never sends a message
    successBox.hidden = true;
    validationStarted = true;
    if (updateErrors().length > 0) {
      errorSummary.focus();
      return;
    }

    // All fields are valid: explain that nothing was really sent
    errorSummary.hidden = true;
    document.getElementById("success-name").textContent = fields[0].input.value.trim();
    form.reset();
    validationStarted = false;
    successBox.hidden = false;
    successBox.focus();
  });

  // Enable the demonstration only after native submission is intercepted.
  const submitButton = form.querySelector("button");
  submitButton.type = "submit";
  submitButton.disabled = false;
  document.getElementById("demo-fields").disabled = false;
  document.getElementById("form-js-note").hidden = true;
}

/* ---------- 4. Image fallback ----------
   If a photo file is missing, replace it with a neutral box that shows
   the image description, so the layout does not break. */
function setUpImageFallbacks() {
  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    function showFallback() {
      const box = document.createElement("div");
      box.className = "img-fallback";
      box.setAttribute("role", "img");
      box.textContent = "Photo unavailable: " + img.alt;
      box.setAttribute("aria-label", box.textContent);
      const button = img.closest(".gallery-open");
      const hadFocus = button && button.contains(document.activeElement);
      // A missing photograph has a description, but no enlargement action.
      (button || img).replaceWith(box);
      if (hadFocus) {
        box.tabIndex = -1;
        box.focus();
      }
    }

    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    } else {
      img.addEventListener("error", showFallback);
    }
  });
}

/* ---------- 5. Footer year ---------- */
function setFooterYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}
