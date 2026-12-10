import { useEffect, useRef, useState } from 'react';
import { useTheme, MATRIX_DURATION } from '../context/ThemeContext';

/**
 * MatrixTransition – kurzer Zeichenregen beim Theme-Wechsel
 *
 * Läuft etwa 1 Sekunde über der Seite, fängt keine Klicks ab und nutzt die
 * Farben des Ziel-Themes: Spur in Cyan, führendes Zeichen in Violett
 * (wie im Logo „Strom“). Ein Canvas statt vieler DOM-Elemente, damit es
 * auch auf dem Handy flüssig bleibt.
 */

const PALETTE = {
  dark: { trail: [31, 184, 205], lead: [155, 135, 245], veil: [10, 13, 18] },
  light: { trail: [10, 120, 137], lead: [91, 68, 194], veil: [247, 248, 250] },
};

const GLYPHS =
  'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789';

const rgba = ([r, g, b], a) => `rgba(${r},${g},${b},${a})`;

export default function MatrixTransition() {
  const { matrixRun } = useTheme();
  const canvasRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (matrixRun.id === 0) return undefined;
    setActive(true);
    return undefined;
  }, [matrixRun.id]);

  useEffect(() => {
    if (!active) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.scale(dpr, dpr);

    const colors = matrixRun.toDark ? PALETTE.dark : PALETTE.light;
    const isSmall = w < 640;
    const size = isSmall ? 14 : 16;
    const gap = isSmall ? 22 : 20;
    const trailLength = isSmall ? 9 : 13;
    const columnCount = Math.ceil(w / gap);

    const columns = Array.from({ length: columnCount }, (_, i) => ({
      x: i * gap + gap / 2,
      start: -Math.random() * h * 0.6,
      speed: (h * 1.25 + trailLength * size) / (MATRIX_DURATION * (0.75 + Math.random() * 0.5)),
      lead: Math.random() < 0.35,
      glyphs: Array.from({ length: trailLength + 1 }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]),
    }));

    ctx.font = `${size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.textAlign = 'center';

    let frame;
    const t0 = performance.now();

    const draw = (now) => {
      const t = now - t0;
      const p = t / MATRIX_DURATION;
      if (p >= 1) {
        setActive(false);
        return;
      }
      // Hülle: schnell rein, ruhig raus
      const envelope = p < 0.12 ? p / 0.12 : p > 0.65 ? Math.max(0, (1 - p) / 0.35) : 1;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = rgba(colors.veil, 0.42 * envelope);
      ctx.fillRect(0, 0, w, h);

      for (const col of columns) {
        const headY = col.start + col.speed * t;
        for (let k = 0; k <= trailLength; k += 1) {
          const y = headY - k * size;
          if (y < -size || y > h + size) continue;
          const isHead = k === 0;
          const fade = 1 - k / (trailLength + 1);
          const color = isHead && col.lead ? colors.lead : colors.trail;
          ctx.fillStyle = rgba(color, (isHead ? 1 : 0.85 * fade) * envelope);
          ctx.fillText(col.glyphs[k], col.x, y);
        }
      }
      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [active, matrixRun]);

  if (!active) return null;
  return <canvas ref={canvasRef} className="matrix-transition" aria-hidden="true" />;
}
