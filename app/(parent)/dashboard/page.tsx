"use client";
import { useMemo } from "react";
import ParentReport from "@/components/ParentReport";

export default function ParentDashboard() {
  const sample = useMemo(()=> ({
    enfant: "Maya",
    progression: [
      { semaine: "S-4", maitrise: 62 },
      { semaine: "S-3", maitrise: 68 },
      { semaine: "S-2", maitrise: 74 },
      { semaine: "S-1", maitrise: 81 },
    ],
    erreursTop: [
      { key: "fractions_equivalentes", count: 3 },
      { key: "ponctuation", count: 2 },
    ]
  }), []);

  return (
    <section className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="card p-4">
        <h2 className="text-2xl font-semibold">Espace Parent/Tuteur</h2>
        <p className="text-gray-700">Suivi multi-enfants, recommandations, export PDF/CSV.</p>
      </div>
      <ParentReport data={sample} />
    </section>
  );
}