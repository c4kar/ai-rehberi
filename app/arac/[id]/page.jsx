import { notFound } from "next/navigation";
import Link from "next/link";
import toolsData from "@/data/tools.json";

const kategoriGradient = {
  gorsel: "from-pink-500 to-rose-600",
  yazi:   "from-violet-500 to-purple-600",
  kod:    "from-blue-500 to-cyan-600",
  egitim: "from-amber-500 to-orange-600",
  ses:    "from-emerald-500 to-green-600",
  video:  "from-red-500 to-rose-600",
};

function initials(isim) {
  const parts = isim.trim().split(/[\s\-_.]+/);
  return parts.length >= 2
    ? (parts[0][0] + parts[1][0]).toUpperCase()
    : isim.slice(0, 2).toUpperCase();
}

export function generateStaticParams() {
  return toolsData.araclar.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const arac = toolsData.araclar.find((a) => a.id === id);
  if (!arac) return {};
  const kat = toolsData.kategoriler.find((k) => k.slug === arac.kategori);
  return {
    title: `${arac.isim} Nedir? Türkçe Rehber, Fiyat ve Alternatifler — AI Rehberi`,
    description: `${arac.isim} nedir, nasıl kullanılır? ${arac.fiyatDetay ?? ""} ${arac.turkceArayuz ? "Türkçe arayüz desteği mevcut." : ""} Ücretsiz alternatifler ve karşılaştırma.`,
    openGraph: {
      title: `${arac.isim} — ${kat?.isim ?? ""} AI Aracı`,
      description: arac.aciklama,
    },
  };
}

const kategoriTema = {
  gorsel: { accent: "text-pink-400",    border: "border-pink-500/25",    bg: "bg-pink-500/10"    },
  yazi:   { accent: "text-violet-400",  border: "border-violet-500/25",  bg: "bg-violet-500/10"  },
  kod:    { accent: "text-blue-400",    border: "border-blue-500/25",    bg: "bg-blue-500/10"    },
  egitim: { accent: "text-amber-400",   border: "border-amber-500/25",   bg: "bg-amber-500/10"   },
  ses:    { accent: "text-emerald-400", border: "border-emerald-500/25", bg: "bg-emerald-500/10" },
  video:  { accent: "text-red-400",     border: "border-red-500/25",     bg: "bg-red-500/10"     },
};

