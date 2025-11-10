# Nuestra Historia - Juego Interactivo

Este es un juego interactivo basado en la historia de amor entre Choco y Tete. Es un proyecto personal y tierno, desarrollado con HTML5, CSS3 y Vanilla JavaScript.

## Cómo probar localmente
1. Descarga todos los archivos en una carpeta llamada `/game-love/`.
2. Abre `index.html` en un navegador moderno (Chrome, Firefox, Edge). No requiere servidor; funciona con doble click.
3. Navega por las escenas interactivas. Usa clicks, teclado (Enter/Espacio) o móvil.

## Reemplazar assets
Los assets son placeholders simples (fondos grises con texto descriptivo). Reemplázalos con tus imágenes reales para personalizar:

- `bg-litmatch.jpg`: Fondo de la app Litmatch (gris con "BG: litmatch").
- `bg-parque.jpg`: Fondo de parque (gris con "BG: parque").
- `bg-cafe.jpg`: Fondo de cafetería (gris con "BG: cafe").
- `bg-final.jpg`: Fondo final romántico (gris con "BG: final").
- `bg-game.jpg`: Nuevo - Fondo de sala virtual/juego (ej. Roblox; gris con "BG: game").
- `bg-call.jpg`: Nuevo - Fondo de llamada/chat (ej. teléfono; gris con "BG: call").
- `sprite-choco-idle.png`: Sprite de Choco (div con texto "Sprite Choco").
- `sprite-tete-idle.png`: Sprite de Tete (div con texto "Sprite Tete").
- `sprite-choco-happy.png`: Sprite feliz de Choco (no usado aún, pero preparado).
- `sprite-tete-blush.png`: Sprite ruborizada de Tete (no usado aún, pero preparado).
- `icon-heart.svg`: Ícono de corazón (no usado aún).
- `necklace-saturn.png`: Imagen del collar Saturno (div con texto "Necklace Saturn").
- `que-la-luna-sepa.mp3`: Canción de fondo. **Nota legal**: Esta es la canción "Que la luna sepa" de solamentedan. Respeta la licencia del artista. Si no tienes permiso, usa una pista instrumental libre o elimina el audio.

Fuentes de assets:
- Litmatch: App donde se conocieron (enlace oficial: [Litmatch](https://litmatch.com) - verifica disponibilidad).
- Canción: "Que la luna sepa" por solamentedan (busca en plataformas como YouTube o Spotify para créditos).

## Funcionalidades
- Historia interactiva con decisiones ramificadas.
- Efecto typewriter para diálogo.
- Música opcional (inicia solo con interacción).
- Progreso guardado en localStorage.
- Compartir vía link (?scene=sceneId).
- Accesible: aria-live, keyboard navigation, prefers-reduced-motion.
- Responsive: mobile-first.

## QA (pruebas realizadas)
- Navegación: De `scene_litmatch_memory` a `scene_game` vía "Nuestra 'cita' en un juego (Roblox)".
- Texto: `scene_song` menciona "durante una llamada".
- Modal: `scene_necklace` abre imagen del collar.
- Frase final: Exactamente "No importa el camino, siempre te elijo a ti, mi poraye".
- Música: Play/pause funciona; no autoplay.
- Keyboard: Enter selecciona, Espacio continúa.
- localStorage: Guarda/reanuda progreso.
- URL sharing: ?scene=sceneId carga escena específica.

## Créditos
- Desarrollado con amor para Choco y Tete.
- Fuentes: Poppins y Dancing Script (Google Fonts).
- Inspirado  en Litmatch y la canción "Que la luna sepa".