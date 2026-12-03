// UTILIDADES Y CONFIGURACIÓN INICIAL

const $ = (selector) => document.querySelector(selector);
const root = document.documentElement;
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// TEMA (MODO CLARO / OSCURO)

function setMode(mode) {
  root.dataset.theme = mode;
  $('#modeText').textContent = mode === 'light' ? 'Modo día' : 'Modo noche';
}

let savedMode;
try {
  savedMode = localStorage.getItem('rhexa-mode');
} catch (error) {
  // Ignorar errores de acceso a localStorage
}

setMode(savedMode || (root.dataset.theme === 'light' ? 'light' : 'dark'));

$('#mode').onclick = () => {
  const newMode = root.dataset.theme === 'light' ? 'dark' : 'light';
  setMode(newMode);
  try {
    localStorage.setItem('rhexa-mode', newMode);
  } catch (error) {
    // Ignorar errores de acceso a localStorage
  }
};

// CARRUSEL INFINITO Y BARRA DE PROGRESO

const track = $('#track');
track.innerHTML += track.innerHTML;

addEventListener('scroll', () => {
  const maxScroll = Math.max(1, root.scrollHeight - innerHeight);
  const progress = scrollY / maxScroll;
  $('#progress').style.transform = `scaleX(${progress})`;
}, { passive: true });

// EFECTO MÁQUINA DE ESCRIBIR (TYPEWRITER)

const words = ['tu negocio', 'tus ideas', 'tu marca', 'tu futuro'];
let wordIndex = 0;
let charLength = words[0].length;
let isDeleting = true;

function typeEffect() {
  charLength += isDeleting ? -1 : 1;
  $('#word').textContent = words[wordIndex].slice(0, charLength) || '\u00A0';

  let delay = isDeleting ? 45 : 90;

  if (isDeleting && charLength === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  } else if (!isDeleting && charLength === words[wordIndex].length) {
    isDeleting = true;
    delay = 2200;
  }

  setTimeout(typeEffect, delay);
}

if (!prefersReducedMotion) {
  setTimeout(typeEffect, 2500);
}

// RED DE PARTÍCULAS EN CANVAS

const canvas = $('#net');
const ctx = canvas.getContext('2d');
let width, height;
let particles = [];
let mouse = { x: -999, y: -999 };

function resizeCanvas() {
  width = canvas.offsetWidth;
  height = canvas.offsetHeight;
  const dpr = Math.min(devicePixelRatio, 2);

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const particleCount = Math.min(80, (width * height / 12000) | 0);
  particles = Array.from({ length: particleCount }, (_, index) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    colorIndex: index % 2
  }));

  if (prefersReducedMotion) {
    drawCanvas();
  }
}

function drawCanvas() {
  ctx.clearRect(0, 0, width, height);
  const styles = getComputedStyle(root);
  const colors = [
    styles.getPropertyValue('--violet'),
    styles.getPropertyValue('--cyan')
  ];

  particles.forEach((p, index) => {
    if (!prefersReducedMotion) {
      p.x += p.vx;
      p.y += p.vy;
    }

    // Rebote en bordes
    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;

    // Conexiones con otras partículas y el puntero
    const targets = [...particles.slice(index + 1), mouse];
    for (const target of targets) {
      const distance = Math.hypot(p.x - target.x, p.y - target.y);
      const maxDistance = target === mouse ? 170 : 110;

      if (distance < maxDistance) {
        ctx.globalAlpha = (1 - distance / maxDistance) * 0.55;
        ctx.strokeStyle = colors[p.colorIndex];
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(target.x, target.y);
        ctx.stroke();
      }
    }

    // Dibujar nodo
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = colors[p.colorIndex];
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalAlpha = 1;
}

function animateCanvas() {
  drawCanvas();
  requestAnimationFrame(animateCanvas);
}

new ResizeObserver(resizeCanvas).observe(canvas);

if (!prefersReducedMotion) {
  animateCanvas();
} else {
  $('#mode').addEventListener('click', drawCanvas);
}

// INTERACCIONES DEL HERO Y TARJETAS 3D

const hero = $('.hero');

hero.onpointermove = (e) => {
  const rect = hero.getBoundingClientRect();
  mouse = {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top
  };

  if (!prefersReducedMotion) {
    const offsetX = (mouse.x / rect.width - 0.5) * 24;
    const offsetY = (mouse.y / rect.height - 0.5) * 24;
    $('#orbit').style.transform = `translate(${offsetX}px, ${offsetY}px)`;
  }
};

hero.onpointerleave = () => {
  mouse = { x: -999, y: -999 };
};

document.querySelectorAll('.card').forEach((card) => {
  card.onpointermove = (e) => {
    if (e.pointerType !== 'mouse') return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);

    if (!prefersReducedMotion) {
      const rotateX = (0.5 - y / rect.height) * 9;
      const rotateY = (x / rect.width - 0.5) * 9;
      card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }
  };

  card.onpointerleave = () => {
    card.style.transform = '';
  };
});

// PROCESO DE TRABAJO 

const stepDescriptions = [
  'Escuchamos tu idea, entendemos tu negocio y definimos objetivos claros.',
  'Creamos prototipos para que veas y ajustes la solución antes de programarla.',
  'Construimos por etapas y te mostramos avances para recibir tus comentarios.',
  'Publicamos, te capacitamos y te acompañamos con soporte.'
];

const steps = [...document.querySelectorAll('.step')];
let currentStep = 0;
let autoStepInterval;

function goToStep(index) {
  currentStep = index;
  steps.forEach((step, idx) => {
    step.setAttribute('aria-pressed', index === idx);
  });
  $('#fill').style.width = `${index * 25}%`;
  $('#detail').textContent = stepDescriptions[index];
}

steps.forEach((step, index) => {
  step.onclick = () => {
    clearInterval(autoStepInterval);
    goToStep(index);
  };
});

if (!prefersReducedMotion) {
  autoStepInterval = setInterval(() => {
    goToStep((currentStep + 1) % 4);
  }, 3500);
}

// FORMULARIO DE CONTACTO Y PORTAPAPELES

$('#form').onsubmit = (e) => {
  e.preventDefault();

  const message = `Hola Rhexa, soy ${$('#name').value}.\nContacto: ${$('#reach').value}\n\n${$('#idea').value}`;
  const output = $('#out');

  const handleCopyError = () => {
    output.textContent = `No se pudo copiar automáticamente. Selecciona y copia este texto:\n\n${message}`;
  };

  try {
    navigator.clipboard.writeText(message).then(() => {
      output.textContent = 'Mensaje copiado. Falta enviarlo a Rhexa.';
    }, handleCopyError);
  } catch (error) {
    handleCopyError();
  }
};