import axios from 'axios';
import FormData from 'form-data';

// We calling our python service running STT model //
export const sttService = {
  async transcribe({
    audioBuffer,
    mimeType,
    filename,
  }: {
    audioBuffer: Buffer;
    mimeType: string;
    filename: string;
  }) {
    const sttUrl = process.env.STT_URL ?? 'http://127.0.0.1:8000/stt'; // because npm run start:all should open 8000
    const form = new FormData();
    form.append('file', audioBuffer, { filename, contentType: mimeType });

    const resp = await axios.post(sttUrl, form, {
      headers: form.getHeaders(),
      timeout: 120_000,
    });
    const text = String(resp.data?.text ?? '').trim();
    if (!text) throw new Error('Empty transcription');
    return text;
  },
};
