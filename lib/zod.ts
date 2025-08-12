import { z } from "zod";

export const LessonCapsuleIn = z.object({
  grade: z.number().int().min(1).max(6),
  skill: z.string(),
  theme: z.string().optional(),
  need_images: z.number().int().min(0).max(3).default(2),
  need_audio_script: z.boolean().default(true)
});

export const LessonCapsuleOut = z.object({
  objective: z.string().min(10),
  steps: z.array(z.string()).min(3).max(6),
  examples: z.array(z.object({ input: z.string(), explain: z.string() })).min(1),
  image_captions: z.array(z.string()).min(1).max(3),
  audio_script: z.string().min(30),
  check: z.array(z.object({ q: z.string(), choices: z.array(z.string()).min(2), answer: z.string() })).min(2).max(3)
});

export const ExerciseGenIn = z.object({
  grade: z.number().int().min(1).max(6),
  skills: z.array(z.string()).min(1),
  count: z.number().int().min(1).max(20).default(10),
  difficulty: z.enum(["facile","moyenne","difficile","progressive"]).default("progressive"),
  contexts_quebec: z.boolean().default(true)
});

export const ExerciseItem = z.object({
  id: z.string(),
  type: z.enum(["qcm","entree_libre","glisser_deposer","dictee_audio","lecture_haute"]),
  skill: z.string(),
  prompt: z.string(),
  options: z.array(z.string()).optional(),
  answer: z.union([z.string(), z.array(z.string())]),
  rationale: z.string().optional(),
  hint: z.string().optional(),
  rubric: z.string().optional()
});

export const ExerciseGenOut = z.object({
  items: z.array(ExerciseItem).min(1),
  grading: z.enum(["auto","semi_auto"]).default("auto")
});