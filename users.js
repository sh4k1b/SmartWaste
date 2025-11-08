// Handles login and registration using localStorage

document.getElementById("loginBtn").addEventListener("click", loginUser);

function loginUser() {
  const username = document.getElementById("username").value.trim();

  if (username === "") {
    alert("⚠️ Please enter your username.");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (!users[username]) {
    users[username] = { points: 0 };
    alert(`👋 Welcome, ${username}! New account created.`);
  } else {
    alert(`👋 Welcome back, ${username}!`);
  }

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", username);

  window.location.href = "home.html";
}
