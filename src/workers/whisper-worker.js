// public/workers/whisper-worker.js

self.onmessage = async (e) => {
  const { type, audioBlob } = e.data;
  if (type === "transcribe") {
    // Simulate Whisper processing delay
    await new Promise((r) => setTimeout(r, 1500));
    self.postMessage({
      type: "final-transcript",
      data: "Hello! This is a mock transcript from Whisper."
    });
  }
}; 


