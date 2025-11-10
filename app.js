// Datos de escenas
const scenes = {
  start: {
    bg: "assets/fondo.png",
    characters: { choco: "sprite-choco-idle.jpg", tete: "sprite-tete-idle.jpg" },
    speaker: "Narrador",
    text: "Hoy Choco y Tete cumplen 3 años y 3 meses y recordaran los momentos mas importantes de su historia...",
    choices: [
      { text: "Comenzar", next: "scene_meet" }
    ]
  },

  scene_meet: {
    bg: "assets/fondo.png",
    speaker: "Choco",
    text: "¿Recuerdas cómo nos conocimos? Fue en Litmatch, la app donde empezamos a hablar. ¿Te acuerdas?",
    choices: [
      { text: "Sí", next: "scene_litmatch_memory" },
      { text: "No recuerdo muy bien", next: "scene_alternative_end" }
    ],
    note: "Se cambiaron las opciones a 'Sí' / 'No' para simplificar la interacción."
  },

    scene_alternative_end: {
    bg: "assets/fondo.png",
    speaker: "Narrador",
    text: "Aunque no recuerdes cómo nos conocimos, lo importante es que estamos juntos ahora. Y yo te elijo a ti, mi poraye ❤️.",
    choices: [
      { text: "Volver a empezar", next: "start" },
      { text: "Compartir (link)", action: "share" }
    ],
    final: true
  },

  scene_litmatch_memory: {
    bg: "assets/fondo.png",
    speaker: "Tete",
    text: "Nunca pensé que un match nos traería hasta aquí. Como nunca nos conocimos en persona, ¿qué te gustaría revivir primero de nuestros recuerdos en línea?",
    choices: [
      { text: "Nuestra primera 'cita' en un juego 🎮", next: "scene_game" },
      { text: "El primer regalo que te envié 🎁", next: "scene_gift" }
    ],
    note: "Se adapta a relaciones que nacieron online; la 'cita' es virtual (ej. Roblox)."
  },

  scene_game: {
    bg: "assets/fondo.png", // fondo sugerido: sala virtual / juego
    speaker: "Choco",
    text: "Recuerdo cuando jugamos juntos en Roblox aquella noche, fue raro pero bonito porque hablamos horas y nos reímos con idioteces del juego.",
    choices: [
      { text: "Recordar esa noche 🎮", next: "scene_chatcall" },
      { text: "Decir otra anécdota 😊", next: "scene_end" }
    ]
  },

  scene_chatcall: {
    bg: "assets/fondo.png",
    speaker: "Choco",
    text: "En una llamada me dijiste que tenías una canción favorita... fue ahí cuando mencionaste 'Que la luna sepa'.",
    choices: [
      { text: "Recordar la canción 🎵", next: "scene_song" },
      { text: "Seguir", next: "scene_end" }
    ],
    note: "La referencia a la canción se hace explícita: te la dijo en una llamada."
  },

  scene_song: {
    bg: "assets/fondo.png",
    speaker: "Choco",
    text: "Sí, me dijiste 'esa es mi favorita' durante una llamada y desde entonces la recuerdo con cariño cada vez que la escucho.",
    choices: [
      { text: "Seguir", next: "scene_end" }
    ],
    note: "Canción: 'Que la luna sepa' — solamentedan. (Se menciona que fue en llamada.)"
  },

  scene_gift: {
    bg: "assets/fondo.png",
    speaker: "Choco",
    text: "Te envié un collar: un Saturno pequeño de plata como regalo por tu cumpleaños. Quería que supieras que el universo es nuestro, aunque fuera un detalle pequeño.",
    choices: [
      { text: "Ver collar", next: "scene_necklace" },
      { text: "Recordar otra cosa", next: "scene_end" }
    ]
  },

  scene_necklace: {
    bg: "assets/fondo.png",
    speaker: "Tete",
    text: "Todavía lo tengo conmigo. Fue un regalo de cumpleaños y me sorprendió tanto... fue bonito que pensaste en eso para mí.",
    image: "assets/necklace-saturn.png",
    choices: [
      { text: "Seguir", next: "scene_end" }
    ],
    note: "Cambio: el collar fue un regalo de cumpleaños (ella no sabía que lo habías preparado así)."
  },

  scene_end: {
    bg: "assets/fondo.png",
    speaker: "Narrador",
    text: "No importa el camino, siempre te elijo a ti, mi poraye ❤️.",
    choices: [
      { text: "Volver a empezar", next: "start" },
      { text: "Compartir (link)", action: "share" }
    ],
    final: true
  }
};

// Variables globales
let currentSceneId = 'start';
let typewriterInterval;
let musicPlaying = false;
let inputLocked = false; // Nueva: previene clicks dobles

