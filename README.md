# VisionAgent - Real-Time Browser-Based AI Vision System

A modular, real-time client-edge computer vision pipeline capturing live camera frames and routing them to cloud inference models.

# Overview
Building real-time computer vision applications in the browser often introduces massive latency due to raw frame sizes and slow API serialization. `VisionAgent` establishes a lightweight, local-first capture architecture. It interfaces with the client's webcam using HTML5 canvas streams, packages frames efficiently, and exposes them to cloud-hosted vision-language models (like LLaVA or Claude Vision via Groq/API endpoints). This framework provides a scalable foundation for client-side visual telemetry and real-time object classification.

# Core Engineering Highlights
* **Low-Latency Camera Hook**: Implements a React hook (`useCamera`) that hooks into browser media streams, rendering to canvas with optimized frame intervals.
* **Vision Service API**: Configures a service wrapper (`visionService`) that serializes frame data and pipelines it to vision model APIs.
* **Real-Time Telemetry Panels**: Features a results renderer (`ResultsPanel`) displaying model predictions, token metrics, and execution latency.
* **Strict Type Safety**: Outlines data contracts (`types/vision.ts`) defining video feeds, inference responses, and bounding box states.

# What Makes This Project Different
`VisionAgent` is designed to run completely asynchronously. The client-side hook captures camera inputs without blocking the main browser thread, and frames are dispatched in a non-blocking queue. The codebase is pre-configured with modular services, allowing developer-level configuration of models, API keys, and frame capture rates.

# System Architecture
```mermaid
graph TD
    UserCam[Webcam Media Stream] --> |Raw Frames| useCamera[useCamera Hook]
    useCamera --> |Render & Sample| Canvas[HTML5 Canvas]
    Canvas --> |Base64 Payload| visionService[visionService API]
    visionService --> |HTTP POST| VisionAPI[Vision LLM API]
    VisionAPI --> |Structured JSON Response| visionService
    visionService --> |State Update| ResultsPanel[Results Panel UI]
```
* **Capture Layer**: React-based canvas capturing frames at controlled intervals.
* **Pipeline Service**: Non-blocking client service sending frame payloads.
* **Telemetry Interface**: Dashboard displaying classification results and latency details.

# Tech Stack & Engineering Rationale
* **React + TypeScript** -> Type-safe component design and responsive UI states.
* **HTML5 MediaStreams & Canvas** -> Low-level, browser-native camera capturing without external dependencies.
* **Groq SDK** -> Fast API wrappers for cloud visual inference models.

# Engineering Challenges Solved
* **UI Thread Lag and Frame Drops**: Sending continuous camera feeds to cloud APIs can freeze browser render threads. The capture pipeline solves this by decoupling webcam loops from API dispatches, sampling frames at a structured throttle rate (e.g. 1 frame/sec) and drawing frames onto a virtual canvas, maintaining a smooth 60 FPS client UI.

# Future Expansion
* **Local WebAssembly Object Detection**: Embed local YOLO models via ONNX Runtime Web to detect bounding boxes before calling cloud APIs.
* **WebSocket Streaming**: Upgrade API communication to WebSockets to stream video frames continuously to backend processors.
* **Custom Model Routing**: Add dynamic model selectors allowing users to switch between local WebAssembly inference and cloud APIs.

# Developer Notes
This project was created to prototype low-latency browser vision systems. The architecture was iterated to optimize memory usage during continuous canvas frame rendering. It proves that client devices can run advanced computer vision capture without native desktop apps.
