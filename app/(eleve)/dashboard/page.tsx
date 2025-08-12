"use client";
import { useState } from "react";
import MiniLesson from "@/components/MiniLesson";
import ExerciseItem from "@/components/ExerciseItem";

export default function EleveDashboard() {
  const [grade, setGrade] = useState<number>(3);
  const [skill, setSkill] = useState<string>("fractions_equivalentes");
  const [lesson, setLesson] = useState<any | null>(null);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadLesson() {
    setLoading(true);
    const res = await fetch("/api/ai/lesson", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grade, skill, theme: "science_et_techno", need_images: 2, need_audio_script: true })
    });
    const json = await res.json();
    setLesson(json);
    setLoading(false);
  }

  async function loadExercises() {
    setLoading(true);
    const res = await fetch("/api/ai/exercise", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grade, skills: [skill], count: 6, difficulty: "progressive", contexts_quebec: true })
    });
    const json = await res.json();
    setItems(json.items || []);
    setLoading(false);
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="card p-4">
        <h2 className="text-2xl font-semibold mb-2">Espace Élève</h2>
        <div className="flex flex-wrap items-end gap-3">
          <label className="block">
            <span className="text-sm">Niveau</span>
            <select className="border rounded-xl p-2 min-w-[120px]" value={grade} onChange={(e)=>setGrade(parseInt(e.target.value))}>
              {[1,2,3,4,5,6].map(n=> <option key={n} value={n}>{n}e</option>)}
            </select>
          </label>
          <label className="block">
            <span className="text-sm">Compétence</span>
            <select className="border rounded-xl p-2 min-w-[220px]" value={skill} onChange={(e)=>setSkill(e.target.value)}>
              <option value="fractions_equivalentes">Fractions équivalentes</option>
              <option value="additions_avec_report">Additions avec report</option>
              <option value="lecture_comprehension">Compréhension de lecture</option>
              <option value="ecriture_ponctuation">Ponctuation en écriture</option>
            </select>
          </label>
          <button className="btn btn-primary" onClick={loadLesson} disabled={loading}>Mini-leçon</button>
          <button className="btn btn-ghost" onClick={loadExercises} disabled={loading}>Exercices</button>
        </div>
      </div>

      {lesson && <MiniLesson data={lesson} />}

      {items.length > 0 && (
        <div className="space-y-4">
          {items.map((it)=> <ExerciseItem key={it.id} item={it} />)}
        </div>
      )}
    </section>
  );
}