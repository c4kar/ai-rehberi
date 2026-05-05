import Link from "next/link";
import toolsData from "@/data/tools.json";
import KategoriKarti from "@/components/KategoriKarti";

export default function AnaSayfa() {
  const { kategoriler, araclar } = toolsData;
  const toplamArac = araclar.length;
  const ucretsizSayisi = araclar.filter((a) => a.ucret === "ucretsiz" || a.ucret === "freemium").length;
  const turkceSayisi = araclar.filter((a) => a.turkceArayuz).length;

  return (
    <>
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden">
        {/* Arka plan daireler */}
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 right-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-24 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            Türkçe AI Araçları Rehberi
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-[1.1]">
            Yapay Zekayı<br />
            <span className="gradient-text">Keşfet & Kullan</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            En iyi AI araçlarını kategorilere göre keşfet. Ücretsiz ve ücretli seçenekleri karşılaştır, Türkçe arayüz desteğini kontrol et.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14">
            <Link
              href="/kategori/yazi"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-semibold text-sm transition-all hover:shadow-xl hover:shadow-violet-500/25 hover:-translate-y-0.5"
            >
              Araçları Keşfet →
            </Link>
            <a
              href="#kategoriler"
              className="px-6 py-3 rounded-xl border border-white/10 hover:border-white/20 text-slate-300 hover:text-white font-semibold text-sm transition-all hover:bg-white/5"
            >
              Kategorilere Bak
            </a>
          </div>

          {/* İstatistikler */}
          <div className="inline-grid grid-cols-3 gap-px rounded-2xl overflow-hidden border border-white/8 bg-white/5">
            {[
              { sayi: toplamArac, label: "AI Aracı" },
              { sayi: ucretsizSayisi, label: "Ücretsiz / Freemium" },
              { sayi: turkceSayisi, label: "Türkçe Arayüz" },
            ].map(({ sayi, label }) => (
              <div key={label} className="px-8 py-5 bg-white/3">
                <div className="text-3xl font-bold text-white">{sayi}</div>
                <div className="text-xs text-slate-500 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kategoriler */}
      <section id="kategoriler" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-1">Kategoriler</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Ne arıyorsun?</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {kategoriler.map((kat) => {
            const sayi = araclar.filter((a) => a.kategori === kat.slug).length;
            return <KategoriKarti key={kat.slug} kategori={kat} aracSayisi={sayi} />;
          })}
        </div>
      </section>

      {/* Öne çıkan araçlar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <div className="mb-8">
          <p className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-1">Araçlar</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Öne Çıkanlar</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {araclar.map((arac) => (
            <div key={arac.id} className="group flex items-center gap-4 p-4 rounded-xl border border-white/6 hover:border-white/12 bg-white/2 hover:bg-white/4 transition-all cursor-default">
              <div className="w-10 h-10 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center text-xl shrink-0">
                {arac.logo}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="font-semibold text-white text-sm truncate">{arac.isim}</p>
                  <UcretDot ucret={arac.ucret} />
                </div>
                <p className="text-xs text-slate-500 truncate">{arac.aciklama.slice(0, 65)}…</p>
              </div>
              <a
                href={arac.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-violet-400 transition-colors text-xs font-semibold whitespace-nowrap shrink-0"
              >
                Ziyaret →
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function UcretDot({ ucret }) {
  const config = {
    ucretsiz: "bg-emerald-400",
    freemium: "bg-amber-400",
    ucretli:  "bg-rose-400",
  };
  return <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${config[ucret] || config.ucretli}`} />;
}
