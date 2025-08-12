import { NextRequest, NextResponse } from "next/server";
import { ExerciseGenIn } from "@/lib/zod";
import { generateExercises } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = ExerciseGenIn.parse(body);
    const data = await generateExercises(parsed);
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Erreur" }, { status: 400 });
  }
}