const etiketConfig = {
  "popüler":  { cls: "bg-violet-500/20 text-violet-300 border-violet-500/30", dot: "bg-violet-400"  },
  "yeni":     { cls: "bg-blue-500/20 text-blue-300 border-blue-500/30",       dot: "bg-blue-400"    },
  "önerilen": { cls: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30", dot: "bg-emerald-400" },
};

export default async function AracDetay({ params }) {
  const { id } = await params;
  const arac = toolsData.araclar.find((a) => a.id === id);
  if (!arac) notFound();

  const kat = toolsData.kategoriler.find((k) => k.slug === arac.kategori);
  const tema = kategoriTema[arac.kategori] || kategoriTema.yazi;
  const alternatifAraclar = (arac.alternatifler ?? [])
    .map((altId) => toolsData.araclar.find((a) => a.id === altId))
    .filter(Boolean);

  const hedefUrl = arac.affiliateUrl ?? arac.url;

  return (
    <div className="min-h-screen">
      {/* Üst breadcrumb + banner */}
      <div className="relative border-b border-white/5 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${tema.bg.replace("bg-", "from-").replace("/10", "/8")} to-transparent pointer-events-none`} />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-slate-600 mb-8">
            <Link href="/" className="hover:text-slate-400 transition-colors">Ana Sayfa</Link>
            <span>/</span>
            <Link href={`/kategori/${arac.kategori}`} className="hover:text-slate-400 transition-colors capitalize">{kat?.isim}</Link>
            <span>/</span>
            <span className="text-slate-400">{arac.isim}</span>
          </nav>

          {/* Başlık */}
          <div className="flex flex-col sm:flex-row sm:items-start gap-5">
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${kategoriGradient[arac.kategori] ?? "from-slate-500 to-slate-700"} flex items-center justify-center shadow-xl shrink-0`}>
              <span className="text-white text-2xl font-extrabold tracking-wide">{initials(arac.isim)}</span>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{arac.isim}</h1>
                {arac.etiket && (
                  <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full border ${etiketConfig[arac.etiket]?.cls}`}>
                    <span className={`w-1 h-1 rounded-full ${etiketConfig[arac.etiket]?.dot}`} />
                    {arac.etiket}
                  </span>
                )}
              </div>
              <p className="text-slate-400 text-base leading-relaxed mb-4">{arac.aciklama}</p>

              {/* Hızlı meta chips */}
              <div className="flex flex-wrap gap-2">
                <Chip
                  dot={{ ucretsiz: "bg-emerald-400", freemium: "bg-amber-400", ucretli: "bg-rose-400" }[arac.ucret]}
                  label={{ ucretsiz: "Ücretsiz", freemium: "Freemium", ucretli: "Ücretli" }[arac.ucret]}
                  color={{ ucretsiz: "text-emerald-400", freemium: "text-amber-400", ucretli: "text-rose-400" }[arac.ucret]} />
                <Chip
                  dot={arac.turkceArayuz ? "bg-blue-400" : "bg-slate-600"}
                  label={arac.turkceArayuz ? "Türkçe Arayüz Var" : "Türkçe Arayüz Yok"}
                  color={arac.turkceArayuz ? "text-blue-400" : "text-slate-500"} />
                {kat && <Chip dot={`${tema.accent.replace("text-", "bg-")}`} label={kat.isim} color={tema.accent} />}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sol: Ana içerik */}
          <div className="lg:col-span-2 space-y-8">
            {/* Uzun açıklama */}
            {arac.aciklamaUzun && (
              <section>
                <h2 className="text-xl font-bold text-white mb-4">{arac.isim} Nedir?</h2>
                <div className="space-y-4">
                  {arac.aciklamaUzun.map((paragraf, i) => (
                    <p key={i} className="text-slate-300 leading-relaxed text-[15px]">{paragraf}</p>
                  ))}
                </div>
              </section>
            )}

            {/* Özellikler */}
            {arac.ozellikler && (
              <section>
                <h2 className="text-xl font-bold text-white mb-4">Temel Özellikler</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {arac.ozellikler.map((ozellik) => (
                    <div key={ozellik} className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/3 border border-white/8">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${tema.accent.replace("text-", "bg-")}`} />
                      <span className="text-slate-300 text-sm">{ozellik}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Fiyat */}
            {arac.fiyatDetay && (
              <section>
                <h2 className="text-xl font-bold text-white mb-4">Fiyatlandırma</h2>
                <div className={`p-5 rounded-2xl border ${tema.border} ${tema.bg}`}>
                  <p className="text-slate-200 text-sm leading-relaxed">{arac.fiyatDetay}</p>
                </div>
              </section>
            )}

            {/* Alternatifler */}
            {alternatifAraclar.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-white mb-4">{arac.isim} Alternatifleri</h2>
                <div className="space-y-2.5">
                  {alternatifAraclar.map((alt) => (
                    <Link key={alt.id} href={`/arac/${alt.id}`}
                      className="flex items-center gap-4 p-4 rounded-xl border border-white/8 hover:border-white/16 bg-white/3 hover:bg-white/5 transition-all group">
                      <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${kategoriGradient[alt.kategori] ?? "from-slate-500 to-slate-700"} flex items-center justify-center shrink-0 shadow-sm`}>
                        <span className="text-white text-[10px] font-extrabold">{initials(alt.isim)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white text-sm">{alt.isim}</p>
                        <p className="text-xs text-slate-500 truncate">{alt.aciklama}</p>
                      </div>
                      <span className="text-slate-600 group-hover:text-violet-400 text-xs font-bold transition-colors shrink-0">İncele →</span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sağ: Sticky CTA */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/4 p-5">
                <div className={`w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${kategoriGradient[arac.kategori] ?? "from-slate-500 to-slate-700"} flex items-center justify-center shadow-lg`}>
                  <span className="text-white text-lg font-extrabold tracking-wide">{initials(arac.isim)}</span>
                </div>
                <h3 className="font-bold text-white text-center text-lg mb-1">{arac.isim}</h3>
                <p className="text-xs text-slate-500 text-center mb-5">{kat?.isim} Kategorisi</p>

                <a
                  href={hedefUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-bold py-3 px-4 rounded-xl transition-all hover:shadow-xl hover:shadow-violet-500/25 hover:-translate-y-0.5 text-sm mb-3"
                >
                  {arac.isim} → Siteye Git
                </a>

                {arac.affiliateUrl && (
                  <p className="text-[10px] text-slate-600 text-center">* Bağlı kuruluş bağlantısı</p>
                )}

                <div className="mt-4 pt-4 border-t border-white/8 space-y-2.5 text-xs">
                  <InfoRow label="Ücret" value={{ ucretsiz: "Ücretsiz", freemium: "Freemium", ucretli: "Ücretli" }[arac.ucret]} />
                  <InfoRow label="Türkçe" value={arac.turkceArayuz ? "Var" : "Yok"} valueColor={arac.turkceArayuz ? "text-emerald-400" : "text-slate-500"} />
                  <InfoRow label="Kategori" value={kat?.isim} />
                </div>
              </div>

              <Link href={`/kategori/${arac.kategori}`}
                className={`block text-center px-4 py-2.5 rounded-xl border ${tema.border} ${tema.bg} text-sm font-semibold ${tema.accent} hover:opacity-80 transition-opacity`}>
                {kat?.ikon} Tüm {kat?.isim} Araçları
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Chip({ dot, label, color }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/6 border border-white/10 ${color}`}>
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dot}`} />
      {label}
    </span>
  );
}

function InfoRow({ label, value, valueColor }) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-600">{label}</span>
      <span className={`font-semibold ${valueColor ?? "text-slate-300"}`}>{value}</span>
    </div>
  );
}
