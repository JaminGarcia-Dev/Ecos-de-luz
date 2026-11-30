// Sintetiza la cama musical japonesa (koto + pad cálido) y los efectos SFX en WAV de 16 bits para Remotion
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const AUDIO_DIR = path.join(DIR, "public", "audio");
const SFX_DIR = path.join(DIR, "public", "sfx");
fs.mkdirSync(AUDIO_DIR, { recursive: true });
fs.mkdirSync(SFX_DIR, { recursive: true });

function writeWav(filePath, samples, sampleRate = 44100) {
  const numSamples = samples.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(1, 22); // Mono
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(numSamples * 2, 40);
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    buffer.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  fs.writeFileSync(filePath, buffer);
}

const SR = 44100;
const hz = (n) => 440 * Math.pow(2, (n - 69) / 12);

// 1. Whoosh suave de transición (0.45 s)
{
  const N = Math.floor(SR * 0.45);
  const out = new Float32Array(N);
  let lp = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const env = Math.sin((t / 0.45) * Math.PI) * Math.exp(-t * 3.5);
    const noise = Math.random() * 2 - 1;
    lp = lp * 0.88 + noise * 0.12;
    const tone = Math.sin(2 * Math.PI * (180 + 260 * (t / 0.45)) * t) * 0.35;
    out[i] = (lp + tone) * env * 0.55;
  }
  writeWav(path.join(SFX_DIR, "whoosh.wav"), out, SR);
}

// 2. Chime cristalino de transacción en el Altar (0.9 s)
{
  const N = Math.floor(SR * 0.9);
  const out = new Float32Array(N);
  const notes = [hz(74), hz(79), hz(86), hz(91)];
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    let v = 0;
    notes.forEach((f, k) => {
      const dt = t - k * 0.06;
      if (dt > 0) {
        const env = Math.min(1, dt / 0.01) * Math.exp(-dt * 4.5);
        v += Math.sin(2 * Math.PI * f * dt) * env * 0.25;
      }
    });
    out[i] = v;
  }
  writeWav(path.join(SFX_DIR, "chime.wav"), out, SR);
}

// 3. Cama musical Koto + Pad (48.5 s) en escala japonesa Yo/In
{
  const DUR = 48.5;
  const N = Math.floor(SR * DUR);
  const out = new Float32Array(N);
  const escala = [62, 64, 67, 69, 71, 74, 76, 79, 81];
  // Pad cálido continuo
  const padNotes = [hz(50), hz(57), hz(62), hz(66)];
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const fade = Math.min(1, t / 1.5) * Math.min(1, (DUR - t) / 1.8);
    let pad = 0;
    for (const f of padNotes) {
      pad += Math.sin(2 * Math.PI * f * t) * 0.08 + Math.sin(2 * Math.PI * (f * 1.002) * t) * 0.05;
    }
    out[i] = pad * fade;
  }
  // Notas de koto espaciadas con suavidad
  let tNota = 0.25;
  let idx = 0;
  while (tNota < DUR - 1.5) {
    const midi = escala[(idx * 3 + (idx % 2)) % escala.length];
    const f = hz(midi);
    const startIdx = Math.floor(tNota * SR);
    const len = Math.floor(1.8 * SR);
    for (let j = 0; j < len && startIdx + j < N; j++) {
      const dt = j / SR;
      const env = Math.min(1, dt / 0.012) * Math.exp(-dt * 2.4);
      const sig =
        Math.sin(2 * Math.PI * f * dt) * 0.22 +
        Math.sin(2 * Math.PI * f * 2.002 * dt) * 0.06 * Math.exp(-dt * 4);
      out[startIdx + j] += sig * env;
    }
    tNota += idx % 4 === 3 ? 1.15 : 0.65;
    idx++;
  }
  writeWav(path.join(AUDIO_DIR, "ambiente-koto.wav"), out, SR);
}

console.log("Audio base y SFX sintetizados correctamente.");
