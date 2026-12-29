const detectLang = (text: string) =>
  /[а-яіїєґ]/i.test(text) ? "uk-UA" : "en-US";

export function speak(text: string) {
  const utterance = new SpeechSynthesisUtterance(text); // что сказать
  utterance.lang = detectLang(text);
  utterance.rate = 0.9;

  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}
