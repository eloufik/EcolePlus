import { NextRequest, NextResponse } from "next/server";
import { LessonCapsuleIn } from "@/lib/zod";
import { generateLesson } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = LessonCapsuleIn.parse(body);
    const data = await generateLesson(parsed);
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Erreur" }, { status: 400 });
  }
}