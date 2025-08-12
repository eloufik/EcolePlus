import Image from "next/image";

export default function Home() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold">
            École+ Québec: apprendre en s'amusant — mini-leçons illustrées, exercices infinis.
          </h1>
          <p className="text-lg text-gray-700">
            Mathématiques, lecture, écriture pour le primaire (1re→6e) · Capsules transversales (univers_social, science_techno, citoyennete).
          </p>
          <div className="flex gap-3">
            <a className="btn btn-primary" href="/(eleve)/dashboard">Commencer (Élève)</a>
            <a className="btn btn-ghost" href="/(parent)/dashboard">Espace Parent</a>
          </div>
        </div>
        <div className="card p-6">
          <Image src="/logo.svg" alt="Logo" width={300} height={100} className="mx-auto" />
          <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <li className="card p-3">• PWA hors-ligne</li>
            <li className="card p-3">• TTS fr-CA</li>
            <li className="card p-3">• Feedback immédiat</li>
            <li className="card p-3">• Rapports parents</li>
          </ul>
        </div>
      </div>
    </section>
  );
}