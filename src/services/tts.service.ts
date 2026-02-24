import axios from 'axios';

function removeAccents(text: string): string {
  // NFD split letters with accent into 2 different characters
  // then we remove accents with replace
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// We calling our python service running TTS model //
export const ttsService = {
  async speak(text: string) {
    const ttsUrl = process.env.TTS_URL ?? 'http://127.0.0.1:8001/tts';

    const cleanText = removeAccents(text); // Because the TTS model bug on letters with accent ...

    const resp = await axios.post(
      ttsUrl,
      { text: cleanText },
      { responseType: 'arraybuffer', timeout: 180_000 },
    );

    return Buffer.from(resp.data);
  },
};
