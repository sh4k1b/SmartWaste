// WasteSmart – Main App Logic

let wasteDatabase = {};
let currentUser = localStorage.getItem("currentUser");
let users = JSON.parse(localStorage.getItem("users")) || {};

window.onload = () => {
  if (!currentUser) {
    window.location.href = "index.html";
    return;
  }

  document.getElementById("userName").innerText = currentUser;
  document.getElementById("userPoints").innerText = users[currentUser].points;
};

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
});

// Load dataset
fetch("wasteData.json")
  .then(response => response.json())
  .then(data => (wasteDatabase = data))
  .catch(err => console.error("Error loading dataset:", err));

// Button + Enter listeners
document.getElementById("checkBtn").addEventListener("click", checkWaste);
document.getElementById("barcode").addEventListener("keypress", e => {
  if (e.key === "Enter") checkWaste();
});

// Main check function
function checkWaste() {
  const input = document.getElementById("barcode").value.toLowerCase().trim();
  const resultBox = document.getElementById("resultBox");
  let message = "";

  if (input === "") {
    message = "⚠️ Please enter a product name.";
  } else if (wasteDatabase[input]) {
    const category = wasteDatabase[input];
    message = `✅ <b>${capitalize(input)}</b> should go into the <b>${category}</b>.`;

    // Add points
    addPoints(10);
  } else {
    message = `❓ <b>${capitalize(input)}</b> not found in database.`;
  }

  resultBox.innerHTML = message;
  resultBox.style.display = "block";
}

// Add points for correct recycling
function addPoints(amount) {
  users[currentUser].points += amount;
  localStorage.setItem("users", JSON.stringify(users));
  document.getElementById("userPoints").innerText = users[currentUser].points;
}

// Helper
function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
