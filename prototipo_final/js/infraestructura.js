(() => {
  const filters = [...document.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll("[data-category]")];

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      filters.forEach((item) => {
        const isActive = item === filter;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
      cards.forEach((card) => {
        const shouldShow = filter.dataset.filter === "all" || card.dataset.category === filter.dataset.filter;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const isSelected = card.classList.toggle("is-selected");
      card.setAttribute("aria-pressed", String(isSelected));
    });
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-pressed", "false");
    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      card.click();
    });
  });
})();
