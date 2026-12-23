import type { RefObject } from 'react';
import { Camera, CameraOff, ScanSearch } from 'lucide-react';

interface Props {
  videoRef: RefObject<HTMLVideoElement>;
  active: boolean;
  busy: boolean;
  onStart: () => void;
  onStop: () => void;
  onCapture: () => void;
}

const button = 'inline-flex items-center gap-2 rounded-lg px-4 py-2.5 font-medium transition disabled:opacity-50';

export default function CameraView({ videoRef, active, busy, onStart, onStop, onCapture }: Props) {
  return (
    <section>
      <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-900">
        <video ref={videoRef} muted playsInline className="h-full w-full object-cover" />
        {!active && <p className="absolute inset-0 grid place-items-center text-slate-400">The camera is off</p>}
      </div>
      <div className="mt-4 flex gap-3">
        {active ? (
          <>
            <button className={`${button} bg-teal-600 text-white hover:bg-teal-700`} onClick={onCapture} disabled={busy}>
              <ScanSearch size={18} /> {busy ? 'Analysing…' : 'Capture and analyse'}
            </button>
            <button className={`${button} border border-slate-300 hover:bg-slate-100`} onClick={onStop}>
              <CameraOff size={18} /> Stop camera
            </button>
          </>
        ) : (
          <button className={`${button} bg-teal-600 text-white hover:bg-teal-700`} onClick={onStart}>
            <Camera size={18} /> Start camera
          </button>
        )}
      </div>
    </section>
  );
}
