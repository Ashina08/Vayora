
export function initNavigation() {
  const navButtons = document.querySelectorAll(
    "[data-target], [data-page-link], .nav-link"
  );

  const sections = document.querySelectorAll(
    "[data-page], .page-section, [data-section]"
  );

  function showPage(target) {
    if (!target) return;

    const targetId = target.replace(/^#/, "");
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      sections.forEach((section) => {
        const active =
          section === targetElement ||
          section.dataset.page === targetId ||
          section.dataset.section === targetId;

        section.classList.toggle("hidden", !active);
        section.classList.toggle("active", active);
      });

      if (sections.length === 0) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    }

    navButtons.forEach((button) => {
      const buttonTarget =
        button.dataset.target ||
        button.dataset.pageLink ||
        button.dataset.page ||
        button.getAttribute("href")?.replace(/^#/, "");

      const active = buttonTarget === targetId;

      button.classList.toggle("active", active);

      if (active) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }
    });

    document.dispatchEvent(
      new CustomEvent("vayora:pagechange", {
        detail: { page: targetId }
      })
    );
  }

  navButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const target =
        button.dataset.target ||
        button.dataset.pageLink ||
        button.dataset.page ||
        button.getAttribute("href")?.replace(/^#/, "");

      if (!target) return;

      event.preventDefault();
      showPage(target);
    });
  });

  if (window.location.hash) {
    showPage(window.location.hash.slice(1));
  }
}
