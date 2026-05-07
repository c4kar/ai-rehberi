import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "AI Rehberi – En İyi Yapay Zeka Araçları",
  description: "Türkçe AI araç rehberi. Görsel, yazı, kod, ses, video ve eğitim kategorilerinde en iyi yapay zeka araçlarını keşfedin.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="h-full">
      <body className="min-h-full flex flex-col" style={{ background: "#0a0a0f", color: "#e2e8f0" }}>
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-white/5 mt-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-500">AI Rehberi</span>
              <span className="text-slate-700">—</span>
              <span>Türkçe Yapay Zeka Araçları</span>
            </div>
            <span>© 2025 · Tüm hakları saklıdır</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
