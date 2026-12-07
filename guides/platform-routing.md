# Platform & Virtual Camera Routing Cheatsheet (2026)

Quick reference for connecting a real-time AI face swap, [live AI anime/3D filter](https://liveswap.ai/live-ai-filter), or [live virtual try-on](https://liveswap.ai/live-virtual-try-on) feed to video calls and live streaming apps.

For an interactive selector, open **[liveswap.ai/ai-face-swap-camera](https://liveswap.ai/ai-face-swap-camera)**.

---

## 1. Discord (Voice & Video Channels)

1. **Direct route (no OBS):** Install the [LiveSwap Desktop App](https://liveswap.ai/downloads) (Windows 11 x64 or Apple-notarized macOS 13+), open the camera panel, and click **Send test picture** (spends zero credits) or start your character.
2. Open **Discord → User Settings → Voice & Video → Video Settings** and select **`LiveSwap Camera`** (or **`OBS Virtual Camera`** if routing from the browser studio).
3. Set **Background Effects** in Discord to **None** (stacking Discord's segmentation blur over an AI character softens hair and jaw edges), and keep **Input Device** set to your physical microphone.

---

## 2. Zoom, Microsoft Teams & Google Meet

1. Before joining the call, activate **`LiveSwap Camera`** in the desktop app—or run the zero-install browser studio on [liveswap.ai](https://liveswap.ai/#studio), click **Open OBS output**, capture that window in OBS, and click **Start Virtual Camera** (ideal when corporate IT blocks desktop installers).
2. Select **`LiveSwap Camera`** or **`OBS Virtual Camera`** under:
   - **Zoom:** `Settings → Video → Camera`
   - **Microsoft Teams:** `Settings → Devices → Camera`
   - **Google Meet:** `Settings → Video → Camera`
3. **Mirroring note:** Zoom, Teams, and Meet mirror your own local self-view preview by default; other call participants automatically see normal unflipped video.

---

## 3. TikTok LIVE Studio (9:16 Vertical Canvas)

1. Import [`obs-templates/liveswap-9x16-tiktok-vertical.json`](../obs-templates/liveswap-9x16-tiktok-vertical.json) into OBS or open **TikTok LIVE Studio** directly.
2. Click **Add Source → Camera** and choose **`LiveSwap Camera`**, or click **Add Source → Window Capture** and choose the **`LiveSwap Output`** pop-up window from the browser studio.
3. Position your character's eyes in the **upper third** of the `1080×1920` canvas so TikTok's scrolling live comments at the bottom never cover your mouth.

---

## 4. Twitch, YouTube Live & Kick (OBS Studio)

1. Start generation in the [LiveSwap Streamer Studio](https://liveswap.ai/for-streamers) and click **Open OBS output** underneath the active stage. Keep that clean pop-up window **unminimized** (never paste its URL into an OBS Browser Source).
2. In OBS **Sources → +**:
   - **Windows 10/11:** Add **Window Capture** → select `LiveSwap Output`.
   - **macOS 13+:** Add **macOS Screen Capture** → set Method to **Window Capture** → select `LiveSwap Output`.
   - **Linux:** Add **Window Capture (PipeWire)** on Wayland or **Window Capture (Xcomposite)** on X11.
3. Open [`tools/lip-sync-meter.html`](../tools/lip-sync-meter.html) or record a 5-second local clap test in OBS. If your microphone arrives slightly ahead of the AI video, add a positive **Sync Offset (ms)** to your mic in OBS **Advanced Audio Properties**.

---

## 5. Apple Silicon Mac (M1 / M2 / M3 / M4 — No NVIDIA GPU)

- **Why cloud GPUs matter on Mac:** Most downloadable local face swappers depend on Windows DirectX 12 or NVIDIA CUDA (6–8 GB+ RTX VRAM). Executing `X-Max 2.1` and `Lucy 2.6 HD` on cloud GPUs keeps MacBook Air and MacBook Pro cool and silent.
- **Zero-install browser studio:** Works immediately in Safari or Chrome on both Intel and Apple silicon Macs.
- **System-wide virtual camera:** Install the Apple-notarized DMG from [liveswap.ai/downloads](https://liveswap.ai/downloads) (macOS 13+ on M1–M4), drag LiveSwap to **Applications**, and approve **System Settings → General → Login Items & Extensions → Camera Extensions** on first launch.
