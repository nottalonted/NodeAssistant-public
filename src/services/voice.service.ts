import { sttService } from './stt.service';
import { ttsService } from './tts.service';
import { chatService } from './chat.service';

export const voiceService = {
  async handleVoice(input: {
    audioBuffer: Buffer;
    mimeType: string;
    filename: string;
  }) {
    // STT model service
    const userText = await sttService.transcribe(input);
    // LLM model service
    const assistantText = await chatService.chat(userText);
    // TTS model service
    const audioWav = await ttsService.speak(assistantText);

    return { userText, assistantText, audioWav };
  },
};
