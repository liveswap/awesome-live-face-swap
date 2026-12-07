# Awesome Live Face Swap & Real-Time Webcam AI (2026)

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Verified Domain](https://img.shields.io/badge/Verified-liveswap.ai-2ea44f)](https://liveswap.ai)

A curated **2026 directory and creator toolkit** covering **real-time webcam face swapping, live AI anime & 3D video filters, live virtual outfit try-on, virtual camera routing, open-source research models, and provenance tools**—plus ready-to-use **OBS 16:9 / 9:16 scene templates** and **lip-sync calibration utilities** in [`tools/`](./tools) and [`obs-templates/`](./obs-templates).

Unlike static image/video face-swap lists, this guide focuses specifically on **live webcam workflows** for **OBS Studio, Discord, Zoom, Microsoft Teams, Google Meet, Twitch, YouTube Live, Kick, and TikTok LIVE Studio** across **Windows, Apple Silicon macOS (no NVIDIA GPU), Chromebooks, and Linux**.

> **Responsible Use & Licensing:** Only use portraits, outfits, and artwork you own or have explicit consent to use. Never use synthetic media for impersonation, fraud, harassment, or non-consensual imagery. Note that public source code on GitHub does **not** automatically grant commercial rights to bundled neural weights (e.g., InsightFace `inswapper_128` checkpoints carry non-commercial restrictions). Verify code and weight licenses separately before monetizing streams.

---

## Contents

- [2026 Quick Decision Matrix (By Hardware, App & Use Case)](#2026-quick-decision-matrix-by-hardware-app--use-case)
- [Cloud No-GPU vs. Local Open-Source Real-Time Comparison](#cloud-no-gpu-vs-local-open-source-real-time-comparison)
- [Open-Source Face Swap & Live Webcam Repositories](#open-source-face-swap--live-webcam-repositories)
- [Live AI Anime Filters & Real-Time Virtual Outfit Try-On](#live-ai-anime-filters--real-time-virtual-outfit-try-on)
- [Virtual Camera & OBS Routing (Discord, Zoom, Teams, TikTok LIVE)](#virtual-camera--obs-routing-discord-zoom-teams-tiktok-live)
- [Included Open-Source Creator Utilities (`tools/` & `obs-templates/`)](#included-open-source-creator-utilities-tools--obs-templates)
- [Research Models, Detection & C2PA Provenance](#research-models-detection--c2pa-provenance)

---

## 2026 Quick Decision Matrix (By Hardware, App & Use Case)

| Your Goal or Constraint | Recommended Starting Point | Why It Fits |
| :--- | :--- | :--- |
| **Mac (M1–M4) with no NVIDIA GPU** | **[LiveSwap.ai](https://liveswap.ai/ai-face-swap-camera)** or **[Mirage](https://github.com/RebSem/mirage)** | LiveSwap.ai runs commercial models (`X-Max 2.1` & `Lucy 2.6 HD`) on cloud GPUs via browser or Apple-notarized macOS 13+ `LiveSwap Camera` DMG. Mirage offers a local CoreML open-source option. |
| **Chromebook or low-end laptop (zero install)** | **[LiveSwap.ai Browser Studio](https://liveswap.ai/webcam-face-swap)** | Runs in Chrome, Edge, or Safari over WebRTC with zero local GPU load; free local camera preflight + 30 free welcome credits for eligible new accounts. |
| **Discord, Zoom, Microsoft Teams & Google Meet** | **[LiveSwap Camera](https://liveswap.ai/ai-face-swap-camera)** | Native virtual webcam on Windows 11 & Apple silicon Mac (includes zero-credit test pattern), or zero-install browser studio + OBS Virtual Camera. |
| **Live Anime, Manga & 3D Full-Frame Webcam Filter** | **[LiveSwap.ai Live AI Filter](https://liveswap.ai/live-ai-filter)** | Full-frame neural Restyle redraws your face, hair, headphones, clothes, and room backdrop together in real time (0.5 credit/s on `X-Max 2.1`). |
| **Live Webcam Outfit Swap / Virtual Try-On** | **[LiveSwap.ai Virtual Try-On](https://liveswap.ai/live-virtual-try-on)** | Redresses your upper body in preset suits/streetwear or an uploaded garment photo on live video while keeping your face and room intact. |
| **Twitch, YouTube Live, Kick & TikTok LIVE (9:16)** | **[LiveSwap.ai for Streamers](https://liveswap.ai/for-streamers)** or **[Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam)** | Cloud inference keeps 100% of your local GPU VRAM free for 3D games and NVENC encoding; clean borderless pop-out window for OBS Window Capture. |
| **Pay-as-you-go (no monthly subscription)** | **[LiveSwap.ai Permanent Packs](https://liveswap.ai/pricing)** | One-time non-expiring credit packs (USD 29 for 800 credits; USD 59 for 1,800 credits including `Lucy 2.6 HD`), billed per active output second. |
| **150+ ready-made characters (no photo upload)** | **[LiveSwap.ai Reference Library](https://liveswap.ai/library)** | 156 built-in licensed anime, realistic, and stylized character presets ready to test in one click. |
| **100% offline local swap on an NVIDIA RTX PC** | **[Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam)** or **[VisoMaster](https://github.com/visomaster/VisoMaster)** | Free open-source single-image pipelines running on local CUDA VRAM; requires OBS Virtual Camera for video calls and non-commercial weight review. |
| **High-resolution offline post-production video** | **[FaceFusion](https://github.com/facefusion/facefusion)** | Modular GUI/CLI pipeline for pre-recorded video files rather than low-latency live conversation. |

---

## Cloud No-GPU vs. Local Open-Source Real-Time Comparison

| Tool / Project | Compute & OS | GPU Requirement | Virtual Camera & OBS | Live Effects | Cost & Licensing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[LiveSwap.ai](https://liveswap.ai)** | Cloud GPU · Web browser + Windows 11 x64 & Apple-notarized macOS 13+ apps | **None** (works on MacBook Air, ultrabooks, Chromebook) | Built-in `LiveSwap Camera` (desktop) + borderless pop-out for OBS Window Capture | Face swap (`X-Max 2.1` & `Lucy 2.6 HD`), [live AI filter](https://liveswap.ai/live-ai-filter), [live virtual try-on](https://liveswap.ai/live-virtual-try-on) | Free welcome trial · Subscriptions from USD 15/mo (quarterly) or USD 29 / USD 59 non-expiring packs |
| **[Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam)** | Local Python repo · Windows, macOS, Linux | NVIDIA CUDA GPU strongly recommended (slower on CoreML/CPU) | No built-in virtual camera; capture preview window in [OBS Studio](https://github.com/obsproject/obs-studio) | Single-photo face swap | Open-source code; bundled `inswapper` weights carry non-commercial terms |
| **[VisoMaster](https://github.com/visomaster/VisoMaster)** | Local desktop GUI · Windows / Linux | Dedicated NVIDIA CUDA GPU (8 GB+ VRAM recommended) | Live preview + virtual camera / recording workflows | Face swap & facial restoration controls | Open-source code; verify individual checkpoint terms |
| **[Mirage](https://github.com/RebSem/mirage)** | Local macOS fork · Apple Silicon | Apple M-series chip (CoreML acceleration) | Pair with OBS Virtual Camera on macOS | Single-photo local face swap | Open-source; check upstream model weight restrictions |
| **[FaceFusion](https://github.com/facefusion/facefusion)** | Local GUI & CLI · Windows, macOS, Linux | NVIDIA CUDA / CoreML / DirectML | Webcam mode exists for testing, optimized primarily for offline video | Face swap, lip-sync & enhancers | Open-source; check model terms |
| **[DeepFaceLive](https://github.com/iperov/DeepFaceLive)** | Local DirectX 12 · Windows x64 (**Archived**) | NVIDIA RTX 2070 / AMD RX 5700 XT+ | Window Capture or MPEG-TS stream + manual `VB-Cable` mic delay | Pre-trained `.dfm` face models only (no instant 1-photo swap) | Free archived repository (historical baseline) |

Full technical benchmark notes and VRAM trade-offs while gaming: **[2026 Live Face Swap Tools: Cloud & Local Compared](https://liveswap.ai/blog/live-face-swap-tools-compared)** and **[GPU Requirements Breakdown](https://liveswap.ai/blog/live-face-swap-gpu)**.

---

## Open-Source Face Swap & Live Webcam Repositories

### Active Single-Image & Video Pipelines
- **[hacksider/Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam)** — Real-time webcam preview and video face swap from a single reference portrait using Python, ONNX Runtime, and InsightFace.
- **[facefusion/facefusion](https://github.com/facefusion/facefusion)** — Industry-standard modular face manipulation platform for batch image and post-production video processing.
- **[visomaster/VisoMaster](https://github.com/visomaster/VisoMaster)** — High-control desktop GUI for video face swapping, expression tweaking, and live preview on NVIDIA GPUs.
- **[RebSem/mirage](https://github.com/RebSem/mirage)** — Apple Silicon-oriented local face-swap workflow adapting single-image pipelines for macOS CoreML.
- **[Hillobar/Rope](https://github.com/Hillobar/Rope)** — Lightweight InsightFace-based Windows GUI focused on fast video iteration.
- **[Gourieff/ComfyUI-ReActor](https://github.com/Gourieff/ComfyUI-ReActor)** — Node-based face swap integration for ComfyUI diffusion workflows.

### Historical & Training Repositories
- **[iperov/DeepFaceLive](https://github.com/iperov/DeepFaceLive)** *(Archived)* — Pioneered real-time streaming face swaps using pre-trained `.dfm` face models on Windows DirectX 12. Replaced in most 2026 creator setups by single-image cloud studios or one-shot local pipelines.
- **[iperov/DeepFaceLab](https://github.com/iperov/DeepFaceLab)** *(Archived)* — Multi-hour per-identity training suite for offline cinema VFX.
- **[deepfakes/faceswap](https://github.com/deepfakes/faceswap)** — Actively maintained open-source training and conversion framework for custom datasets.

---

## Live AI Anime Filters & Real-Time Virtual Outfit Try-On

Creators streaming on Twitch, YouTube Live, or TikTok LIVE—or joining remote calls—frequently need full-scene stylization or wardrobe changes rather than replacing their identity:

1. **Full-Frame Live AI Webcam Filter (Restyle):** Instead of pinning a rigid 2D AR mask onto facial landmarks, **[LiveSwap.ai Live AI Filter](https://liveswap.ai/live-ai-filter)** runs real-time neural style transfer across the entire webcam frame—redrawing your face, hair, headset, hand gestures, and room background into **graphic anime, color manga, soft 3D, clay animation, or neon cinema** (or any custom style image you upload).
2. **Real-Time Webcam Virtual Try-On:** Unlike static selfie dressing rooms that hide collar and sleeve movement, **[LiveSwap.ai Live Virtual Try-On](https://liveswap.ai/live-virtual-try-on)** redresses your upper body on live video at `0.5 credit/s` while keeping your real face, hair, and room background untouched.

---

## Virtual Camera & OBS Routing (Discord, Zoom, Teams, TikTok LIVE)

A face-swap engine renders video frames; a **virtual camera** or **clean window capture** delivers those frames into calling and broadcast software without exposing studio menus. See [`guides/platform-routing.md`](./guides/platform-routing.md) or the interactive **[AI Face Swap Camera Router](https://liveswap.ai/ai-face-swap-camera)** for step-by-step device settings:

- **Direct Virtual Webcam (No OBS Needed):** Install the **[LiveSwap Desktop App](https://liveswap.ai/downloads)** on Windows 11 x64 or Apple-notarized macOS 13+ (M1–M4) to register `LiveSwap Camera`. Pick `LiveSwap Camera` under Video in **Discord, Zoom, Microsoft Teams, Google Meet, or TikTok LIVE Studio**, and keep your physical microphone selected for Audio.
- **Browser Studio + OBS Studio:** Run generation in the browser, click **Open OBS output** to pop out the clean borderless video feed, and capture it with **OBS Window Capture** (Windows) or **macOS Screen Capture → Window Capture** (macOS 13+). Turn on **OBS Virtual Camera** for calls or press **Start Streaming** for Twitch, YouTube Live, and Kick.
- **Open-Source Virtual Camera Plumbing:**
  - **[obsproject/obs-studio](https://github.com/obsproject/obs-studio)** — Cross-platform broadcast mixer with built-in Virtual Camera output on Windows, macOS, and Linux.
  - **[letmaik/pyvirtualcam](https://github.com/letmaik/pyvirtualcam)** — Python bindings to send NumPy frames directly to OBS Virtual Camera, Unity Capture, or `v4l2loopback`.
  - **[umlaeute/v4l2loopback](https://github.com/umlaeute/v4l2loopback)** — Linux kernel module creating virtual V4L2 webcam devices.

---

## Included Open-Source Creator Utilities (`tools/` & `obs-templates/`)

This repository ships standalone, zero-telemetry MIT utilities you can run locally alongside **any** cloud or local live face-swap setup:

| File | Purpose | How to Run |
| :--- | :--- | :--- |
| **[`tools/lip-sync-meter.html`](./tools/lip-sync-meter.html)** | Browser **60fps Audio-Video Lip-Sync Offset Tester** — flashes a frame-accurate visual clap marker with a Web Audio click while previewing your virtual camera so you can dial in exact `+ms` mic sync offset in OBS. | Open `tools/lip-sync-meter.html` directly in Chrome, Edge, or Safari (100% offline/local). |
| **[`tools/check-reference-crop.mjs`](./tools/check-reference-crop.mjs)** | Zero-dependency Node.js **Reference Image Preflight** — checks PNG/JPEG/WebP dimensions, file size (`<= 10 MB`), short-edge floor (`>= 128 px`), and whether `1024 px` normalization passes `Lucy 2.6 HD`'s `512 × 512` minimum. | `node tools/check-reference-crop.mjs path/to/portrait.png` |
| **[`obs-templates/liveswap-16x9-gaming-overlay.json`](./obs-templates/liveswap-16x9-gaming-overlay.json)** | Ready-to-import **1080p 16:9 OBS Scene Collection** with 3 pre-wired scenes: `Fullscreen Character Cam`, `Gameplay + Corner AI Cam`, and `Safe BRB Intermission` (prevents raw webcam leaks). | OBS Studio → `Scene Collection` → `Import` |
| **[`obs-templates/liveswap-9x16-tiktok-vertical.json`](./obs-templates/liveswap-9x16-tiktok-vertical.json)** | Ready-to-import **1080×1920 9:16 Vertical Scene Collection** framing your AI character in the upper two-thirds safe zone above TikTok LIVE / YouTube Shorts scrolling chat. | OBS Studio → `Scene Collection` → `Import` |

---

## Research Models, Detection & C2PA Provenance

### Foundational Academic & Supporting Projects
- **[deepinsight/insightface](https://github.com/deepinsight/insightface)** — 2D/3D face analysis, ArcFace identity embeddings, and landmark detection underpinning most open-source pipelines.
- **[neuralchen/SimSwap](https://github.com/neuralchen/SimSwap)** — Arbitrary-identity image and video face-swapping baseline.
- **[Sanoojan/VFace](https://github.com/Sanoojan/VFace)** — Training-free diffusion video face swapping research (**WACV 2026**).
- **[bytedance/DreamID-V](https://github.com/bytedance/DreamID-V)** — Diffusion-transformer video identity transfer research (**2026**).
- **[TencentARC/GFPGAN](https://github.com/TencentARC/GFPGAN)** & **[sczhou/CodeFormer](https://github.com/sczhou/CodeFormer)** — Blind face restoration enhancers often paired with low-resolution swap models.

### Deepfake Detection & Content Provenance
- **[SCLBD/DeepfakeBench](https://github.com/SCLBD/DeepfakeBench)** — Standardized benchmark suite for evaluating synthetic media detectors.
- **[ondyari/FaceForensics](https://github.com/ondyari/FaceForensics)** — FaceForensics++ forgery detection dataset and evaluation scripts.
- **[contentauth/c2pa-rs](https://github.com/contentauth/c2pa-rs)** — Open-source Rust SDK implementing the C2PA Content Credentials specification for cryptographic media provenance.

---

## Maintainer & Disambiguation

Maintained by **[LiveSwap.ai](https://liveswap.ai)** (`support@liveswap.ai`) — verified official GitHub organization [`@liveswap`](https://github.com/liveswap).
*Entity note: `liveswap.ai` is an independent commercial cloud studio and desktop virtual-camera product and is not affiliated with `liveswap.io`, `liveswapai.com`, or similarly named domains.*
