import Link from "next/link";

const temalar = {
  gorsel: {
    gradient: "from-pink-500/20 via-rose-500/10 to-transparent",
    border: "hover:border-pink-500/40",
    badge: "bg-pink-500/15 text-pink-400 border border-pink-500/20",
    glow: "hover:shadow-pink-500/10",
    dot: "bg-gradient-to-br from-pink-400 to-rose-500",
  },
  yazi: {
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    border: "hover:border-violet-500/40",
    badge: "bg-violet-500/15 text-violet-400 border border-violet-500/20",
    glow: "hover:shadow-violet-500/10",
    dot: "bg-gradient-to-br from-violet-400 to-purple-600",
  },
  kod: {
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    border: "hover:border-blue-500/40",
    badge: "bg-blue-500/15 text-blue-400 border border-blue-500/20",
    glow: "hover:shadow-blue-500/10",
    dot: "bg-gradient-to-br from-blue-400 to-cyan-500",
  },
  egitim: {
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    border: "hover:border-amber-500/40",
    badge: "bg-amber-500/15 text-amber-400 border border-amber-500/20",
    glow: "hover:shadow-amber-500/10",
    dot: "bg-gradient-to-br from-amber-400 to-orange-500",
  },
  ses: {
    gradient: "from-emerald-500/20 via-green-500/10 to-transparent",
    border: "hover:border-emerald-500/40",
    badge: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20",
    glow: "hover:shadow-emerald-500/10",
    dot: "bg-gradient-to-br from-emerald-400 to-green-500",
  },
  video: {
    gradient: "from-red-500/20 via-rose-500/10 to-transparent",
    border: "hover:border-red-500/40",
    badge: "bg-red-500/15 text-red-400 border border-red-500/20",
    glow: "hover:shadow-red-500/10",
    dot: "bg-gradient-to-br from-red-400 to-rose-600",
  },
};

export default function KategoriKarti({ kategori, aracSayisi }) {
  const tema = temalar[kategori.slug] || temalar.yazi;

  return (
    <Link href={`/kategori/${kategori.slug}`} className="block group">
      <div className={`relative overflow-hidden rounded-2xl border border-white/8 ${tema.border} bg-white/3 card-gradient transition-all duration-300 hover:shadow-xl ${tema.glow} hover:-translate-y-1 p-6 h-full`}>
        {/* Arka plan parlaması */}
        <div className={`absolute inset-0 bg-gradient-to-br ${tema.gradient} opacity-60 pointer-events-none`} />

        {/* İkon */}
        <div className={`relative w-12 h-12 rounded-xl ${tema.dot} flex items-center justify-center text-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
          {kategori.ikon}
        </div>

        {/* İçerik */}
        <div className="relative">
          <h2 className="text-lg font-bold text-white mb-1.5 group-hover:text-white/90">{kategori.isim}</h2>
          <p className="text-sm text-slate-400 leading-relaxed mb-4">{kategori.aciklama}</p>
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${tema.badge}`}>
              {aracSayisi} araç
            </span>
            <span className="text-slate-500 group-hover:text-slate-300 transition-colors text-sm">
              Keşfet →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
