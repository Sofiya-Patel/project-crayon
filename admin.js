// Simple login credentials
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";

document.addEventListener("DOMContentLoaded", () => {
  const loginSection = document.getElementById("loginSection");
  const adminSection = document.getElementById("adminSection");
  const loginBtn = document.getElementById("loginBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const loginError = document.getElementById("loginError");

  // Auto-login if session is stored
  if (sessionStorage.getItem("isAdminLoggedIn") === "true") {
    showAdminPage();
  }

  // Handle login
  loginBtn.addEventListener("click", () => {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      sessionStorage.setItem("isAdminLoggedIn", "true");
      showAdminPage();
    } else {
      loginError.textContent = "Invalid username or password!";
    }
  });

  // Handle logout
  logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem("isAdminLoggedIn");
    adminSection.classList.add("d-none");
    loginSection.classList.remove("d-none");
  });

  // Function to show admin dashboard
  async function showAdminPage() {
    loginSection.classList.add("d-none");
    adminSection.classList.remove("d-none");
    await loadSubmissions();
  }

  // Load data into table
  async function loadSubmissions() {
    const tableBody = document.getElementById("submissionsTableBody");
    try {
      const response = await fetch("http://localhost:3000/api/submissions");
      const submissions = await response.json();

      tableBody.innerHTML = "";
      if (submissions.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" class="text-center">No submissions yet.</td></tr>`;
        return;
      }

      submissions.forEach(entry => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${entry.firstname}</td>
          <td>${entry.surname}</td>
          <td>${entry.email}</td>
          <td>${entry.phone}</td>
          <td>${entry.country}</td>
          <td>${entry.city}</td>
        `;
        tableBody.appendChild(row);
      });
    } catch (err) {
      tableBody.innerHTML = `<tr><td colspan="6" class="text-danger text-center">Error loading data.</td></tr>`;
    }
  }
});

