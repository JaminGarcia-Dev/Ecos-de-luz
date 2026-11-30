export interface CaptionCue {
  id: string;
  startFrame: number; // scene-relative start frame
  endFrame: number;   // scene-relative end frame
  text: string;
  emphasis: string[];
}

export const SCRIPT_CUES: Record<string, CaptionCue[]> = {
  prologo: [
    {
      id: "P1",
      startFrame: 0,
      endFrame: 124,
      text: "En la noche de la ofrenda, Tasogare quebró el hilo de luz del gran faro,",
      emphasis: ["noche", "ofrenda", "Tasogare", "hilo", "luz"]
    },
    {
      id: "P2",
      startFrame: 127,
      endFrame: 186,
      text: "y la luna roja cubrió el valle.",
      emphasis: ["luna", "roja", "valle"]
    },
    {
      id: "P3",
      startFrame: 196,
      endFrame: 278,
      text: "De los últimos destellos nació Hikari.",
      emphasis: ["últimos", "destellos", "Hikari"]
    }
  ],
  exploracion: [
    {
      id: "E1",
      startFrame: 18,
      endFrame: 175,
      text: "Explora cinco regiones abiertas junto a Lumi. Corre, salta y planea en el cielo,",
      emphasis: ["cinco", "regiones", "Lumi", "planea"]
    },
    {
      id: "E2",
      startFrame: 178,
      endFrame: 312,
      text: "nada con luz en Lagos de Marea y escala acantilados por caminos reales.",
      emphasis: ["nada", "luz", "Marea", "escala"]
    }
  ],
  transacciones: [
    {
      id: "T1",
      startFrame: 15,
      endFrame: 162,
      text: "Rescata motas de luz en chispas y ecos, prepara té y equipa mantos en tu zurrón.",
      emphasis: ["motas", "luz", "mantos", "zurrón"]
    },
    {
      id: "T2",
      startFrame: 166,
      endFrame: 325,
      text: "Ofrece 40 motas en el altar para subir Corazón de Luz de 100 a 115 de vida.",
      emphasis: ["40", "motas", "Corazón", "115"]
    }
  ],
  combate: [
    {
      id: "C1",
      startFrame: 15,
      endFrame: 152,
      text: "Enfrenta sombras y purifica gólems alternando armas físicas y escuelas de magia.",
      emphasis: ["sombras", "gólems", "armas", "magia"]
    },
    {
      id: "C2",
      startFrame: 158,
      endFrame: 219,
      text: "Tus tres llamas son tus intentos.",
      emphasis: ["tres", "llamas", "intentos"]
    },
    {
      id: "C3",
      startFrame: 222,
      endFrame: 354,
      text: "Sin ellas llega el ocaso y debes recuperar tu luz antes de volver a caer.",
      emphasis: ["ocaso", "recuperar", "luz"]
    }
  ],
  cierre: [
    {
      id: "F1",
      startFrame: 16,
      endFrame: 164,
      text: "Ecos de Luz · Explora el valle, domina la luz y libera el alba.",
      emphasis: ["Ecos", "Luz", "domina", "alba"]
    }
  ]
};
