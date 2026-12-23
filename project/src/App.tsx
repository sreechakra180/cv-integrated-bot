import { useState } from 'react';
import CameraView from './components/CameraView';
import ResultsPanel from './components/ResultsPanel';
import { useCamera } from './hooks/useCamera';
import { analyzeImage, isLive } from './services/visionService';
import type { VisionResult } from './types/vision';

export default function App() {
  const camera = useCamera();
  const [result, setResult] = useState<VisionResult | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const capture = async () => {
    const canvas = camera.capture();
    if (!canvas) return;
    setBusy(true);
    setError(null);
    setImage(canvas.toDataURL('image/jpeg', 0.85));
    try {
      setResult(await analyzeImage(canvas));
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : 'The image could not be analysed.');
    } finally {
      setBusy(false);
    }
  };

  const message = camera.error || error;
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <h1 className="text-3xl font-semibold">Object recognition camera</h1>
        <p className="mt-2 text-slate-600">
          {isLive ? 'Pictures are sent to the vision model for recognition.' : 'Demo mode: no API keys, so pictures stay in the browser and only colours and brightness are measured.'}
        </p>
        {message && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-red-800">{message}</p>}
        <div className="mt-6 grid gap-8 lg:grid-cols-[3fr_2fr]">
          <CameraView videoRef={camera.videoRef} active={camera.active} busy={busy} onStart={camera.start} onStop={camera.stop} onCapture={capture} />
          <ResultsPanel result={result} image={image} />
        </div>
      </div>
    </main>
  );
}
