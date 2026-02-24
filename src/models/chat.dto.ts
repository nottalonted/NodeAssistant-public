import { z } from 'zod';

/* =========================
   Base primitives
========================= */

export const RoleSchema = z.enum(['system', 'user', 'assistant', 'tool']);
export type Role = z.infer<typeof RoleSchema>;

export const LlamaMessageSchema = z.object({
  role: RoleSchema,
  content: z.string(),
});
export type LlamaMessageDto = z.infer<typeof LlamaMessageSchema>;

export const LlamaOptionsSchema = z.object({
  numPredict: z.number().int().positive().optional(),
  temperature: z.number().min(0).max(2).optional(),
});
export type LlamaOptionsDto = z.infer<typeof LlamaOptionsSchema>;

/* =========================
   Client → API
========================= */

export const ChatRequestSchema = z.object({
  message: z.string().min(1),
});
export type ChatRequestDto = z.infer<typeof ChatRequestSchema>;

export const ChatResponseSchema = z.object({
  message: z.string(),
});
export type ChatResponseDto = z.infer<typeof ChatResponseSchema>;

/* =========================
   API → Llama
========================= */

export const LlamaRequestSchema = z.object({
  model: z.string(),
  messages: z.array(LlamaMessageSchema),
  stream: z.boolean().optional(),
  options: LlamaOptionsSchema.optional(),
  think: z.boolean().optional(),
});
export type LlamaRequestDto = z.infer<typeof LlamaRequestSchema>;

export const LlamaResponseSchema = z.object({
  model: z.string(),
  created_at: z.string(),
  message: LlamaMessageSchema,
  done: z.boolean(),
  done_reason: z.string().optional(),
  total_duration: z.number().optional(),
  load_duration: z.number().optional(),
  prompt_eval_count: z.number().optional(),
  prompt_eval_duration: z.number().optional(),
  eval_count: z.number().optional(),
  eval_duration: z.number().optional(),
});

export type LlamaResponseDto = z.infer<typeof LlamaResponseSchema>;
