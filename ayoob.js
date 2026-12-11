document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const nameInput = document.getElementById("name").value.trim();
      feedback.textContent = "Thank you, " + nameInput + "! Your message has been received by our Babylon branch.";
      contactForm.reset();
    });
  }
});