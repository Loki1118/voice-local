export function speak(text: string) {
  if (!window.speechSynthesis) {
    console.warn("TTS not supported");
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.pitch = 1;
  utterance.rate = 1;
  utterance.volume = 1;

  speechSynthesis.speak(utterance);
} 