
export function initNavigation() {
  const navButtons = document.querySelectorAll("[data-page]");
  const pages = document.querySelectorAll(".page");

  function showPage(pageName) {
    const targetPage = document.getElementById(`page-${pageName}`);

    if (!targetPage) {
      console.warn(`VAYORA: "${pageName}" sayfası bulunamadı.`);
      return;
    }

    // Sayfaları göster ve gizle
    pages.forEach((page) => {
      const isActive = page === targetPage;

      page.classList.toggle("hidden", !isActive);
      page.classList.toggle("active", isActive);
    });

    // Menü düğmelerini güncelle
    navButtons.forEach((button) => {
      const isActive = button.dataset.page === pageName;

      button.classList.toggle("active", isActive);

      if (isActive) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }
    });

    // Sayfa değişim olayını bildir
    document.dispatchEvent(
      new CustomEvent("vayora:pagechange", {
        detail: { page: pageName }
      })
    );
  }

  // Menü düğmelerine tıklama
  navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      showPage(button.dataset.page);
    });
  });

  // Ana sayfadaki hızlı erişim kartları
  document.querySelectorAll("[data-goto]").forEach((button) => {
    button.addEventListener("click", () => {
      showPage(button.dataset.goto);
    });
  });

  // İlk açılışta ana sayfayı göster
  showPage("home");
}
