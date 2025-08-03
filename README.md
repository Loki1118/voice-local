# 🎤 Whisper LLM TTS

An offline-first Next.js app that lets you record your voice, transcribe speech using Whisper (WASM mock), send it to OpenAI Chat Completion, and play back the response using local TTS.

---

## ⚙️ Features

- 🎙️ Mic input with live audio recording
- 🧠 Whisper (mocked in Web Worker – replaceable with real WASM)
- 🤖 OpenAI Chat Completion (streaming-ready)
- 🗣️ Local Text-to-Speech via Web Speech API
- 📦 Offline-ready via PWA (Service Worker + Manifest)

---

## 🛠️ Tech Stack

- [Next.js](https://nextjs.org/) + [TypeScript](https://www.typescriptlang.org/)
- [Whisper](https://github.com/ggerganov/whisper.cpp) (mock for now)
- [OpenAI Chat API](https://platform.openai.com/docs/)
- Web Speech API for TTS
- Service Worker for offline support

---

## 🚀 Getting Started

### 1. Clone and Install

```bash
git clone https://github.com/yourusername/whisper-llm-tts.git
cd whisper-llm-tts
npm install
```

### 2. Add your OpenAI API key

Create a `.env.local` file:

```ini
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxx
```

### 3. Run the app

```bash
npm run dev
```

Open http://localhost:3000 to use the app.
