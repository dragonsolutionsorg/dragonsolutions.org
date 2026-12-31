document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  const quoteForm = document.getElementById("quoteForm");
  const formNote = document.getElementById("formNote");
  if (quoteForm && formNote) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      formNote.textContent = "Quote request captured. Connect this form to your backend or Formspree endpoint for live submissions.";
      quoteForm.reset();
    });
  }
});
