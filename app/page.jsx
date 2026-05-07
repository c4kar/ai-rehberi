import Link from "next/link";
import toolsData from "@/data/tools.json";
import KategoriKarti from "@/components/KategoriKarti";
import AramaFiltre from "@/components/AramaFiltre";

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
              { sayi: araclar.length, label: "AI Aracı",            dot: "bg-violet-400" },
              { sayi: ucretsizSayisi, label: "Ücretsiz / Freemium", dot: "bg-emerald-400" },
              { sayi: turkceSayisi,   label: "Türkçe Arayüz",       dot: "bg-blue-400" },
            ].map(({ sayi, label, dot }) => (
              <div key={label} className="px-8 py-5 text-center relative">
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full ${dot}`} />
                <div className="text-3xl font-extrabold text-white tabular-nums">{sayi}</div>
                <div className="text-xs text-slate-500 mt-1 whitespace-nowrap">{label}</div>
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

      {/* Tüm araçlar — arama + filtreli */}
      <section id="tum-araclar" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 pb-20">
        <SectionHeader kucuk="Tümü" buyuk="Bütün Araçlar" renk="cyan" />
        <AramaFiltre araclar={araclar} />
      </section>
    </>
  );
}

function SectionHeader({ kucuk, buyuk, renk }) {
  const renkler = {
    violet: { text: "text-violet-400", bar: "from-violet-500" },
    blue:   { text: "text-blue-400",   bar: "from-blue-500"   },
    cyan:   { text: "text-cyan-400",   bar: "from-cyan-500"   },
  };
  const r = renkler[renk] || renkler.violet;
  return (
    <div>
      <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${r.text}`}>{kucuk}</p>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">{buyuk}</h2>
      <div className={`w-10 h-0.5 rounded-full bg-gradient-to-r ${r.bar} to-transparent`} />
    </div>
  );
}

function PopulerKart({ arac }) {
  return (
    <div className="group flex items-center gap-4 p-4 rounded-xl border border-white/8 hover:border-white/15 bg-white/3 hover:bg-white/5 transition-all duration-200 hover:-translate-y-0.5">
      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${kategoriGradient[arac.kategori] ?? "from-slate-500 to-slate-700"} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-md`}>
        <span className="text-white text-xs font-extrabold tracking-wide">{initials(arac.isim)}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <p className="font-bold text-white text-sm">{arac.isim}</p>
          {arac.turkceArayuz && (
              <span className="text-[9px] font-bold text-blue-300 bg-blue-500/15 border border-blue-500/25 px-1.5 py-0.5 rounded-full tracking-wide">TR</span>
            )}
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

