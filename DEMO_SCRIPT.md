# Demo script: Object Recognition Camera

Video: [watch the video](https://sreechakra180.github.io/project-videos/cv-integrated-bot/) (2:54, 1080p)

| Time | On screen | Narration |
|---|---|---|
| 0:00 | The problem, on the live app | To try image recognition, people often install big tools first. Here, a browser and a camera are enough. |
| 0:07 | The problem, on the live app | I start the camera. Chrome's built-in test picture stands in for a real camera here. |
| 0:13 | The problem, on the live app | Then I capture a frame. The panel lists the main colours and the brightness. |
| 0:18 | The problem, on the live app | These are real measurements of the picture. It does not recognise objects, and the text says so. |
| 0:25 | Architecture | The camera goes through a small React hook, which gives one still frame. |
| 0:29 | Architecture | Then there are two ways. With keys, the frame goes to a cloud function that asks a vision model. |
| 0:36 | Architecture | Without keys, the browser measures the picture itself, and nothing is sent. |
| 0:41 | Architecture | Both ways return the same kind of result, so the panel does not care which one was used. |
| 0:47 | One run, step by step | Here is one run, step by step. Start the camera. Capture a frame. |
| 0:53 | One run, step by step | Then: send it to the cloud function, or measure it locally. Show names, values and a summary. |
| 1:00 | How the code is organised | The code has 5 main parts: app, camera, vision service, results and cloud function. |
| 1:07 | How the code is organised | To read it, start with the app. Its job: main screen. |
| 1:12 | The camera hook | The hook asks for the back camera, which is the useful one on a phone. |
| 1:16 | The camera hook | If you say no, it explains how to allow the camera. If there is none, it says that instead. |
| 1:23 | A smaller picture | The frame is made smaller before it is sent. That saves data, and the answer comes back faster. |
| 1:29 | A smaller picture | When you leave the page, the camera is switched off. |
| 1:33 | One function, two modes | One line decides the mode. No keys means local measurement. |
| 1:38 | One function, two modes | In live mode, errors from the server are shown to the user, not hidden. |
| 1:43 | The cloud function | In the cloud, the model must answer in JSON. If it does not, a fallback result is used. |
| 1:50 | The cloud function | But look at this fallback. It reports an unknown object with fifty percent confidence. An error message would be more honest. |
| 1:58 | Size of the code | It is small: about 428 lines, plus the cloud function. I rebuilt this front end, because the original was not complete. |
| 2:07 | Size of the code | There are no automated tests yet. |
| 2:10 | Design choices | The model key stays on the server. The browser only knows a public key. |
| 2:15 | Design choices | And the demo mode never pretends. It measures colours, and says that it needs keys for more. |
| 2:22 | What a reviewer should know | Object recognition itself was not tested, because it needs a key. |
| 2:26 | What a reviewer should know | The model named in the code was a preview version, so it probably needs a newer one. |
| 2:32 | What a reviewer should know | The confidence numbers come from the language model itself. They are a guess, not a measurement. |
| 2:38 | Run it yourself | To run it yourself, there is one command. You find it in the README. |
| 2:43 | Run it yourself | Its status today: demo mode, live tested without keys. |
| 2:48 | Closing card | Next: update the model name, add a key, and test it on real photos. |

<!-- detailed-video:end -->
