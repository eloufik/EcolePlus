"use client";
import { useState } from "react";
import HintPanel from "./HintPanel";

type Item = {
  id: string;
  type: "qcm" | "entree_libre" | "glisser_deposer" | "dictee_audio" | "lecture_haute";
  skill: string;
  prompt: string;
  options?: string[];
  answer: string | string[];
  rationale?: string;
  hint?: string;
  rubric?: string;
};

export default function ExerciseItem({ item }: { item: Item }) {
  const [userAnswer, setUserAnswer] = useState<string | string[]>("");
  const [checked, setChecked] = useState<null | boolean>(null);

  function check() {
    let ok = false;
    if (Array.isArray(item.answer)) {
      const a = Array.isArray(userAnswer) ? userAnswer : [userAnswer].filter(Boolean);
      ok = a.sort().join("|") === item.answer.sort().join("|");
    } else {
      ok = (userAnswer as string).toString().trim().toLowerCase() === item.answer.toString().trim().toLowerCase();
    }
    setChecked(ok);
  }

  return (
    <div className="card p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold">{item.skill}</h4>
        {checked !== null && (
          <span className={checked ? "text-green-600" : "text-red-600"}>
            {checked ? "Bravo !" : "Essaie encore"}
          </span>
        )}
      </div>
      <p>{item.prompt}</p>

      {item.type === "qcm" && (
        <div className="flex flex-wrap gap-2">
          {item.options?.map((opt, idx) => (
            <button key={idx} className="btn btn-ghost" onClick={()=>setUserAnswer(opt)}>{opt}</button>
          ))}
        </div>
      )}

      {item.type === "entree_libre" && (
        <input
          className="border rounded-xl p-2 w-full"
          placeholder="Ta réponse..."
          onChange={(e)=>setUserAnswer(e.target.value)}
        />
      )}

      {item.type === "dictee_audio" && (
        <div className="space-y-2">
          <button className="btn btn-ghost" onClick={()=>{
            if (typeof window !== "undefined") {
              const u = new SpeechSynthesisUtterance(item.prompt);
              u.lang = "fr-CA";
              window.speechSynthesis.cancel();
              window.speechSynthesis.speak(u);
            }
          }}>Écouter la dictée</button>
          <input className="border rounded-xl p-2 w-full" placeholder="Écris ce que tu entends…" onChange={(e)=>setUserAnswer(e.target.value)} />
        </div>
      )}

      {item.type === "glisser_deposer" && (
        <p className="text-sm text-gray-600">Prototype simple : sélectionne l'ordre correct en tapant la réponse (ex.: A,B,C).</p>
      )}

      {item.type === "lecture_haute" && (
        <p className="text-sm text-gray-600">Lis ce texte à voix haute. (Enregistrement optionnel à ajouter ultérieurement.)</p>
      )}

      <div className="flex gap-2">
        <button className="btn btn-primary" onClick={check}>Vérifier</button>
        <button className="btn btn-ghost" onClick={()=>{ setUserAnswer(""); setChecked(null); }}>Réinitialiser</button>
      </div>

      <HintPanel hint={item.hint} explanation={item.rationale} />
    </div>
  );
}