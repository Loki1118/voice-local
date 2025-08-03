import { useEffect, useRef, useState } from "react";

export default function MicInput({ onFinalTranscript }: { onFinalTranscript: (text: string) => void }) {
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const whisperWorkerRef = useRef<Worker | null>(null);

  useEffect(() => {
    // Load whisper worker
    whisperWorkerRef.current = new Worker(new URL("../workers/whisper-worker.js", import.meta.url), { type: "module" });
    whisperWorkerRef.current.onmessage = (e) => {
      const { type, data } = e.data;
      if (type === "final-transcript") {
        onFinalTranscript(data); // Pass transcript up
      }
    };
  }, []);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    mediaRecorderRef.current = recorder;
    audioChunksRef.current = [];

    recorder.ondataavailable = (e) => {
      audioChunksRef.current.push(e.data);
    };

    recorder.onstop = () => {
      const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
      whisperWorkerRef.current?.postMessage({ type: "transcribe", audioBlob });
    };

    recorder.start();
    setIsRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-4">
      <button
        onClick={isRecording ? stopRecording : startRecording}
        className={`px-6 py-3 rounded-full text-white ${isRecording ? "bg-red-500" : "bg-green-500"}`}
      >
        {isRecording ? "Stop Recording" : "Start Recording"}
      </button>
    </div>
  );
} 