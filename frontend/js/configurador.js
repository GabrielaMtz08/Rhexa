(() => {
  const STORAGE_KEY = "rhexa-configuracion";
  const workloadOptions = [...document.querySelectorAll("[data-workload]")];
  const sizeOptions = [...document.querySelectorAll("[data-size]")];
  const storageRange = document.querySelector("#storage-range");
  const storageOutput = document.querySelector("#storage-output");
  const workloadLabel = document.querySelector("#summary-workload");
  const cpuLabel = document.querySelector("#summary-cpu");
  const ramLabel = document.querySelector("#summary-ram");
  const storageLabel = document.querySelector("#summary-storage");
  const monthlyPrice = document.querySelector("#monthly-price");
  const priceValue = document.querySelector(".price-value");
  const requestLink = document.querySelector("[data-request-link]");
  const copyButton = document.querySelector("[data-copy-config]");
  const resetButton = document.querySelector("[data-reset-config]");
  const feedback = document.querySelector("[data-config-feedback]");
  const sizeSpecs = {
    starter: { cpu: 2, ram: 4 },
    balanced: { cpu: 4, ram: 8 },
    performance: { cpu: 8, ram: 16 }
  };
  const defaultState = { workload: "web", size: "balanced", storage: 100 };
  let selectedWorkload = workloadOptions.find((option) => option.classList.contains("is-selected"));
  let selectedSize = sizeOptions.find((option) => option.classList.contains("is-selected"));

  const selectOption = (options, newOption) => {
    options.forEach((option) => {
      const isSelected = option === newOption;
      option.classList.toggle("is-selected", isSelected);
      option.setAttribute("aria-pressed", String(isSelected));
    });
    return newOption;
  };

  const getConfiguration = () => {
    const specs = sizeSpecs[selectedSize.dataset.size];
    const storage = Number(storageRange.value);
    const basePrice = Number(selectedWorkload.dataset.price);
    const multiplier = Number(selectedSize.dataset.multiplier);
    const estimatedPrice = Math.round(basePrice * multiplier + Math.max(0, storage - 100) * 0.12);

    return {
      workload: selectedWorkload.querySelector("strong").textContent,
      workloadKey: selectedWorkload.dataset.workload,
      size: selectedSize.querySelector(".size-name").textContent.replace("POPULAR", "").trim(),
      sizeKey: selectedSize.dataset.size,
      cpu: specs.cpu,
      ram: specs.ram,
      storage,
      price: estimatedPrice
    };
  };

  const getSummaryText = (configuration = getConfiguration()) => [
    "Configuración Rhexa Cloud",
    `Carga de trabajo: ${configuration.workload}`,
    `Tamaño: ${configuration.size}`,
    `Procesamiento: ${configuration.cpu} vCPU`,
    `Memoria RAM: ${configuration.ram} GB`,
    `Almacenamiento: ${configuration.storage} GB SSD`,
    `Estimación: USD ${configuration.price} / mes`,
    "",
    "Precio referencial sujeto a configuración final."
  ].join("\n");

  const saveState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        workload: selectedWorkload.dataset.workload,
        size: selectedSize.dataset.size,
        storage: Number(storageRange.value)
      }));
    } catch {
      // El configurador sigue funcionando aunque el navegador bloquee el almacenamiento local.
    }
  };

  const showFeedback = (message) => {
    feedback.textContent = message;
    feedback.classList.remove("is-visible");
    window.requestAnimationFrame(() => feedback.classList.add("is-visible"));
  };

  const updateRequestLink = (configuration) => {
    const subject = `Configuración Rhexa Cloud · ${configuration.workload}`;
    const body = [
      "Hola, quiero recibir asesoría para esta configuración:",
      "",
      getSummaryText(configuration)
    ].join("\n");
    requestLink.href = `mailto:hola@rhexa.com?${new URLSearchParams({ subject, body })}`;
  };

  const updateSummary = ({ announce = true } = {}) => {
    const configuration = getConfiguration();
    workloadLabel.textContent = configuration.workload;
    cpuLabel.textContent = `${configuration.cpu} vCPU`;
    ramLabel.textContent = `${configuration.ram} GB`;
    storageLabel.textContent = String(configuration.storage);
    storageOutput.textContent = String(configuration.storage);
    monthlyPrice.textContent = String(configuration.price);
    const progress = ((configuration.storage - Number(storageRange.min)) / (Number(storageRange.max) - Number(storageRange.min))) * 100;
    storageRange.style.background = `linear-gradient(90deg, var(--cyan) ${progress}%, #292d40 ${progress}%)`;
    updateRequestLink(configuration);
    saveState();

    priceValue.classList.remove("is-updating");
    window.requestAnimationFrame(() => priceValue.classList.add("is-updating"));
    if (announce) showFeedback("Configuración actualizada y guardada en este dispositivo.");
  };

  const restoreState = () => {
    let savedState;
    try {
      savedState = JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch {
      savedState = null;
    }
    const state = savedState && typeof savedState === "object" ? savedState : defaultState;
    const workload = workloadOptions.find((option) => option.dataset.workload === state.workload) || workloadOptions[0];
    const size = sizeOptions.find((option) => option.dataset.size === state.size) || sizeOptions[0];
    selectedWorkload = selectOption(workloadOptions, workload);
    selectedSize = selectOption(sizeOptions, size);
    const storage = Number(state.storage);
    const min = Number(storageRange.min);
    const max = Number(storageRange.max);
    storageRange.value = Number.isFinite(storage) ? Math.min(max, Math.max(min, storage)) : defaultState.storage;
  };

  const copyConfiguration = async () => {
    const summary = getSummaryText();
    try {
      await navigator.clipboard.writeText(summary);
      showFeedback("Resumen copiado. Ya puedes pegarlo donde quieras.");
    } catch {
      showFeedback("No se pudo copiar automáticamente. Selecciona el resumen desde el correo de asesoría.");
    }
  };

  workloadOptions.forEach((option) => {
    option.addEventListener("click", () => {
      selectedWorkload = selectOption(workloadOptions, option);
      updateSummary();
    });
  });

  sizeOptions.forEach((option) => {
    option.addEventListener("click", () => {
      selectedSize = selectOption(sizeOptions, option);
      updateSummary();
    });
  });

  storageRange.addEventListener("input", () => updateSummary());
  copyButton.addEventListener("click", copyConfiguration);
  resetButton.addEventListener("click", () => {
    selectedWorkload = selectOption(workloadOptions, workloadOptions.find((option) => option.dataset.workload === defaultState.workload));
    selectedSize = selectOption(sizeOptions, sizeOptions.find((option) => option.dataset.size === defaultState.size));
    storageRange.value = defaultState.storage;
    updateSummary();
    showFeedback("Configuración restablecida a los valores iniciales.");
  });

  restoreState();
  updateSummary({ announce: false });
})();
