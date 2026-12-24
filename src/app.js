
import { initNavigation } from "./navigation.js";
import { initGames } from "./games.js";
import { initEncyclopedia } from "./encyclopedia.js";
import { initTools } from "./tools.js";

const welcome = document.querySelector("#welcome");
const dashboard = document.querySelector("#dashboard");
const modal = document.querySelector("#modal");

const showModal = (title, message) => {
  const modalTitle = document.querySelector("#modalTitle");
  const modalText = document.querySelector("#modalText");

  if (!modal || !modalTitle || !modalText) return;

  modalTitle.textContent = title;
  modalText.textContent = message;
  modal.classList.remove("hidden");
};

const closeModal = () => {
  modal?.classList.add("hidden");
};

// Misafir oturumunu aç
const openDashboard = () => {
  if (!welcome || !dashboard) return;

  welcome.classList.add("hidden");
  dashboard.classList.remove("hidden");
};

const guestBtn = document.querySelector("#guestBtn");

guestBtn?.addEventListener("click", () => {
  sessionStorage.setItem("vayora_guest", "true");
  openDashboard();
});

// Önceki misafir oturumunu kontrol et
if (sessionStorage.getItem("vayora_guest") === "true") {
  openDashboard();
}

// Giriş
document.querySelector("#loginBtn")?.addEventListener("click", () => {
  showModal(
    "Giriş sistemi hazırlanıyor",
    "Gerçek giriş için güvenli Supabase Auth bağlantısı kurulacak. Bu düğme henüz oturum açmaz."
  );
});

// Üyelik
document.querySelector("#registerBtn")?.addEventListener("click", () => {
  showModal(
    "Üyelik sistemi hazırlanıyor",
    "Ücretsiz hesap oluşturma sistemi sonraki aşamada etkinleşecek."
  );
});

// Modal kontrolleri
document.querySelector("#closeModal")?.addEventListener("click", closeModal);
document.querySelector("#modalOk")?.addEventListener("click", closeModal);

modal?.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

// Tema sistemi
const themeBtn = document.querySelector("#themeBtn");

const savedTheme = localStorage.getItem("vayora_theme");

if (savedTheme === "light") {
  document.body.classList.add("light");
}

themeBtn?.addEventListener("click", () => {
  document.body.classList.toggle("light");

  const currentTheme = document.body.classList.contains("light")
    ? "light"
    : "dark";

  localStorage.setItem("vayora_theme", currentTheme);
});

// Uygulama modüllerini başlat
initNavigation();
initGames();
initEncyclopedia();
initTools();
