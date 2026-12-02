export function stripStress(text: string): string {
  return text.replace(/\u0301/g, "");
}

export function pickRussianVoice(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | undefined {
  return (
    voices.find((v) => v.lang.toLowerCase() === "ru-ru") ??
    voices.find((v) => v.lang.toLowerCase().startsWith("ru"))
  );
}
