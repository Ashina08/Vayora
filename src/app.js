
import { initNavigation } from "./navigation.js";
import { initGames } from "./games.js";
import { initEncyclopedia } from "./encyclopedia.js";
import { initTools } from "./tools.js";

const welcome = document.querySelector("#welcome");
const dashboard = document.querySelector("#dashboard");
const modal = document.querySelector("#modal");

const showModal = (title, message) => {
  document.querySelector("#modalTitle").textContent = title;
  document.querySelector("#modalText").textContent = message;
  modal.classList.remove("hidden");
};

document.querySelector("#guestBtn").addEventListener("click", () => {
  sessionStorage.setItem("vayora_guest", "true");
  welcome.classList.add("hidden");
  dashboard.classList.remove("hidden");
});

document.querySelector("#loginBtn").addEventListener("click", () => {
  showModal(
    "Giriş sistemi hazırlanıyor",
    "Gerçek giriş için Supabase Auth bağlantısı kurulacak. Bu düğme henüz oturum açmaz."
  );
});

document.querySelector("#registerBtn").addEventListener("click", () => {
  showModal(
    "Üyelik sistemi hazırlanıyor",
    "Ücretsiz hesap kaydı ve güvenli kimlik doğrulama sonraki aşamada etkinleşecek."
  );
});

document.querySelector("#closeModal").addEventListener("click", () => {
  modal.classList.add("hidden");
});

document.querySelector("#modalOk").addEventListener("click", () => {
  modal.classList.add("hidden");
});

document.querySelector("#themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

initNavigation();
initGames();
initEncyclopedia();
initTools();
