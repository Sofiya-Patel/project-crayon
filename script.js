document.querySelector("#interestForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  // Collect form data
  const formData = {
    enquiryType: document.querySelector("#enquiryType").value,
    grade: document.querySelector("#grade").value,
    board: document.querySelector("#board").value,
    firstName: document.querySelector("#firstName").value,
    surname: document.querySelector("#surname").value,
    country: document.querySelector("#country").value,
    city: document.querySelector("#city").value,
    phone: document.querySelector("#phone").value,
    email: document.querySelector("#email").value,
    consent: document.querySelector("#consent").checked
  };

  try {
    const res = await fetch("http://localhost:3000/submit-form", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const result = await res.json();
    alert(result.message);
    document.querySelector("#interestForm").reset();
  } catch (err) {
    alert("Error submitting form!");
    console.error(err);
  }
});

function validateForm() {
  let valid = true;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[6-9]\d{9}$/;

  // Clear previous errors
  document.querySelectorAll(".is-invalid").forEach(el => el.classList.remove("is-invalid"));

  // Required field IDs
  const requiredFields = [
    "enquiryType", "grade", "board",
    "firstName", "surname", "country", "phone", "email"
  ];

  // Validate required dropdowns and inputs
  requiredFields.forEach(id => {
    const field = document.querySelector(`#${id}`);
    if (!field.value.trim()) {
      field.classList.add("is-invalid");
      valid = false;
    }
  });

  // Validate email
  const email = document.querySelector("#email");
  if (!emailPattern.test(email.value)) {
    email.classList.add("is-invalid");
    valid = false;
  }

  // Validate phone
  const phone = document.querySelector("#phone");
  if (!phonePattern.test(phone.value)) {
    phone.classList.add("is-invalid");
    valid = false;
  }

  // Validate consent checkbox
  const consent = document.querySelector("#consent");
  if (!consent.checked) {
    consent.classList.add("is-invalid");
    valid = false;
  }

  return valid;
}
