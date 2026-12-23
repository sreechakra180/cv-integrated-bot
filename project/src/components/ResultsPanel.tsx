import type { VisionResult } from '../types/vision';

export default function ResultsPanel({ result, image }: { result: VisionResult | null; image: string | null }) {
  if (!result) return <p className="text-slate-500">Capture a picture to see the result here.</p>;
  return (
    <section>
      {image && <img src={image} alt="Captured frame" className="mb-4 w-full rounded-lg" />}
      <p className="mb-4 text-slate-700">{result.summary}</p>
      <ul className="space-y-3">
        {result.objects.map((object, i) => (
          <li key={`${object.name}-${i}`}>
            <div className="flex justify-between font-medium">
              <span>{object.name}</span>
              <span>{Math.round(object.confidence * 100)}%</span>
            </div>
            <div className="mt-1 h-2 rounded bg-slate-200">
              <div className="h-2 rounded bg-teal-600" style={{ width: `${object.confidence * 100}%` }} />
            </div>
            {object.description && <p className="mt-1 text-sm text-slate-500">{object.description}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
