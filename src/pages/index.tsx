import Head from "next/head";
import MicInput from "@/components/MicInput";
import { useState } from "react";
import { speak } from "@/utils/tts";

export default function Home() {
  const [transcript, setTranscript] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleTranscript(text: string) {
    setTranscript(text);
    setLoading(true);
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });

    const data = await res.json();
    setReply(data.reply);
    speak(data.reply);
    setLoading(false);
  }

  return (
    <>
      <Head>
        <title>Whisper LLM TTS</title>
      </Head>
      <main className="flex flex-col items-center justify-center min-h-screen p-8">
        <h1 className="text-2xl font-bold mb-4">🎤 Whisper + LLM + TTS</h1>
        <MicInput onFinalTranscript={handleTranscript} />

        {transcript && (
          <p className="mt-6 p-4 rounded bg-gray-100 text-gray-800">
            <strong>User:</strong> {transcript}
          </p>
        )}

        {loading && <p className="text-blue-600 mt-4">Generating reply...</p>}

        {reply && (
          <p className="mt-4 p-4 rounded bg-green-100 text-gray-900">
            <strong>Assistant:</strong> {reply}
          </p>
        )}
      </main>
    </>
  );
}
