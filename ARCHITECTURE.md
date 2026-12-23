# Architecture: Object Recognition Camera

## Overview

Trying out image recognition usually means installing heavy tools. Here a browser and a camera are enough. Takes a camera picture and lists what a vision model sees in it.

## Diagram

```mermaid
flowchart LR
  n0["Camera<br/><small>useCamera hook</small>"]
  n1["Captured frame<br/><small>Canvas</small>"]
  n2["Cloud function<br/><small>Live mode</small>"]
  n3["Local measurement<br/><small>Demo mode</small>"]
  n4["Results panel<br/><small>Names and confidence</small>"]
  n0 --> n1
  n1 --> n2
  n1 --> n3
  n2 --> n4
  n3 --> n4
```

## Components

| Component | Location | Responsibility |
|---|---|---|
| App | `project/src/App.tsx` | Main screen |
| Camera | `project/src/hooks/useCamera.ts` | Start, stop, capture |
| Vision service | `project/src/services/visionService.ts` | Live or local analysis |
| Results | `project/src/components/ResultsPanel.tsx` | Result list |
| Cloud function | `project/supabase/functions/analyze-image/index.ts` | Calls the vision model |

## Data flow

1. Start the camera
2. Capture a frame
3. Send it to the cloud function, or measure it locally
4. Show names, values and a summary

## Key design decisions

- The model key stays on the server
- Demo mode never pretends to recognise objects

## Limitations and current status

**Status:** Demo mode - live tested without keys

- Object recognition was not tested, because it needs keys
- The model name in the cloud function may be outdated
- If the model's answer cannot be read, the cloud function reports an 'Unknown Object' with 50% confidence instead of an error
