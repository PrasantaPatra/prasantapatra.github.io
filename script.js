
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Automatically update copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Scroll animations
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// Back to top button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 350);
});


// Formspree AJAX submission
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const submitBtn = document.getElementById("submitBtn");

contactForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  formNote.textContent = "";

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: {
        "Accept": "application/json"
      }
    });

    if (response.ok) {
      formNote.textContent =
        "✓ Thank you! Your message has been sent successfully.";

      formNote.style.color = "#3bd99b";

      contactForm.reset();

    } else {
      formNote.textContent =
        "Unable to send your message. Please try again.";

      formNote.style.color = "#ff7777";
    }

  } catch (error) {
    formNote.textContent =
      "Something went wrong. Please try again.";

    formNote.style.color = "#ff7777";
  }

  submitBtn.disabled = false;
  submitBtn.textContent = "Send Message →";
});
