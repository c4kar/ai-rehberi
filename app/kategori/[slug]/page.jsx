import { notFound } from "next/navigation";
import Link from "next/link";
import toolsData from "@/data/tools.json";
import AracKarti from "@/components/AracKarti";

export function generateStaticParams() {
  return toolsData.kategoriler.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const kat = toolsData.kategoriler.find((k) => k.slug === slug);
  if (!kat) return {};
  return {
    title: `${kat.isim} AI Araçları — AI Rehberi`,
    description: kat.aciklama,
  };
}

const temaBg = {
  gorsel: "from-pink-600/20 to-transparent",
  yazi:   "from-violet-600/20 to-transparent",
  kod:    "from-blue-600/20 to-transparent",
  egitim: "from-amber-600/20 to-transparent",
  ses:    "from-emerald-600/20 to-transparent",
  video:  "from-red-600/20 to-transparent",
};

export default async function KategoriSayfasi({ params }) {
  const { slug } = await params;
  const kat = toolsData.kategoriler.find((k) => k.slug === slug);
  if (!kat) notFound();

  const araclar = toolsData.araclar.filter((a) => a.kategori === slug);
  const digerler = toolsData.kategoriler.filter((k) => k.slug !== slug);
  const gradient = temaBg[slug] || "from-violet-600/20 to-transparent";

  return (
    <div className="min-h-screen">
      {/* Hero banner */}
      <div className={`relative overflow-hidden border-b border-white/5`} style={{ background: "rgba(10,10,15,1)" }}>
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} pointer-events-none`} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,80,255,0.1),transparent)] pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 font-medium mb-8 transition-colors group"
          >
            <svg className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Ana Sayfa
          </Link>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/8 border border-white/12 flex items-center justify-center text-4xl shadow-2xl">
              {kat.ikon}
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-1">{kat.isim} Araçları</h1>
              <p className="text-slate-400">{kat.aciklama}</p>
            </div>
          </div>

          {/* Meta bilgi */}
          <div className="flex flex-wrap gap-3 mt-6">
            <span className="px-3 py-1 rounded-full bg-white/6 border border-white/10 text-xs text-slate-300 font-medium">
              {araclar.length} araç listelendi
            </span>
            <span className="px-3 py-1 rounded-full bg-white/6 border border-white/10 text-xs text-slate-300 font-medium">
              {araclar.filter(a => a.ucret !== "ucretli").length} ücretsiz/freemium
            </span>
            <span className="px-3 py-1 rounded-full bg-white/6 border border-white/10 text-xs text-slate-300 font-medium">
              {araclar.filter(a => a.turkceArayuz).length} Türkçe arayüz
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {araclar.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-5xl mb-4">🔭</p>
            <p className="text-lg text-slate-400">Bu kategoride henüz araç eklenmemiş.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {araclar.map((arac) => (
              <AracKarti key={arac.id} arac={arac} />
            ))}
          </div>
        )}

        {/* Diğer kategoriler */}
        <div className="mt-16 pt-10 border-t border-white/6">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Diğer Kategoriler</p>
          <div className="flex flex-wrap gap-2">
            {digerler.map((k) => (
              <Link
                key={k.slug}
                href={`/kategori/${k.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/8 hover:border-white/18 bg-white/3 hover:bg-white/6 text-slate-400 hover:text-white text-sm font-medium transition-all"
              >
                <span>{k.ikon}</span>
                {k.isim}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
