
document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     Registration Form
  ========================= */

  const registrationForm = document.getElementById("registration-form");
  const statusEl = document.getElementById("registration-status");

  function showStatus(type, message) {
    if (!statusEl) return;
    statusEl.className = "status-message " + (type || "");
    statusEl.textContent = message;
  }

  if (registrationForm) {
    registrationForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      showStatus("info", "Submitting your registration...");

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const course = document.getElementById("course").value;
      const mode = document.getElementById("mode").value;
      const notes = document.getElementById("notes").value.trim();

      if (!fullName || !email || !course) {
        showStatus(
          "error",
          "Please fill in full name, email, and select a course."
        );
        return;
      }

      const registrationData = {
        fullName,
        email,
        course,
        mode,
        notes,
      };

      try {
        const response = await fetch("http://localhost:5000/api/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(registrationData),
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(data.message || "Failed to submit registration.");
        }

        showStatus(
          "success",
          data.message || "Registration saved successfully."
        );
        registrationForm.reset();

      } catch (err) {
        console.error(err);
        showStatus("error", "Error: " + err.message);
      }
    });
  }

  /* =========================
     Contact Form
     (Inquiries & Complaints)
  ========================= */

  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");

  function showContactStatus(type, message) {
    if (!contactStatus) return;
    contactStatus.className = "status-message " + (type || "");
    contactStatus.textContent = message;
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      showContactStatus("info", "Sending your message...");

      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !subject || !message) {
        showContactStatus("error", "Please fill in all fields.");
        return;
      }

      const contactData = {
        name,
        email,
        subject,
        message,
        category: "Inquiry / Complaint",
      };

      try {
        const response = await fetch("http://localhost:5000/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(contactData),
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(data.message || "Failed to send message.");
        }

        showContactStatus(
          "success",
          "Your inquiry or complaint has been sent successfully."
        );
        contactForm.reset();

      } catch (error) {
        console.error(error);
        showContactStatus("error", "Error: " + error.message);
      }
    });
  }

  console.log("FlowerLex front-end Feedback.js loaded");
});

function toggleMenu() {
  var mobileMenu = document.getElementById('mobileMenu');
  var overlay = document.getElementById('overlay');
  
  if (mobileMenu.classList.contains('active')) {
    mobileMenu.classList.remove('active');
    overlay.classList.remove('active');
  } else {
    mobileMenu.classList.add('active');
    overlay.classList.add('active');
  }
}