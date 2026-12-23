export interface DetectedObject {
  name: string;
  confidence: number;
  description?: string;
}

export interface VisionResult {
  objects: DetectedObject[];
  summary: string;
  /** "groq" = recognised by the vision model, "local" = simple measurements made in the browser */
  source: 'groq' | 'local';
}
