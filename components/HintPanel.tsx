"use client";
import { motion } from "framer-motion";

export default function HintPanel({ hint, solution, explanation }: { hint?: string; solution?: string; explanation?: string }) {
  if (!hint && !solution && !explanation) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-4 bg-[color:var(--color-accent-0)]/10"
    >
      {hint && <p><strong>Indice :</strong> {hint}</p>}
      {solution && <p className="mt-2"><strong>Solution :</strong> {solution}</p>}
      {explanation && <p className="mt-2 text-sm text-gray-700">{explanation}</p>}
    </motion.div>
  );
}