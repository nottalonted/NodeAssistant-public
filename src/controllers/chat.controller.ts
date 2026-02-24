import { Request, Response } from 'express';
import { ChatRequestSchema } from '../models/chat.dto';
import z from 'zod';
import { chatService } from '../services/chat.service';

export async function chatController(req: Request, res: Response) {
  const parsed = ChatRequestSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ error: z.treeifyError(parsed.error) });

  const reply = await chatService.chat(parsed.data.message);

  return res.json({ message: reply });
}
