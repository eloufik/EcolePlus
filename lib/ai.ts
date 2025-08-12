import OpenAI from "openai";
import { z } from "zod";
import { LessonCapsuleIn, LessonCapsuleOut, ExerciseGenIn, ExerciseGenOut } from "./zod";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateLesson(input: z.infer<typeof LessonCapsuleIn>) {
  const prompt = `Tu es un didacticien PFEQ. Produit une capsule JSON STRICTEMENT conforme au schéma 'LessonCapsuleOut' pour: ${JSON.stringify(input)}. 
  Les images: pseudo-légendes (schémas, tableaux, scènes scolaires), pas de visages réalistes. Audio_script: 30–60s, fr-CA.`;

  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
    input: prompt,
    response_format: { type: "json_object" }
  });

  const raw = typeof response.output_text === "string" ? response.output_text : JSON.stringify(response);
  let parsed: unknown;
  try { parsed = JSON.parse(raw); }
  catch { throw new Error("Réponse IA non JSON."); }

  const validated = LessonCapsuleOut.safeParse(parsed);
  if (!validated.success) throw new Error("JSON invalide selon LessonCapsuleOut: " + validated.error.message);
  return validated.data;
}

export async function generateExercises(input: z.infer<typeof ExerciseGenIn>) {
  const prompt = `Tu es un créateur d'exercices fr-CA pour élèves du primaire au Québec. Produit un JSON strict 'ExerciseGenOut' avec ${input.count} items variés (qcm, entree_libre, glisser_deposer, dictee_audio, lecture_haute).
  Contexte Québec quand c'est pertinent (noms de rues, saisons, neige, etc.). Explications bienveillantes, indices optionnels.`;

  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
    input: prompt,
    response_format: { type: "json_object" }
  });

  const raw = typeof response.output_text === "string" ? response.output_text : JSON.stringify(response);
  let parsed: unknown;
  try { parsed = JSON.parse(raw); }
  catch { throw new Error("Réponse IA non JSON."); }

  const validated = ExerciseGenOut.safeParse(parsed);
  if (!validated.success) throw new Error("JSON invalide selon ExerciseGenOut: " + validated.error.message);
  return validated.data;
}