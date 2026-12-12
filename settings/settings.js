// Use whichever machine served this page, on port 8000
const API_BASE = `${location.protocol}//${location.hostname}:8000`;

async function fetchsettings() {
  try {
    const res = await fetch(`${API_BASE}/config`);
    const data = await res.json();
    document.getElementById("IPAddress").textContent = data.IPaddress ?? "--";
  } catch (err) {
    console.error("Failed to fetch settings:", err);
  }
}
fetchsettings();

const gameMap = { 'F1 2024': 2024, 'F1 2025': 2025, 'F1 2026': 2026 };

const selector = document.getElementById("selector");
if (selector) {
  selector.addEventListener("change", function () {
    document.getElementById("udpFormat").textContent = gameMap[this.value] ?? "--";
  });
}
