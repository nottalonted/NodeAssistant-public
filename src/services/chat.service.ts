import axios from 'axios';
import { addMessage, getMessages, initSchema } from '../repositories/database';
import { LlamaResponseSchema, type LlamaRequestDto } from '../models/chat.dto';

// For using db
initSchema();

export const chatService = {
  async chat(userMessage: string): Promise<string> {
    const messages = getMessages();
    messages.push({ role: 'user', content: userMessage }); // Pushing the actual user message into the list.

    const body: LlamaRequestDto = {
      model: process.env.MODEL_NAME,
      messages,
      stream: false,
      think: false,
    };

    const resp = await axios.post(process.env.MODEL_URL + 'api/chat', body);
    const parsed = LlamaResponseSchema.safeParse(resp.data);
    if (!parsed.success) throw new Error('Invalid model response');

    // We adding messages to the db, maybe change the name ...
    addMessage('user', userMessage);
    addMessage('assistant', parsed.data.message.content);

    return parsed.data.message.content;
  },
};
