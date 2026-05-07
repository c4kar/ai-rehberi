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

const kategoriSvg = {
  gorsel: (
    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
  ),
  yazi: (
    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
    </svg>
  ),
  kod: (
    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  ),
  egitim: (
    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  ),
  ses: (
    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
    </svg>
  ),
  video: (
    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
    </svg>
  ),
};

export default function KategoriKarti({ kategori, aracSayisi }) {
  const tema = temalar[kategori.slug] || temalar.yazi;

  return (
    <Link href={`/kategori/${kategori.slug}`} className="block group">
      <div className={`relative overflow-hidden rounded-2xl border border-white/8 ${tema.border} bg-white/3 card-gradient transition-all duration-300 hover:shadow-xl ${tema.glow} hover:-translate-y-1 p-6 h-full`}>
        {/* Arka plan parlaması */}
        <div className={`absolute inset-0 bg-gradient-to-br ${tema.gradient} opacity-60 pointer-events-none`} />

        {/* İkon */}
        <div className={`relative w-12 h-12 rounded-xl ${tema.dot} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
          {kategoriSvg[kategori.slug]}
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
