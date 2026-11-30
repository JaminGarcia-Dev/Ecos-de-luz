# Guion de Voice-Off · Mini Gameplay Comercial «Ecos de Luz (Beta)»

**Duración exacta del video:** `48.0 segundos` (`1440 fotogramas` a `30 FPS`, `1920 × 1080` H.264), sincronizado al audio de locución de `47.73 s` (`voiceover.mp3`).  
**Tono de voz sugerido:** Épico, cálido y claro (narrador cinematográfico en los primeros 8 s; dinámico y explicativo en las mecánicas).  
**Ritmo recomendado:** ~135–145 palabras por minuto con una pausa breve (~0.4 s) entre bloque y bloque.

---

## 1. Texto corrido para copiar y pegar directo en tu generador de voz (ElevenLabs / TTS)

> En la Noche de la Ofrenda, Tasogare quebró el hilo de luz del Gran Faro, y la Luna Roja cubrió el valle.  
> De los últimos destellos nació Hikari.  
> Explora cinco regiones abiertas junto a Lumi: corre, salta y planea en el cielo, nada con luz en Lagos de Marea y escala acantilados por caminos reales.  
> Rescata motas de luz en chispas y ecos, prepara té y equipa mantos en tu zurrón.  
> Ofrece cuarenta motas en el altar para subir Corazón de Luz de cien a ciento quince de vida.  
> Enfrenta Sombras y purifica Gólems alternando armas físicas y escuelas de magia.  
> Tus tres llamas son tus intentos: sin ellas llega el Ocaso y debes recuperar tu luz antes de volver a caer.  
> Ecos de Luz. Explora el valle, domina la luz y libera el alba.

---

## 2. Escaleta sincronizada por escena (Timecode real de 30 FPS ajustado a tu audio de 47.73 s)

| Escena | Tiempo (corte limpio) | Fotogramas | Lo que ocurre en pantalla (3D + Gráficos) | Voice-Off correspondiente |
|---|---|---|---|---|
| **01 · Cortometraje: La Fractura** | `00:00.0 – 00:09.5` | `0 – 285` | 3 ángulos reales: plano en movimiento en el Faro (`0–2.2s`), contrapicado del hilo (`2.2–4.2s`, *"quebró el hilo de luz"*) y cielo de la Luna Roja (`4.2–9.5s`, *"cubrió el valle... nació Hikari"*). | *«En la noche de la ofrenda, Tasogare quebró el hilo de luz del gran faro, y la luna roja cubrió el valle. De los últimos destellos nació Hikari.»* |
| **02 · Exploración y Movilidad 3D** | `00:09.5 – 00:19.7` | `285 – 591` | 3 vistas en vivo con foco dinámico al ritmo de la voz: Gran Faro junto a Lumi (`9.5–12.7s`), planeo sobre Sakura (`12.7–15.1s`) y nado/acantilados en Lagos de Marea (`15.1–19.7s`). | *«Explora cinco regiones abiertas junto a Lumi. Corre, salta y planea en el cielo, nada con luz en Lagos de Marea y escala acantilados por caminos reales.»* |
| **03 · Motas, Zurrón y Altar (Caso B08)** | `00:19.7 – 00:30.6` | `591 – 918` | Zurrón y Altar en reposo durante *"motas, té y mantos"* (`19.7–25.2s`); en `26.3s` (*"Ofrece 40 motas..."*) anima `40 → 0`, sube a `115 HP`, suena `chime.wav` y cambia a *Después*. | *«Rescata motas de luz en chispas y ecos, prepara té y equipa mantos en tu zurrón. Ofrece 40 motas en el altar para subir Corazón de Luz de 100 a 115 de vida.»* |
| **04 · Combate, 3 Llamas y El Ocaso** | `00:30.6 – 00:42.5` | `918 – 1275` | Gameplay real 3D mientras presenta Sombras/Gólems y magia (`30.6–35.5s`); desciende `3 → 2 → 1 → 0 LLAMAS → EL OCASO` justo en *"Sin ellas llega el ocaso"* (`38.6s`). | *«Enfrenta sombras y purifica gólems alternando armas físicas y escuelas de magia. Tus tres llamas son tus intentos. Sin ellas llega el ocaso y debes recuperar tu luz antes de volver a caer.»* |
| **05 · Cierre Comercial Beta** | `00:42.5 – 00:48.0` | `1275 – 1440` | Emblema del Gran Faro estalla en *"Ecos de Luz"* (`43.0s`), muestra métricas verificadas y cierra suavemente a negro tras la última frase (`47.5s`). | *«Ecos de Luz. Explora el valle, domina la luz y libera el alba.»* |

---

## 3. Cómo integrar tu archivo de voz al video

Cuando exportes tu locución en `.mp3` desde tu aplicación de voz:
1. Envíamela por aquí o guárdala en `presentacion/video-remotion/public/audio/voiceover.mp3`.
2. Ejecuta en PowerShell:
   ```powershell
   .\presentacion\integrar-voz.ps1 "ruta\a\tu-voz.mp3"
   ```
   El script bajará automáticamente la música de koto de fondo (`0.48 → 0.22`) para priorizar tu voz y regenerará [ecos-de-luz-comercial.mp4](file:///c:/Users/josja/OneDrive/Documentos/proyectos-work/ecos-de-luz/presentacion/ecos-de-luz-comercial.mp4).
