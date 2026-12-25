export function speak(text: string) {
  const utterance = new SpeechSynthesisUtterance(text); // что сказать
  utterance.lang = "en-US";
  utterance.rate = 0.9;

  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}
