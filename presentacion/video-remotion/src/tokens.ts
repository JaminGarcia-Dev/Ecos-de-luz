export const FPS = 30;
export const TRANSITION_FRAMES = 15;

export const SCENE = {
  prologo: 292,       // 00:00.0 - 00:09.7 Cortometraje inicial: 3 ángulos sincronizados con la locución
  exploracion: 322,   // 00:09.2 - 00:20.0 Mundo abierto: 5 regiones, Faro, Planeo Sakura, Nado Marea
  transacciones: 342, // 00:19.5 - 00:30.9 Motas, Zurrón y Transacción B08 en Altar (40->0 motas)
  combate: 372,       // 00:30.4 - 00:42.8 Combate en vivo + 3 Llamas (Intentos) + El Ocaso
  cierre: 172         // 00:42.3 - 00:48.0 Cierre comercial · Alcance Beta y Cola acústica
} as const;

export const SCENE_START = {
  prologo: 0,
  exploracion: SCENE.prologo - TRANSITION_FRAMES,
  transacciones: SCENE.prologo + SCENE.exploracion - TRANSITION_FRAMES * 2,
  combate: SCENE.prologo + SCENE.exploracion + SCENE.transacciones - TRANSITION_FRAMES * 3,
  cierre: SCENE.prologo + SCENE.exploracion + SCENE.transacciones + SCENE.combate - TRANSITION_FRAMES * 4
} as const;

// TransitionSeries total = sum(scenes) - 4 * TRANSITION_FRAMES = 1500 - 60 = 1440 frames (48.00 s exacta)
export const TOTAL_FRAMES =
  SCENE.prologo +
  SCENE.exploracion +
  SCENE.transacciones +
  SCENE.combate +
  SCENE.cierre -
  TRANSITION_FRAMES * 4;
