const detectLang = (text: string) =>
  /[а-яіїєґ]/i.test(text) ? "uk-UA" : "en-US";

const pickVoice = (lang: string) => {
  const voices = speechSynthesis
    .getVoices()
    .filter((voice) => voice.lang.replace("_", "-") === lang);

  return (
    voices.find(({ name }) => /natural|google/i.test(name)) ?? voices[0] ?? null
  );
};

export function speak(text: string) {
  const lang = detectLang(text);
  const utterance = new SpeechSynthesisUtterance(text); // что сказать
  utterance.lang = lang;
  utterance.voice = pickVoice(lang);
  utterance.rate = 0.9;

  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}
