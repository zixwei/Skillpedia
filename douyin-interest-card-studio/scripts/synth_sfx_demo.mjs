#!/usr/bin/env node
/**
 * 零依赖物理声学短音效合成脚本（Node.js + ffmpeg）
 * 用法：node scripts/synth_sfx_demo.mjs ./upload-assets/sfx
 * 输出：select.mp3 / move.mp3 / capture.mp3 / error.mp3 / check.mp3 / win.mp3
 */
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const outDir = process.argv[2] || './sfx-out';
fs.mkdirSync(outDir, { recursive: true });
const SR = 44100;

let seed = 1234567;
function noise() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 4294967296) * 2 - 1;
}

function writeMp3(name, samples) {
  let peak = 0;
  for (let i = 0; i < samples.length; i++) peak = Math.max(peak, Math.abs(samples[i]));
  const scale = peak > 0 ? 0.88 / peak : 1;

  const buf = Buffer.alloc(44 + samples.length * 2);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + samples.length * 2, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(samples.length * 2, 40);

  for (let i = 0; i < samples.length; i++) {
    const v = Math.max(-1, Math.min(1, samples[i] * scale));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }

  const wavPath = path.join(outDir, `${name}.wav`);
  const mp3Path = path.join(outDir, `${name}.mp3`);
  fs.writeFileSync(wavPath, buf);
  execSync(`ffmpeg -y -i "${wavPath}" -codec:a libmp3lame -b:a 128k "${mp3Path}" 2>/dev/null`);
  fs.unlinkSync(wavPath);
  const kb = (fs.statSync(mp3Path).size / 1024).toFixed(1);
  console.log(`✓ ${name}.mp3 (${kb} KB)`);
}

// 1. 选子轻触木声
{
  const a = new Float64Array(Math.floor(SR * 0.09));
  for (let i = 0; i < a.length; i++) {
    const t = i / SR;
    a[i] =
      noise() * Math.exp(-t * 260) * 0.6 +
      Math.sin(2 * Math.PI * 1650 * t) * Math.exp(-t * 95) * 0.7 +
      Math.sin(2 * Math.PI * 2950 * t) * Math.exp(-t * 140) * 0.4;
  }
  writeMp3('select', a);
}

// 2. 实木落子清脆「哒」声
{
  const a = new Float64Array(Math.floor(SR * 0.18));
  for (let i = 0; i < a.length; i++) {
    const t = i / SR;
    a[i] =
      noise() * Math.exp(-t * 180) * 0.9 +
      Math.sin(2 * Math.PI * 520 * t) * Math.exp(-t * 48) * 0.85 +
      Math.sin(2 * Math.PI * 1180 * t) * Math.exp(-t * 72) * 0.75 +
      Math.sin(2 * Math.PI * 2340 * t) * Math.exp(-t * 115) * 0.45 +
      Math.sin(2 * Math.PI * 240 * t) * Math.exp(-t * 38) * 0.55;
  }
  writeMp3('move', a);
}

// 3. 吃子重击拍盘「啪」声
{
  const a = new Float64Array(Math.floor(SR * 0.28));
  for (let i = 0; i < a.length; i++) {
    const t = i / SR;
    const slap1 =
      noise() * Math.exp(-t * 130) * 1.1 +
      Math.sin(2 * Math.PI * 185 * t) * Math.exp(-t * 26) * 0.95 +
      Math.sin(2 * Math.PI * 690 * t) * Math.exp(-t * 42) * 0.85 +
      Math.sin(2 * Math.PI * 1580 * t) * Math.exp(-t * 75) * 0.6;
    const knock2 =
      t > 0.032
        ? (noise() * Math.exp(-(t - 0.032) * 220) * 0.5 +
            Math.sin(2 * Math.PI * 980 * (t - 0.032)) * Math.exp(-(t - 0.032) * 65) * 0.55) *
          0.7
        : 0;
    a[i] = slap1 + knock2;
  }
  writeMp3('capture', a);
}

// 4. 错按/无效双响闷木警示
{
  const a = new Float64Array(Math.floor(SR * 0.32));
  for (let i = 0; i < a.length; i++) {
    const t = i / SR;
    let v =
      (Math.sin(2 * Math.PI * 310 * t) + 0.35 * Math.sin(2 * Math.PI * 620 * t)) *
      Math.exp(-t * 36) *
      0.8;
    if (t > 0.11) {
      const t2 = t - 0.11;
      v +=
        (Math.sin(2 * Math.PI * 205 * t2) + 0.3 * Math.sin(2 * Math.PI * 410 * t2)) *
        Math.exp(-t2 * 28) *
        0.95;
    }
    a[i] = v;
  }
  writeMp3('error', a);
}

// 5. 将军/强提示战鼓青铜锣
{
  const a = new Float64Array(Math.floor(SR * 0.58));
  for (let i = 0; i < a.length; i++) {
    const t = i / SR;
    const fDrum = 78 + 57 * Math.exp(-t * 28);
    const drum = Math.sin(2 * Math.PI * fDrum * t) * Math.exp(-t * 11) * 0.95;
    const gong =
      (Math.sin(2 * Math.PI * 440 * t) * 0.45 +
        Math.sin(2 * Math.PI * 659 * t) * 0.35 +
        Math.sin(2 * Math.PI * 987 * t) * 0.25 +
        Math.sin(2 * Math.PI * 1390 * t) * 0.18) *
      Math.exp(-t * 5.8);
    a[i] = drum + gong + noise() * Math.exp(-t * 95) * 0.45;
  }
  writeMp3('check', a);
}

// 6. 绝杀/通关古筝五声音阶
{
  const a = new Float64Array(Math.floor(SR * 1.05));
  const notes = [
    { t0: 0.0, f: 523.25 },
    { t0: 0.09, f: 587.33 },
    { t0: 0.18, f: 659.25 },
    { t0: 0.27, f: 783.99 },
    { t0: 0.38, f: 1046.5 },
  ];
  for (let i = 0; i < a.length; i++) {
    const t = i / SR;
    let v = 0;
    for (const n of notes) {
      if (t >= n.t0) {
        const dt = t - n.t0;
        v +=
          (Math.sin(2 * Math.PI * n.f * dt) * 0.6 +
            Math.sin(2 * Math.PI * n.f * 2 * dt) * 0.28 * Math.exp(-dt * 8) +
            Math.sin(2 * Math.PI * n.f * 3 * dt) * 0.14 * Math.exp(-dt * 14)) *
          Math.exp(-dt * 5.2);
      }
    }
    if (t >= 0.38) {
      const dt = t - 0.38;
      v +=
        (Math.sin(2 * Math.PI * 261.6 * dt) * 0.5 + Math.sin(2 * Math.PI * 392 * dt) * 0.35) *
        Math.exp(-dt * 4.0);
    }
    a[i] = v;
  }
  writeMp3('win', a);
}
