import { notFound } from "next/navigation";
import Link from "next/link";
import toolsData from "@/data/tools.json";
import Filtre from "@/components/Filtre";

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
  gorsel: { glow: "from-pink-600/15",   accent: "text-pink-400",    border: "border-pink-500/20",    bg: "bg-pink-500/10"    },
  yazi:   { glow: "from-violet-600/15", accent: "text-violet-400",  border: "border-violet-500/20",  bg: "bg-violet-500/10"  },
  kod:    { glow: "from-blue-600/15",   accent: "text-blue-400",    border: "border-blue-500/20",    bg: "bg-blue-500/10"    },
  egitim: { glow: "from-amber-600/15",  accent: "text-amber-400",   border: "border-amber-500/20",   bg: "bg-amber-500/10"   },
  ses:    { glow: "from-emerald-600/15",accent: "text-emerald-400", border: "border-emerald-500/20", bg: "bg-emerald-500/10" },
  video:  { glow: "from-red-600/15",    accent: "text-red-400",     border: "border-red-500/20",     bg: "bg-red-500/10"     },
};

export default async function KategoriSayfasi({ params }) {
  const { slug } = await params;
  const kat = toolsData.kategoriler.find((k) => k.slug === slug);
  if (!kat) notFound();

  const araclar = toolsData.araclar.filter((a) => a.kategori === slug);
  const digerler = toolsData.kategoriler.filter((k) => k.slug !== slug);
  const tema = temaBg[slug] || temaBg.yazi;

  const ucretsizler = araclar.filter((a) => a.ucret !== "ucretli");
  const turkceOlanlar = araclar.filter((a) => a.turkceArayuz);
  const populerler = araclar.filter((a) => a.etiket === "popüler");

  return (
    <div className="min-h-screen">
      {/* Banner */}
      <div className="relative overflow-hidden border-b border-white/5">
        <div className={`absolute inset-0 bg-gradient-to-br ${tema.glow} to-transparent pointer-events-none`} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-300 font-medium mb-8 transition-colors group"
          >
            <svg className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Ana Sayfa
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/8 border border-white/12 flex items-center justify-center text-4xl shadow-xl shrink-0">
              {kat.ikon}
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-1">{kat.isim} Araçları</h1>
              <p className="text-slate-400">{kat.aciklama}</p>
            </div>
          </div>

          {/* Stat chip'leri */}
          <div className="flex flex-wrap gap-2.5 mt-6">
            {[
              { label: "toplam araç",        sayi: araclar.length      },
              { label: "ücretsiz/freemium",  sayi: ucretsizler.length  },
              { label: "Türkçe arayüz",      sayi: turkceOlanlar.length },
              { label: "popüler",            sayi: populerler.length   },
            ].map(({ label, sayi }) => (
              <span key={label} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs text-slate-300 font-medium ${tema.border} ${tema.bg}`}>
                <span className={`font-bold ${tema.accent}`}>{sayi}</span>
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {araclar.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803 7.5 7.5 0 0016.803 15.803z" />
              </svg>
            </div>
            <p className="text-lg text-slate-400">Bu kategoride henüz araç eklenmemiş.</p>
          </div>
        ) : (
          <Filtre araclar={araclar} />
        )}

        {/* Diğer kategoriler */}
        <div className="mt-16 pt-10 border-t border-white/6">
          <p className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-4">Diğer Kategoriler</p>
          <div className="flex flex-wrap gap-2">
            {digerler.map((k) => {
              const t = temaBg[k.slug] || temaBg.yazi;
              return (
                <Link
                  key={k.slug}
                  href={`/kategori/${k.slug}`}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border ${t.border} ${t.bg} text-slate-400 hover:text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5`}
                >
                  {k.isim}
                  <span className={`text-xs font-bold ${t.accent}`}>
                    {toolsData.araclar.filter((a) => a.kategori === k.slug).length}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