// Función initGame: Inicializa el DOM, carga la primera escena, lee progreso de localStorage y maneja URL params
function initGame() {
  // Leer progreso guardado
  const savedScene = localStorage.getItem('gameProgress');
  if (savedScene && scenes[savedScene]) {
    currentSceneId = savedScene;
  }
  // Soporte para compartir vía URL (?scene=sceneId)
  const urlParams = new URLSearchParams(window.location.search);
  const urlScene = urlParams.get('scene');
  if (urlScene && scenes[urlScene]) {
    currentSceneId = urlScene;
  }
  // Configurar eventos
  document.getElementById('nextBtn').addEventListener('click', () => {
    document.getElementById('text').textContent = scenes[currentSceneId].text; // Mostrar texto completo
    document.getElementById('nextBtn').hidden = true;
  });
  document.getElementById('musicToggle').addEventListener('click', toggleMusic);
  document.addEventListener('keydown', (e) => {
    if (e.key === ' ') { // Espacio para continuar
      e.preventDefault();
      document.getElementById('nextBtn').click();
    }
  });
  // Cargar escena inicial
  renderScene(currentSceneId);
}

// Función renderScene: Carga una escena, actualiza fondo, sprites (mostrando/ocultando según characters), speaker y dispara typewriter
function renderScene(sceneId) {
  const scene = scenes[sceneId];
  currentSceneId = sceneId;
  saveProgress(sceneId);
  // Actualizar fondo con fade
  const bg = document.getElementById('bg');
  bg.classList.add('fade-bg');
  setTimeout(() => {
    bg.style.backgroundImage = `url(${scene.bg})`; // Placeholder: si no existe, fondo gris
    bg.classList.remove('fade-bg');
  }, 200);
  // Actualizar sprites: mostrar si hay characters, ocultar si no
  const chocoSprite = document.getElementById('sprite-choco');
  const teteSprite = document.getElementById('sprite-tete');
  if (scene.characters) {
    chocoSprite.src = `assets/${scene.characters.choco}`;
    teteSprite.src = `assets/${scene.characters.tete}`;
    chocoSprite.style.display = 'block';
    teteSprite.style.display = 'block';
  } else {
    chocoSprite.style.display = 'none';
    teteSprite.style.display = 'none';
  }
  // Actualizar speaker y texto
  document.getElementById('speaker').textContent = scene.speaker + ':';
  typewriter(scene.text, document.getElementById('text'));
  // Renderizar choices
  renderChoices(scene.choices);
  // Si hay imagen adicional, mostrar modal
  if (scene.image) {
    showModal(scene.image);
  }
  // Efecto corazones en escena final
  if (scene.final) {
    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 3000);
      }, i * 300);
    }
  }
}

// Función typewriter: Efecto caracter por caracter, interrumpible
function typewriter(text, targetElement, speed = 28) {
  targetElement.textContent = '';
  let i = 0;
  typewriterInterval = setInterval(() => {
    if (i < text.length) {
      targetElement.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(typewriterInterval);
      document.getElementById('nextBtn').hidden = false; // Mostrar botón continuar
    }
  }, speed);
}

// Función renderChoices: Genera botones de decisión con accesibilidad
function renderChoices(choices) {
  const choicesDiv = document.getElementById('choices');
  choicesDiv.innerHTML = '';
  choices.forEach(choice => {
    const btn = document.createElement('button');
    btn.className = 'choice';
    btn.textContent = choice.text;
    btn.setAttribute('role', 'button');
    btn.setAttribute('tabindex', '0');
    if (choice.next) {
      btn.setAttribute('data-next', choice.next);
    } else if (choice.action) {
      btn.setAttribute('data-action', choice.action);
    }
    btn.addEventListener('click', handleChoice);
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleChoice(e);
    });
    choicesDiv.appendChild(btn);
  });
}

// Función handleChoice: Maneja selección de choice con bloqueo de input para evitar clicks dobles
function handleChoice(e) {
  if (inputLocked) return; // Nueva: previene múltiples llamadas rápidas
  inputLocked = true;
  setTimeout(() => inputLocked = false, 300); // Desbloquea después de 300ms

  const next = e.target.getAttribute('data-next');
  const action = e.target.getAttribute('data-action');
  if (next) {
    renderScene(next);
  } else if (action === 'share') {
    if (navigator.share) {
      navigator.share({
        title: 'Nuestra Historia',
        text: 'Mira nuestra historia interactiva',
        url: window.location.href + '?scene=' + currentSceneId
      });
    } else {
      navigator.clipboard.writeText(window.location.href + '?scene=' + currentSceneId);
      alert('Link copiado al portapapeles');
    }
  }
}

// Función toggleMusic: Play/pause música, guarda preferencia
function toggleMusic() {
  const audio = document.getElementById('bgMusic');
  const btn = document.getElementById('musicToggle');
  if (musicPlaying) {
    audio.pause();
    btn.textContent = '♫';
  } else {
    audio.play();
    btn.textContent = '🔇';
  }
  musicPlaying = !musicPlaying;
  localStorage.setItem('musicPlaying', musicPlaying);
}

// Función saveProgress: Guarda escena actual en localStorage
function saveProgress(sceneId) {
  localStorage.setItem('gameProgress', sceneId);
}

// Función showModal: Muestra imagen adicional en modal
function showModal(imageSrc) {
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `<img src="${imageSrc}" alt="Imagen adicional"><button class="close">✕</button>`;
  document.body.appendChild(modal);
  modal.querySelector('.close').addEventListener('click', () => modal.remove());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });
}

// Iniciar juego al cargar
window.addEventListener('load', initGame);