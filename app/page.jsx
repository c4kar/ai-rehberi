import Link from "next/link";
import toolsData from "@/data/tools.json";
import KategoriKarti from "@/components/KategoriKarti";

export default function AnaSayfa() {
  const { kategoriler, araclar } = toolsData;
  const ucretsizSayisi = araclar.filter((a) => a.ucret !== "ucretli").length;
  const turkceSayisi = araclar.filter((a) => a.turkceArayuz).length;
  const populer = araclar.filter((a) => a.etiket === "popüler").slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-violet-600/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-32 right-1/4 w-72 h-72 bg-blue-600/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 w-64 h-32 bg-cyan-600/6 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-24 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-semibold mb-8 tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            {araclar.length} Araç · Sürekli Güncelleniyor
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-[1.08]">
            En İyi AI Araçlarını<br />
            <span className="gradient-text">Türkçe Keşfet</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed">
            Kategorilere göre düzenlenmiş, ücretsiz/ücretli bilgisi ve Türkçe arayüz desteğiyle filtrelenmiş yapay zeka rehberi.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
            <Link
              href="#kategoriler"
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-bold text-sm transition-all duration-200 hover:shadow-2xl hover:shadow-violet-500/30 hover:-translate-y-0.5 active:scale-95"
            >
              Kategorilere Göz At →
            </Link>
            <Link
              href="/kategori/yazi"
              className="px-7 py-3.5 rounded-xl border border-white/10 hover:border-white/22 text-slate-300 hover:text-white font-semibold text-sm transition-all duration-200 hover:bg-white/5"
            >
              Popüler Araçlar
            </Link>
          </div>

          {/* İstatistik çubuğu */}
          <div className="inline-grid grid-cols-3 divide-x divide-white/8 rounded-2xl overflow-hidden border border-white/8 bg-white/4">
            {[
              { sayi: araclar.length, label: "AI Aracı",            ikon: "🤖" },
              { sayi: ucretsizSayisi, label: "Ücretsiz / Freemium", ikon: "🆓" },
              { sayi: turkceSayisi,   label: "Türkçe Arayüz",       ikon: "🇹🇷" },
            ].map(({ sayi, label, ikon }) => (
              <div key={label} className="px-8 py-5 text-center">
                <div className="text-2xl mb-1">{ikon}</div>
                <div className="text-3xl font-extrabold text-white tabular-nums">{sayi}</div>
                <div className="text-xs text-slate-500 mt-0.5 whitespace-nowrap">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kategoriler */}
      <section id="kategoriler" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <SectionHeader
          kucuk="Kategoriler"
          buyuk="Ne arıyorsun?"
          renk="violet"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {kategoriler.map((kat) => {
            const sayi = araclar.filter((a) => a.kategori === kat.slug).length;
            return <KategoriKarti key={kat.slug} kategori={kat} aracSayisi={sayi} />;
          })}
        </div>
      </section>

      {/* Popüler araçlar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-8">
        <SectionHeader kucuk="Öne Çıkanlar" buyuk="Popüler Araçlar" renk="blue" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-8">
          {populer.map((arac) => (
            <PopulerKart key={arac.id} arac={arac} />
          ))}
        </div>
      </section>

      {/* Tüm araçlar özet */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 pb-20">
        <SectionHeader kucuk="Tümü" buyuk="Bütün Araçlar" renk="cyan" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-8">
          {araclar.map((arac) => (
            <MiniKart key={arac.id} arac={arac} />
          ))}
        </div>
      </section>
    </>
  );
}

function SectionHeader({ kucuk, buyuk, renk }) {
  const renkler = {
    violet: "text-violet-400",
    blue: "text-blue-400",
    cyan: "text-cyan-400",
  };
  return (
    <div>
      <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${renkler[renk] || "text-violet-400"}`}>{kucuk}</p>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{buyuk}</h2>
    </div>
  );
}

function PopulerKart({ arac }) {
  return (
    <div className="group flex items-center gap-4 p-4 rounded-xl border border-white/8 hover:border-white/15 bg-white/3 hover:bg-white/5 transition-all duration-200 hover:-translate-y-0.5">
      <div className="w-11 h-11 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition-transform">
        {arac.logo}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <p className="font-bold text-white text-sm">{arac.isim}</p>
          {arac.turkceArayuz && <span className="text-xs">🇹🇷</span>}
        </div>
        <p className="text-xs text-slate-500 truncate">{arac.aciklama.slice(0, 60)}…</p>
      </div>
      <a
        href={arac.url}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 text-xs font-bold text-violet-400 hover:text-violet-300 transition-colors"
      >
        Aç →
      </a>
    </div>
  );
}

function MiniKart({ arac }) {
  const ucretRenk = {
    ucretsiz: "text-emerald-400",
    freemium: "text-amber-400",
    ucretli:  "text-rose-400",
  };
  const ucretLabel = { ucretsiz: "Ücretsiz", freemium: "Freemium", ucretli: "Ücretli" };

  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/6 hover:border-white/12 hover:bg-white/3 transition-all duration-150 cursor-default">
      <span className="text-xl w-7 text-center shrink-0">{arac.logo}</span>
      <span className="font-semibold text-white text-sm flex-1 truncate">{arac.isim}</span>
      {arac.etiket && <EtiketDot etiket={arac.etiket} />}
      {arac.turkceArayuz && <span className="text-xs shrink-0">🇹🇷</span>}
      <span className={`text-xs font-semibold shrink-0 ${ucretRenk[arac.ucret]}`}>{ucretLabel[arac.ucret]}</span>
      <a
        href={arac.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-slate-600 hover:text-violet-400 transition-colors ml-1 shrink-0"
        title="Ziyaret et"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </div>
  );
}

function EtiketDot({ etiket }) {
  const config = {
    "popüler":  "bg-violet-400",
    "yeni":     "bg-blue-400",
    "önerilen": "bg-emerald-400",
  };
  return <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${config[etiket] || "bg-slate-600"}`} title={etiket} />;
}
