"use client";
import { useRef } from "react";
import { motion } from "framer-motion";

function speak(text: string) {
  if (typeof window === "undefined") return;
  const synth = window.speechSynthesis;
  if (!synth) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "fr-CA";
  synth.cancel();
  synth.speak(utter);
}

export default function MiniLesson({ data }: { data: any }) {
  const quizRef = useRef<HTMLDivElement>(null);
  const { objective, steps = [], examples = [], image_captions = [], audio_script = "", check = [] } = data || {};

  return (
    <section className="card p-5 space-y-4">
      <header className="flex items-center justify-between gap-2">
        <h3 className="text-xl font-semibold">Mini-leçon</h3>
        <div className="flex items-center gap-2">
          <button className="btn btn-ghost" onClick={() => speak(audio_script)}>Lire la mini-leçon</button>
          <button className="btn btn-primary" onClick={() => quizRef.current?.scrollIntoView({ behavior: "smooth" })}>
            Besoin d’un rappel ?
          </button>
        </div>
      </header>

      <p className="text-lg">{objective}</p>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <h4 className="font-medium">Étapes</h4>
          <ol className="list-decimal list-inside space-y-1">
            {steps.map((s: string, i: number) => <li key={i}>{s}</li>)}
          </ol>

          <h4 className="font-medium mt-4">Exemples</h4>
          <ul className="list-disc list-inside space-y-1">
            {examples.map((e: any, i: number) => <li key={i}><span className="font-mono">{e.input}</span> — {e.explain}</li>)}
          </ul>
        </div>
        <div className="space-y-2">
          <h4 className="font-medium">Illustrations (légendes)</h4>
          <div className="grid grid-cols-2 gap-3">
            {image_captions.map((cap: string, i: number) => (
              <motion.div key={i} initial={{ opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }} className="card p-3 min-h-[96px] flex items-center justify-center text-center text-sm">
                {cap}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div ref={quizRef}>
        <h4 className="font-medium mt-2">Mini-quiz</h4>
        <div className="grid md:grid-cols-2 gap-3">
          {check.map((q: any, i: number) => (
            <div key={i} className="card p-3">
              <p className="font-medium">{q.q}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {q.choices?.map((c: string, j: number) => (
                  <button key={j} className="btn btn-ghost" onClick={(e)=>{ if (c === q.answer) (e.currentTarget as HTMLButtonElement).classList.add('ring-2','ring-green-500');}}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}