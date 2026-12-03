(() => {
  const tabs = [...document.querySelectorAll("[data-solution]")];
  const cards = [...document.querySelectorAll("[data-type]")];
  const count = document.querySelector(".results-count");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => {
        const isActive = item === tab;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-selected", String(isActive));
        item.tabIndex = isActive ? 0 : -1;
      });
      let visible = 0;
      cards.forEach((card) => {
        const shouldShow = tab.dataset.solution === "all" || card.dataset.type === tab.dataset.solution;
        card.classList.toggle("is-hidden", !shouldShow);
        if (shouldShow) visible += 1;
      });
      count.innerHTML = `<i></i> ${String(visible).padStart(2, "0")} ${visible === 1 ? "módulo disponible" : "módulos disponibles"}`;
    });
  });

  tabs.forEach((tab, index) => {
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const step = event.key === "ArrowRight" ? 1 : -1;
      const nextTab = tabs[(index + step + tabs.length) % tabs.length];
      nextTab.focus();
      nextTab.click();
    });
  });
})();
