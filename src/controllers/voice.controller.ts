import { Request, Response } from 'express';
import { voiceService } from '../services/voice.service';

export async function voiceController(req: Request, res: Response) {
  if (!req.file) {
    return res.status(400).json({ error: 'Missing audio file' });
  }

  // TODO : Not the best way to do it
  const { audioBuffer, mimeType, filename } = {
    audioBuffer: req.file.buffer,
    mimeType: req.file.mimetype || 'audio/wav',
    filename: req.file.originalname || 'audio.wav',
  };

  const result = await voiceService.handleVoice({
    audioBuffer,
    mimeType,
    filename,
  });

  res.setHeader('Content-Type', 'audio/wav');
  res.setHeader('X-User-Text', encodeURIComponent(result.userText));
  res.setHeader('X-Assistant-Text', encodeURIComponent(result.assistantText));
  return res.status(200).send(result.audioWav);
}
