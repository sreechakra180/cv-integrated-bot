import type { VisionResult } from '../types/vision';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isLive = Boolean(url && key);

const COLOURS: [string, number, number, number][] = [
  ['black', 20, 20, 20], ['white', 240, 240, 240], ['grey', 128, 128, 128], ['red', 200, 40, 40],
  ['orange', 235, 140, 40], ['yellow', 235, 220, 60], ['green', 50, 160, 70], ['blue', 50, 90, 200], ['purple', 130, 60, 170],
];

/** Without API keys: measure brightness and main colours. This does not recognise objects. */
function measureLocally(canvas: HTMLCanvasElement): VisionResult {
  const data = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height).data;
  const counts = new Map<string, number>();
  let light = 0;
  let samples = 0;
  for (let i = 0; i < data.length; i += 4 * 16) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    light += (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    samples += 1;
    let best = COLOURS[0];
    let bestDistance = Infinity;
    for (const colour of COLOURS) {
      const distance = (r - colour[1]) ** 2 + (g - colour[2]) ** 2 + (b - colour[3]) ** 2;
      if (distance < bestDistance) [best, bestDistance] = [colour, distance];
    }
    counts.set(best[0], (counts.get(best[0]) ?? 0) + 1);
  }
  const objects = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([name, count]) => ({ name: `Colour: ${name}`, confidence: count / samples, description: 'Share of the image with this colour' }));
  return {
    objects,
    summary: `Image of ${canvas.width} x ${canvas.height} pixels, brightness ${Math.round((light / samples) * 100)}%. Add API keys to recognise objects.`,
    source: 'local',
  };
}

export async function analyzeImage(canvas: HTMLCanvasElement): Promise<VisionResult> {
  if (!isLive) return measureLocally(canvas);
  const image = canvas.toDataURL('image/jpeg', 0.85).split(',')[1];
  const response = await fetch(`${url}/functions/v1/analyze-image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}`, apikey: key! },
    body: JSON.stringify({ image, timestamp: Date.now() }),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || `Analysis failed (${response.status})`);
  return { objects: body.objects ?? [], summary: body.summary ?? '', source: 'groq' };
}
