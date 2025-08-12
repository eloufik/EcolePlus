import "./../styles/globals.css";
import { Inter } from "next/font/google";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "École+ Québec",
  description: "Apprendre (1re→6e) — maths, lecture, écriture — avec mini-leçons illustrées. fr-CA",
  manifest: "/manifest.json",
  themeColor: "#C1121F",
  appleWebApp: true
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CA" suppressHydrationWarning>
      <body className={inter.className}>
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
            <Image src="/logo.svg" alt="École+ Québec" width={120} height={36} priority />
            <div className="ml-auto flex items-center gap-2">
              <a className="btn btn-ghost" href="/">Accueil</a>
              <a className="btn btn-ghost" href="/(eleve)/dashboard">Espace Élève</a>
              <a className="btn btn-ghost" href="/(parent)/dashboard">Espace Parent</a>
            </div>
          </div>
        </header>
        <main className="min-h-[calc(100dvh-56px)]">{children}</main>
        <footer className="border-t">
          <div className="max-w-5xl mx-auto px-4 py-6 text-sm text-gray-600">
            © {new Date().getFullYear()} École+ Québec · fr-CA · PWA · Supabase · Zoho One
          </div>
        </footer>
      </body>
    </html>
  );
}