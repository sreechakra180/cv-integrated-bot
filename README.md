# Object Recognition Camera

Takes a camera picture and lists what a vision model sees in it.

<!-- demo:start -->
[![Watch the demo of Object Recognition Camera](https://sreechakra180.github.io/project-videos/cv-integrated-bot/thumb.jpg)](https://sreechakra180.github.io/project-videos/cv-integrated-bot/)

**[Watch the video](https://sreechakra180.github.io/project-videos/cv-integrated-bot/)** (3:02, AI voice) · [Google Drive](https://drive.google.com/file/d/1FNRnKEskb3yhoZ6vzNCg6-6N6RYO1LCV/view) · **[MP4 file](https://sreechakra180.github.io/project-videos/cv-integrated-bot/video.mp4)** · [Architecture](./ARCHITECTURE.md) · [Narration script](./DEMO_SCRIPT.md)

**Status:** Demo mode - live tested without keys
<!-- demo:end -->

## The problem

Trying out image recognition usually means installing heavy tools. Here a browser and a camera are enough.

## What it does

- Live camera view in the browser
- One-click capture
- Object list with confidence
- Local measurements when no key is set
- Clear message when the camera is blocked

## How it works

```mermaid
flowchart LR
    n00["Camera<br/>useCamera hook"]
    n10["Captured frame<br/>Canvas"]
    n20["Cloud function<br/>Live mode"]
    n21["Local measurement<br/>Demo mode"]
    n30["Results panel<br/>Names and confidence"]
    n00 --> n10
    n10 --> n20
    n10 --> n21
    n20 --> n30
    n21 --> n30
```

| Part | Where | What it does |
|---|---|---|
| App | `project/src/App.tsx` | Main screen |
| Camera | `project/src/hooks/useCamera.ts` | Start, stop, capture |
| Vision service | `project/src/services/visionService.ts` | Live or local analysis |
| Results | `project/src/components/ResultsPanel.tsx` | Result list |
| Cloud function | `project/supabase/functions/analyze-image/index.ts` | Calls the vision model |

## Design decisions

- The model key stays on the server
- Demo mode never pretends to recognise objects

## Run it

```
cd project; npm install; npm run dev
```

## Built with

React, TypeScript, Vite, Tailwind CSS, Supabase Functions, Groq Vision

## Known limits

- Object recognition was not tested, because it needs keys
- The model name in the cloud function may be outdated
