document.addEventListener("DOMContentLoaded", function () {

  // Initialize EmailJS
  emailjs.init("P8IDi86lOXcX4AGkF");

  const form = document.getElementById("contact-form");

  if (!form) {
    console.error("Contact form not found!");
    return;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Set time field
    const timeField = form.querySelector('input[name="time"]');
    if (timeField) {
      timeField.value = new Date().toLocaleString();
    }

    emailjs.sendForm(
      "service_ufgmfxz", 
      "template_gbxvjpa",
      form
    )
    .then(function () {
      alert("Thank you! Your request has been sent successfully.");
      form.reset();
    })
    .catch(function (error) {
      alert("Failed to send. Please try again.");
      console.error("EmailJS Error:", error);
    });
  });

});
