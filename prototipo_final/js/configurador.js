(() => {
  const STORAGE_KEY = "rhexa-configuracion";
  const workloadOptions = [...document.querySelectorAll("[data-workload]")];
  const sizeOptions = [...document.querySelectorAll("[data-size]")];
  const serviceOptions = [...document.querySelectorAll("[data-service]")];
  const osOptions = [...document.querySelectorAll("[data-os]")];
  const addonOptions = [...document.querySelectorAll("[data-addon]")];
  const storageRange = document.querySelector("#storage-range");
  const storageOutput = document.querySelector("#storage-output");
  const workloadLabel = document.querySelector("#summary-workload");
  const serviceLabel = document.querySelector("#summary-service");
  const osLabel = document.querySelector("#summary-os");
  const addonsLabel = document.querySelector("#summary-addons");
  const solutionLabel = document.querySelector("#summary-solution");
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
  const serviceNames = {
    cloud: "Servidor Cloud",
    desktop: "Escritorio Remoto",
    storage: "Almacenamiento S3 / NAS"
  };
  const solutionNames = {
    "servidores-cloud": "Servidores Cloud (Windows/Linux)",
    "escritorio-remoto": "Escritorio Remoto (VDI/DaaS)",
    migraciones: "Migraciones Guiadas",
    "reemplazo-nas": "Almacenamiento de Archivos (Reemplazo NAS)",
    "almacenamiento-s3": "Almacenamiento de Objetos S3",
    "disaster-recovery": "Disaster Recovery",
    ciberseguridad: "Ciberseguridad y Respaldo",
    "microsoft-365": "Productividad (Microsoft 365)"
  };
  const queryType = new URLSearchParams(window.location.search).get("tipo")?.trim().toLowerCase() || "";
  const hasQuerySolution = Object.prototype.hasOwnProperty.call(solutionNames, queryType);
  const defaultState = { workload: "web", size: "balanced", storage: 100, service: "cloud", os: "Linux", addons: [], solutionType: "" };
  let selectedWorkload = workloadOptions.find((option) => option.classList.contains("is-selected"));
  let selectedSize = sizeOptions.find((option) => option.classList.contains("is-selected"));
  let selectedService = serviceOptions.find((option) => option.classList.contains("is-selected"));
  let selectedOs = osOptions.find((option) => option.classList.contains("is-selected"));
  let solutionType = "";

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
    const selectedAddons = addonOptions.filter((option) => option.checked).map((option) => option.dataset.addon);

    return {
      workload: selectedWorkload.querySelector("strong").textContent,
      workloadKey: selectedWorkload.dataset.workload,
      service: serviceNames[selectedService.dataset.service],
      serviceKey: selectedService.dataset.service,
      os: selectedOs.dataset.os,
      addons: selectedAddons.map((key) => addonOptions.find((option) => option.dataset.addon === key)?.closest(".addon-option").querySelector("strong").textContent || key),
      size: selectedSize.querySelector(".size-name").textContent.replace("POPULAR", "").trim(),
      sizeKey: selectedSize.dataset.size,
      cpu: specs.cpu,
      ram: specs.ram,
      storage,
      price: estimatedPrice,
      solutionType,
      solutionName: solutionNames[solutionType] || "Configuración general"
    };
  };

  const getSummaryText = (configuration = getConfiguration()) => [
    "Configuración Rhexa Technology · Plenit Cloud",
    `Solución solicitada: ${configuration.solutionName}`,
    `Tipo de servicio: ${configuration.service}`,
    `Sistema operativo: ${configuration.os}`,
    `Carga de trabajo: ${configuration.workload}`,
    `Tamaño: ${configuration.size}`,
    `Procesamiento: ${configuration.cpu} vCPU`,
    `Memoria RAM: ${configuration.ram} GB`,
    `Almacenamiento: ${configuration.storage} GB SSD`,
    `Complementos: ${configuration.addons.length ? configuration.addons.join(", ") : "Ninguno"}`,
    `Estimación: USD ${configuration.price} / mes`,
    "",
    "Precio referencial sujeto a configuración final."
  ].join("\n");

  const saveState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        workload: selectedWorkload.dataset.workload,
        size: selectedSize.dataset.size,
        storage: Number(storageRange.value),
        service: selectedService.dataset.service,
        os: selectedOs.dataset.os,
        addons: addonOptions.filter((option) => option.checked).map((option) => option.dataset.addon),
        solutionType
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
    const subject = `Configuración Rhexa Cloud · ${configuration.service}`;
    const body = [
      "Hola, quiero recibir asesoría para esta configuración:",
      "",
      getSummaryText(configuration)
    ].join("\n");
    requestLink.href = `mailto:hola@rhexa.com?${new URLSearchParams({ subject, body })}`;
  };

  const updateVisualizer = (configuration) => {
    const values = [
      ["cpu", configuration.cpu / 8 * 100, `${configuration.cpu} vCPU`],
      ["ram", configuration.ram / 16 * 100, `${configuration.ram} GB`],
      ["storage", configuration.storage / 500 * 100, `${configuration.storage} GB`]
    ];
    values.forEach(([key, percentage, label]) => {
      const bar = document.querySelector(`#capacity-${key}`);
      const barValue = document.querySelector(`#capacity-${key}-value`);
      if (bar) bar.style.width = `${Math.max(8, percentage)}%`;
      if (barValue) barValue.textContent = label;
    });
  };

  const updateSummary = ({ announce = true } = {}) => {
    const configuration = getConfiguration();
    workloadLabel.textContent = configuration.workload;
    serviceLabel.textContent = configuration.service;
    osLabel.textContent = configuration.os;
    addonsLabel.textContent = configuration.addons.length ? configuration.addons.join(", ") : "Ninguno";
    solutionLabel.textContent = configuration.solutionName;
    cpuLabel.textContent = `${configuration.cpu} vCPU`;
    ramLabel.textContent = `${configuration.ram} GB`;
    storageLabel.textContent = String(configuration.storage);
    storageOutput.textContent = String(configuration.storage);
    monthlyPrice.textContent = String(configuration.price);
    const progress = ((configuration.storage - Number(storageRange.min)) / (Number(storageRange.max) - Number(storageRange.min))) * 100;
    storageRange.style.background = `linear-gradient(90deg, var(--cyan) ${progress}%, #292d40 ${progress}%)`;
    updateVisualizer(configuration);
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
    selectedWorkload = selectOption(workloadOptions, workloadOptions.find((option) => option.dataset.workload === state.workload) || workloadOptions[0]);
    selectedSize = selectOption(sizeOptions, sizeOptions.find((option) => option.dataset.size === state.size) || sizeOptions[0]);
    selectedService = selectOption(serviceOptions, serviceOptions.find((option) => option.dataset.service === state.service) || serviceOptions[0]);
    selectedOs = selectOption(osOptions, osOptions.find((option) => option.dataset.os === state.os) || osOptions[0]);
    const storage = Number(state.storage);
    const min = Number(storageRange.min);
    const max = Number(storageRange.max);
    storageRange.value = Number.isFinite(storage) ? Math.min(max, Math.max(min, storage)) : defaultState.storage;
    addonOptions.forEach((option) => {
      option.checked = Array.isArray(state.addons) && state.addons.includes(option.dataset.addon);
    });
    solutionType = typeof state.solutionType === "string" && Object.prototype.hasOwnProperty.call(solutionNames, state.solutionType) ? state.solutionType : "";

    if (hasQuerySolution) {
      solutionType = queryType;
      addonOptions.forEach((option) => { option.checked = false; });
      const serviceKey = queryType === "escritorio-remoto" || queryType === "microsoft-365"
        ? "desktop"
        : ["reemplazo-nas", "almacenamiento-s3", "disaster-recovery"].includes(queryType) ? "storage" : "cloud";
      selectedService = selectOption(serviceOptions, serviceOptions.find((option) => option.dataset.service === serviceKey) || serviceOptions[0]);
      if (queryType === "microsoft-365") {
        selectedOs = selectOption(osOptions, osOptions.find((option) => option.dataset.os === "Windows Server") || osOptions[0]);
      }
      if (queryType === "disaster-recovery" || queryType === "ciberseguridad") {
        const addonKey = queryType === "disaster-recovery" ? "disaster-recovery" : "firewall";
        const addon = addonOptions.find((option) => option.dataset.addon === addonKey);
        if (addon) addon.checked = true;
      }
    }
  };

  const copyConfiguration = async () => {
    const summary = getSummaryText();
    try {
      await navigator.clipboard.writeText(summary);
      showFeedback("Resumen completo copiado. Ya puedes compartirlo.");
    } catch {
      showFeedback("No se pudo copiar automáticamente. Puedes usar el enlace para enviarlo por correo.");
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
  serviceOptions.forEach((option) => {
    option.addEventListener("click", () => {
      selectedService = selectOption(serviceOptions, option);
      updateSummary();
    });
  });
  osOptions.forEach((option) => {
    option.addEventListener("click", () => {
      selectedOs = selectOption(osOptions, option);
      updateSummary();
    });
  });
  addonOptions.forEach((option) => option.addEventListener("change", updateSummary));
  storageRange.addEventListener("input", () => updateSummary());
  copyButton.addEventListener("click", copyConfiguration);
  resetButton.addEventListener("click", () => {
    selectedWorkload = selectOption(workloadOptions, workloadOptions.find((option) => option.dataset.workload === defaultState.workload));
    selectedSize = selectOption(sizeOptions, sizeOptions.find((option) => option.dataset.size === defaultState.size));
    selectedService = selectOption(serviceOptions, serviceOptions.find((option) => option.dataset.service === defaultState.service));
    selectedOs = selectOption(osOptions, osOptions.find((option) => option.dataset.os === defaultState.os));
    addonOptions.forEach((option) => { option.checked = false; });
    solutionType = "";
    storageRange.value = defaultState.storage;
    updateSummary();
    showFeedback("Configuración restablecida a los valores iniciales.");
  });

  restoreState();
  updateSummary({ announce: false });
})();
