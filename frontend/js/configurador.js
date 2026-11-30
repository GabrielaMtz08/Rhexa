(() => {
  const workloadOptions = [...document.querySelectorAll("[data-workload]")];
  const sizeOptions = [...document.querySelectorAll("[data-size]")];
  const storageRange = document.querySelector("#storage-range");
  const storageOutput = document.querySelector("#storage-output");
  const workloadLabel = document.querySelector("#summary-workload");
  const cpuLabel = document.querySelector("#summary-cpu");
  const ramLabel = document.querySelector("#summary-ram");
  const storageLabel = document.querySelector("#summary-storage");
  const monthlyPrice = document.querySelector("#monthly-price");
  const sizeSpecs = {
    starter: { cpu: 2, ram: 4 },
    balanced: { cpu: 4, ram: 8 },
    performance: { cpu: 8, ram: 16 }
  };
  let selectedWorkload = workloadOptions.find((option) => option.classList.contains("is-selected"));
  let selectedSize = sizeOptions.find((option) => option.classList.contains("is-selected"));

  const updateSummary = () => {
    const specs = sizeSpecs[selectedSize.dataset.size];
    const storage = Number(storageRange.value);
    const basePrice = Number(selectedWorkload.dataset.price);
    const multiplier = Number(selectedSize.dataset.multiplier);
    const estimatedPrice = Math.round(basePrice * multiplier + Math.max(0, storage - 100) * 0.12);
    workloadLabel.textContent = selectedWorkload.querySelector("strong").textContent;
    cpuLabel.textContent = `${specs.cpu} vCPU`;
    ramLabel.textContent = `${specs.ram} GB`;
    storageLabel.textContent = String(storage);
    storageOutput.textContent = String(storage);
    monthlyPrice.textContent = String(estimatedPrice);
    const progress = ((storage - Number(storageRange.min)) / (Number(storageRange.max) - Number(storageRange.min))) * 100;
    storageRange.style.background = `linear-gradient(90deg, var(--cyan) ${progress}%, #292d40 ${progress}%)`;
  };

  const selectOption = (options, selected, newOption) => {
    options.forEach((option) => {
      const isSelected = option === newOption;
      option.classList.toggle("is-selected", isSelected);
      option.setAttribute("aria-pressed", String(isSelected));
    });
    return newOption;
  };

  workloadOptions.forEach((option) => {
    option.addEventListener("click", () => {
      selectedWorkload = selectOption(workloadOptions, selectedWorkload, option);
      updateSummary();
    });
  });
  sizeOptions.forEach((option) => {
    option.addEventListener("click", () => {
      selectedSize = selectOption(sizeOptions, selectedSize, option);
      updateSummary();
    });
  });
  storageRange.addEventListener("input", updateSummary);
  updateSummary();
})();
