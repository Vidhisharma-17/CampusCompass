// public/login.js
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const messageEl = document.getElementById("message");
  messageEl.textContent = "";

  try {
    const res = await fetch("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (!res.ok) {
      messageEl.textContent = data.msg || "Login failed";
      return;
    }
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    localStorage.setItem("username", data.username);

    if (data.role === "super_admin") window.location.href = "super_admin_dashboard.html";
    else if (data.role === "admin") window.location.href = "dashboard.html";
    else window.location.href = "visitor.html";
  } catch (err) {
    console.error(err);
    messageEl.textContent = "Server error";
  }
});

document.getElementById("visitorBtn").addEventListener("click", () => {
  localStorage.setItem("role", "visitor");
  window.location.href = "visitor.html";
});
