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
      <body className="min-h-full flex flex-col bg-slate-50">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="bg-white border-t border-gray-100 text-center text-sm text-gray-400 py-6 mt-12">
          © 2025 AI Rehberi — Türkçe Yapay Zeka Araçları Rehberi
        </footer>
      </body>
    </html>
  );
}
