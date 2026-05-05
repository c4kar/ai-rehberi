export default function AracKarti({ arac }) {
  return (
    <div className="group relative flex flex-col rounded-2xl border border-white/8 hover:border-white/15 bg-white/3 card-gradient transition-all duration-300 hover:shadow-xl hover:shadow-black/30 hover:-translate-y-1 overflow-hidden">
      {/* Üst renkli çizgi */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="p-5 flex flex-col gap-3 flex-1">
        {/* Başlık satırı */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center text-xl shrink-0">
              {arac.logo}
            </div>
            <h3 className="font-semibold text-white text-base leading-tight">{arac.isim}</h3>
          </div>
          <UcretBadge ucret={arac.ucret} />
        </div>

        {/* Açıklama */}
        <p className="text-sm text-slate-400 leading-relaxed flex-1">{arac.aciklama}</p>

        {/* Alt bilgi */}
        <div className="flex items-center justify-between pt-1 border-t border-white/5 mt-1">
          <TurkceBadge varMi={arac.turkceArayuz} />
          <a
            href={arac.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg transition-all hover:shadow-lg hover:shadow-violet-500/20"
          >
            Siteye Git
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

function UcretBadge({ ucret }) {
  const config = {
    ucretsiz: { cls: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20", label: "Ücretsiz", dot: "bg-emerald-400" },
    freemium: { cls: "bg-amber-500/15 text-amber-400 border-amber-500/20", label: "Freemium", dot: "bg-amber-400" },
    ucretli:  { cls: "bg-rose-500/15 text-rose-400 border-rose-500/20",   label: "Ücretli",  dot: "bg-rose-400"  },
  };
  const c = config[ucret] || config.ucretli;
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border whitespace-nowrap ${c.cls}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
}

function TurkceBadge({ varMi }) {
  return varMi ? (
    <span className="inline-flex items-center gap-1 text-xs text-slate-300 font-medium">
      <span>🇹🇷</span>
      <span>Türkçe var</span>
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-xs text-slate-600 font-medium">
      <span>🌐</span>
      <span>Türkçe yok</span>
    </span>
  );
}
